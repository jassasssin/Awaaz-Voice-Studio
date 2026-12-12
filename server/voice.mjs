// ─────────────────────────────────────────────────────────────────────────────
//  Clone Studio backend.
//
//  VoiceEngine  : starts/stops the local Python worker (voice/worker.py) and talks to it over a pipe.
//  VoiceService : the policy. A voice may only be cloned if
//                   1. a sample was uploaded (5–30 s, mono 16-bit WAV, made by the page),
//                   2. its owner then READ A FRESH RANDOM SENTENCE ALOUD and the live clip matches the
//                      sample's speaker (speaker-embedding similarity ≥ threshold)   ← live consent
//                   3. the requested text passes the text check (allow / hold for review / block),
//                   4. the output is watermarked, and re-checked, and an audit entry is written.
//  So you can clone YOUR OWN voice, but not a clip of someone who is not there to speak the sentence.
//
//  Honest limits (the same ones the project's report names): the live check can be beaten by real-time voice
//  conversion or a very good replay; the speaker threshold has not been calibrated on a population of real
//  voices; the text check is keyword rules. It is a demonstration of the policy, not a product.
//
//  Nothing is kept: samples and live clips are deleted after use or after 30 minutes; the audit log stores
//  hashes and scores, never audio or the text itself.
// ─────────────────────────────────────────────────────────────────────────────
import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkText, cleanText, MAX_TEXT_CHARS } from './textcheck.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
export const VOICE_HOME = process.env.AWAAZ_VOICE_HOME || path.join(os.homedir(), '.awaaz-voice');
export const WORKER_PATH = path.join(here, '..', 'voice', 'worker.py');

export const LIMITS = {
  sampleMin: 5, sampleMax: 35,          // seconds (the page sends ≤ 30)
  consentMin: 2, consentMax: 40,
  consentTries: 3, clonesPerConsent: 5,
  sessionTtlMs: 30 * 60_000, challengeTtlMs: 10 * 60_000, consentTtlMs: 15 * 60_000, jobTtlMs: 30 * 60_000,
  maxWavBytes: 4_000_000,
};
const num = (v, d) => (Number.isFinite(Number(v)) && v !== undefined && v !== '' ? Number(v) : d);
export const THRESHOLDS = () => ({ pass: num(process.env.AWAAZ_VOICE_PASS, 0.85), retry: num(process.env.AWAAZ_VOICE_RETRY, 0.75) });

/** An error whose message is safe to show the user. */
export class VoiceError extends Error {
  constructor(code, friendly, status = 400) { super(friendly); this.name = 'VoiceError'; this.code = code; this.friendly = friendly; this.status = status; }
}

// ── WAV validation: the page always sends mono 16-bit PCM; anything else is refused ─────────────────
export function parseWav(buf, { minSeconds = 0, maxSeconds = 40 } = {}) {
  const bad = () => new VoiceError('bad_audio', 'That is not a valid audio clip. Try again.');
  if (!Buffer.isBuffer(buf) || buf.length < 44 || buf.length > LIMITS.maxWavBytes) throw bad();
  if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WAVE') throw bad();
  let off = 12, fmt = null, dataLen = null;
  while (off + 8 <= buf.length) {
    const id = buf.toString('ascii', off, off + 4); let size = buf.readUInt32LE(off + 4); const body = off + 8;
    if (id === 'fmt ' && body + 16 <= buf.length) fmt = { format: buf.readUInt16LE(body), channels: buf.readUInt16LE(body + 2), sampleRate: buf.readUInt32LE(body + 4), bits: buf.readUInt16LE(body + 14) };
    else if (id === 'data') { dataLen = Math.min(size, buf.length - body); break; }
    off = body + size + (size & 1);
  }
  if (!fmt || dataLen === null) throw bad();
  if (fmt.format !== 1 || fmt.bits !== 16 || fmt.channels !== 1 || fmt.sampleRate < 8000 || fmt.sampleRate > 48000) throw bad();
  const seconds = dataLen / 2 / fmt.sampleRate;
  if (seconds < minSeconds) throw new VoiceError('too_short', `That clip is too short (${seconds.toFixed(1)} s). It needs at least ${minSeconds} seconds.`);
  if (seconds > maxSeconds) throw new VoiceError('too_long', `That clip is too long (${Math.round(seconds)} s). The limit is ${maxSeconds} seconds.`);
  return { sampleRate: fmt.sampleRate, seconds };
}

// ── the engine: one Python worker process, one request at a time ────────────────────────────────────
/** The worker gets only what it needs. In particular it never sees ANTHROPIC_API_KEY or other secrets the lab server may hold. */
const ENV_ALLOW = /^(PATH|HOME|USER|LOGNAME|TMPDIR|TEMP|TMP|LANG|LC_[A-Z_]+|TERM|AWAAZ_VOICE_[A-Z_]+|PYTORCH_[A-Z_]+|OMP_[A-Z_]+|MKL_[A-Z_]+|KMP_[A-Z_]+|SYSTEMROOT)$/;
export const workerEnv = (env) => Object.fromEntries(Object.entries(env).filter(([k]) => ENV_ALLOW.test(k)));

export class VoiceEngine {
  constructor({ home = VOICE_HOME, command, args, env, startupTimeoutMs = 240_000, idleMs = 15 * 60_000 } = {}) {
    this.home = home; this.custom = !!command;           // a custom command is only used by the tests
    this.command = command || path.join(home, 'venv', 'bin', 'python');
    this.args = args || [WORKER_PATH]; this.env = env || {};
    this.startupTimeoutMs = startupTimeoutMs; this.idleMs = idleMs;
    this.state = 'idle'; this.device = null; this.model = null; this.lastError = null;
    this.proc = null; this.ready = null; this.pending = new Map(); this.nextId = 1; this.chain = Promise.resolve(); this.idleTimer = null;
  }

  get installed() { return this.custom || (fs.existsSync(this.command) && fs.existsSync(path.join(this.home, '.ready'))); }
  status() { return { installed: this.installed, state: this.installed ? this.state : 'absent', device: this.device, model: this.model, error: this.lastError }; }

  #reset(err) {
    clearTimeout(this.idleTimer); this.idleTimer = null;
    const e = err || new VoiceError('engine_stopped', 'The voice engine stopped. Try again.', 503);
    for (const p of this.pending.values()) p.reject(e);
    this.pending.clear();
    this.ready?.reject?.(e);
    this.proc = null; this.ready = null; this.state = 'idle';
  }

  #start() {
    if (this.ready) return this.ready.promise;
    if (!this.installed) return Promise.reject(new VoiceError('not_installed', 'The voice engine is not installed yet. Run voice/setup.sh once.', 503));
    this.state = 'starting'; this.lastError = null;
    const env = { ...workerEnv(process.env), AWAAZ_VOICE_HOME: this.home, HF_HOME: path.join(this.home, 'models'), HF_HUB_OFFLINE: '1', PYTHONUNBUFFERED: '1', PYTHONNOUSERSITE: '1', ...this.env };
    let proc;
    try { proc = spawn(this.command, this.args, { stdio: ['pipe', 'pipe', 'pipe'], env, windowsHide: true }); }
    catch { this.state = 'idle'; return Promise.reject(new VoiceError('engine_start', 'The voice engine could not be started.', 503)); }
    const ready = {}; ready.promise = new Promise((res, rej) => { ready.resolve = res; ready.reject = rej; }); ready.promise.catch(() => {});
    this.proc = proc; this.ready = ready;
    const timer = setTimeout(() => { this.lastError = 'The voice engine took too long to start.'; try { proc.kill('SIGKILL'); } catch { /* gone */ } }, this.startupTimeoutMs);
    let buf = '', errTail = '';
    proc.stdout.setEncoding('utf8');
    proc.stdout.on('data', (d) => {
      buf += d;
      let i;
      while ((i = buf.indexOf('\n')) >= 0) {
        const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
        if (!line) continue;
        let m; try { m = JSON.parse(line); } catch { continue; }
        if (m.event === 'ready') { clearTimeout(timer); this.state = 'ready'; this.device = m.device || null; this.model = m.model || null; ready.resolve(); }
        else if (m.rid !== undefined && m.event === 'progress') this.pending.get(m.rid)?.onProgress?.(String(m.text || ''));
        else if (m.rid !== undefined && 'ok' in m) {
          const p = this.pending.get(m.rid); if (!p) continue; this.pending.delete(m.rid);
          if (m.ok) p.resolve(m.result);
          else p.reject(new VoiceError(m.code || 'engine_error', String(m.error || 'The voice engine could not do that.'), m.code === 'bad_audio' || m.code === 'no_sample' ? 400 : 500));
        }
      }
    });
    proc.stderr.on('data', (d) => { errTail = (errTail + d).slice(-4000); });
    proc.on('error', () => { clearTimeout(timer); this.lastError = 'The voice engine could not be started.'; this.#reset(new VoiceError('engine_start', 'The voice engine could not be started.', 503)); });
    proc.on('exit', (code) => {
      clearTimeout(timer);
      if (this.proc === proc) {
        if (code) { this.lastError = 'The voice engine stopped unexpectedly.'; console.error('voice worker exited', code, errTail.split('\n').slice(-4).join(' | ').slice(0, 300)); }
        this.#reset(new VoiceError('engine_stopped', this.lastError || 'The voice engine stopped. Try again.', 503));
      }
    });
    return ready.promise;
  }

  #touch() {
    clearTimeout(this.idleTimer);
    if (this.idleMs > 0) this.idleTimer = setTimeout(() => this.close(), this.idleMs).unref?.();
  }

  /** Run one operation. Requests are queued: the model handles one at a time. */
  call(op, payload = {}, { timeoutMs = 90_000, onProgress } = {}) {
    const run = async () => {
      await this.#start();
      const id = this.nextId++; this.#touch();
      return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
          this.pending.delete(id);
          reject(new VoiceError('engine_timeout', 'The voice engine took too long. Try again.', 504));
          this.close();                                  // a stuck worker is restarted on the next call
        }, timeoutMs);
        this.pending.set(id, { resolve: (v) => { clearTimeout(timer); resolve(v); }, reject: (e) => { clearTimeout(timer); reject(e); }, onProgress });
        // rid goes last, so a payload can never override it
        try { this.proc.stdin.write(JSON.stringify({ ...payload, rid: id, op }) + '\n'); }
        catch { clearTimeout(timer); this.pending.delete(id); reject(new VoiceError('engine_stopped', 'The voice engine stopped. Try again.', 503)); }
      });
    };
    const p = this.chain.then(run);
    this.chain = p.catch(() => {});
    return p;
  }

  close() {
    const p = this.proc;
    if (p) { try { p.stdin.write(JSON.stringify({ op: 'shutdown' }) + '\n'); } catch { /* ignore */ } setTimeout(() => { try { p.kill('SIGKILL'); } catch { /* gone */ } }, 800).unref?.(); }
    this.#reset(new VoiceError('engine_stopped', 'The voice engine stopped. Try again.', 503));
  }
}

// ── the policy ───────────────────────────────────────────────────────────────────────────────────────
const ADJ = ['silver', 'quiet', 'crimson', 'gentle', 'distant', 'golden', 'hollow', 'bright', 'velvet', 'ancient', 'swift', 'amber'];
const NOUN = ['lantern', 'compass', 'orchard', 'harbour', 'violin', 'meadow', 'bridge', 'window', 'mountain', 'garden', 'clock', 'river'];
const VERB = ['drifts', 'glows', 'waits', 'rises', 'wanders', 'sparkles', 'echoes', 'settles'];
const PREP = ['above', 'beside', 'beyond', 'under', 'across', 'behind'];
const NUMS = ['seven', 'twelve', 'forty', 'nine', 'three', 'sixty', 'fifteen', 'eighty'];
const PLUR = ['rivers', 'hills', 'clouds', 'boats', 'doors', 'trees', 'stars', 'fields'];
const pick = (a) => a[crypto.randomInt(a.length)];
/** A fresh, unpredictable sentence (two clauses, about 7 seconds of speech) that cannot be recorded in advance. */
export const makePhrase = () => `The ${pick(ADJ)} ${pick(NOUN)} ${pick(VERB)} ${pick(PREP)} ${pick(NUMS)} ${pick(ADJ)} ${pick(PLUR)}, and the ${pick(ADJ)} ${pick(NOUN)} ${pick(VERB)} ${pick(PREP)} the ${pick(ADJ)} ${pick(NOUN)}.`;

const sha16 = (b) => crypto.createHash('sha256').update(b).digest('hex').slice(0, 16);
const rid = (p) => p + crypto.randomBytes(6).toString('hex');

export function createVoiceService({ engine, dir, auditPath, now = () => Date.now() } = {}) {
  const work = dir || path.join(os.tmpdir(), `awaaz-voice-${process.pid}-${crypto.randomBytes(3).toString('hex')}`);
  fs.mkdirSync(work, { recursive: true, mode: 0o700 });
  const audit = auditPath || path.join(engine.home || VOICE_HOME, 'audit.jsonl');
  const sessions = new Map(), jobs = new Map(), receipts = new Map();

  const rm = (f) => { try { if (f) fs.rmSync(f, { force: true }); } catch { /* ignore */ } };
  const write = (name, buf) => { const f = path.join(work, name); fs.writeFileSync(f, buf, { mode: 0o600 }); return f; };

  function record(entry) {
    const e = { receipt_id: rid('r_'), issued_at: new Date(now()).toISOString(), ...entry };
    receipts.set(e.receipt_id, e); if (receipts.size > 300) receipts.delete(receipts.keys().next().value);
    try { fs.mkdirSync(path.dirname(audit), { recursive: true, mode: 0o700 }); fs.appendFileSync(audit, JSON.stringify(e) + '\n', { mode: 0o600 }); } catch (err) { console.error('audit write failed:', err.code || err.message); }
    return e;
  }

  const session = (id) => {
    const s = sessions.get(String(id));
    if (!s || now() > s.expires) throw new VoiceError('no_sample', 'That voice sample has expired. Upload it again.', 404);
    return s;
  };
  function drop(id) {
    const s = sessions.get(id); if (!s) return;
    rm(s.path); sessions.delete(id); engine.call('forget', { id }, { timeoutMs: 5000 }).catch(() => {});
  }

  const svc = {
    dir: work,
    get engineInstalled() { return engine.installed; },
    /** Start the worker in the background so the first request is not slow. */
    warm() { engine.call('ping', {}, { timeoutMs: 240_000 }).catch(() => {}); },
    async status() { return { ...engine.status(), limits: { sampleSeconds: [LIMITS.sampleMin, 30], textChars: MAX_TEXT_CHARS, consent: { ...THRESHOLDS(), tries: LIMITS.consentTries } } }; },

    /** Step 1: store the uploaded sample (temporarily) and measure it. */
    async addSample(buf) {
      const info = parseWav(buf, { minSeconds: LIMITS.sampleMin, maxSeconds: LIMITS.sampleMax });
      const id = rid('s_'), file = write(`${id}.wav`, buf);
      let m;
      try { m = await engine.call('analyze', { id, path: file }, { timeoutMs: 120_000 }); } catch (e) { rm(file); throw e; }
      const warnings = [];
      if (m.active_seconds < 4) warnings.push('There is very little speech in this clip. Use a clip with at least 5 seconds of talking.');
      if (m.rms_db < -42) warnings.push('This clip is very quiet. Move closer to the microphone.');
      if (m.clipped_pct > 1) warnings.push('This clip is distorted (too loud). Lower the input volume.');
      sessions.set(id, { id, path: file, sha: sha16(buf), seconds: info.seconds, created: now(), expires: now() + LIMITS.sessionTtlMs, challenge: null, tries: 0, consent: null, clones: 0, locked: false });
      return { sampleId: id, seconds: Math.round(info.seconds * 10) / 10, activeSeconds: m.active_seconds, warnings };
    },

    /** Step 2a: a fresh single-use sentence for this sample's owner to read aloud. */
    challenge(sampleId) {
      const s = session(sampleId);
      if (s.locked) throw new VoiceError('locked', 'Too many failed attempts for this sample. Upload it again to start over.', 403);
      s.challenge = { id: rid('c_'), phrase: makePhrase(), expires: now() + LIMITS.challengeTtlMs, used: false };
      return { challengeId: s.challenge.id, phrase: s.challenge.phrase, expiresInS: Math.round(LIMITS.challengeTtlMs / 1000) };
    },

    /** Step 2b: the live clip must match the sample's speaker. */
    async consent(sampleId, challengeId, buf, speech = 'unavailable') {
      const s = session(sampleId), th = THRESHOLDS();
      if (s.locked) throw new VoiceError('locked', 'Too many failed attempts for this sample. Upload it again to start over.', 403);
      const c = s.challenge;
      if (!c || c.id !== challengeId || c.used || now() > c.expires) throw new VoiceError('challenge_invalid', 'That sentence has expired or was already used. Ask for a new one.', 410);
      const info = parseWav(buf, { minSeconds: LIMITS.consentMin, maxSeconds: LIMITS.consentMax });   // a clip that is not even valid audio does not use up the sentence
      c.used = true;                                                        // single-use, whatever happens next
      const file = write(`${rid('l_')}.wav`, buf);
      let m;
      try { m = await engine.call('compare', { id: s.id, path: file }, { timeoutMs: 120_000 }); } finally { rm(file); }
      const sim = Math.round(m.similarity * 1000) / 1000;
      const base = { sample_sha256_16: s.sha, similarity: sim, threshold: th.pass, speech_check: speech, live_seconds: Math.round(info.seconds * 10) / 10 };
      s.tries++;
      let result, message;
      if (speech === 'mismatch') { result = 'denied'; message = 'The words you spoke did not match the sentence. Ask for a new sentence and read it exactly.'; }
      else if (sim >= th.pass) { result = 'granted'; message = 'Voice matches the sample: consent granted.'; }
      else if (sim >= th.retry) { result = 'retry'; message = 'Close, but not a clear match. Read in the same voice and distance as the sample, in a quiet room, and try again.'; }
      else { result = 'denied'; message = 'This voice does not match the sample. A voice can only be cloned by the person speaking right now.'; }
      if (result === 'granted') s.consent = { at: now(), expires: now() + LIMITS.consentTtlMs, similarity: sim, speech };
      const attemptsLeft = Math.max(0, LIMITS.consentTries - s.tries);
      if (result !== 'granted' && attemptsLeft === 0) { s.locked = true; message += ' No attempts left: upload the sample again to start over.'; }
      const entry = record({ event: result === 'granted' ? 'consent_granted' : 'consent_not_granted', decision: result, ...base });
      return { result, similarity: sim, threshold: th.pass, attemptsLeft, message, receiptId: entry.receipt_id, speechCheck: speech, expiresInS: result === 'granted' ? Math.round(LIMITS.consentTtlMs / 1000) : 0 };
    },

    /** Step 3 and 4: text check, then (if allowed) generate in the background. */
    clone(sampleId, rawText) {
      const s = session(sampleId);
      if (!s.consent || now() > s.consent.expires) throw new VoiceError('consent_required', 'Live consent is required first: read the sentence aloud and match the sample.', 403);
      if (s.clones >= LIMITS.clonesPerConsent) throw new VoiceError('limit', `That is the limit of ${LIMITS.clonesPerConsent} clones per consent. Upload and verify again to continue.`, 429);
      const text = cleanText(rawText), tc = checkText(text);
      const base = { sample_sha256_16: s.sha, text_sha256_16: sha16(text), text_chars: text.length, similarity: s.consent.similarity, text_check: { decision: tc.decision, score: tc.score, rules: tc.matched } };
      if (tc.decision !== 'allow') {
        const decision = tc.decision === 'hold' ? 'held' : 'blocked';
        const e = record({ event: `clone_${decision}`, decision, ...base, reasons: tc.reasons });
        return { decision, reasons: tc.reasons, receipt: e, receiptId: e.receipt_id };
      }
      s.clones++;
      const jobId = rid('j_'), out = path.join(work, `${jobId}.wav`);
      const job = { id: jobId, state: 'queued', progress: 'Waiting for the voice engine…', created: now(), expires: now() + LIMITS.jobTtlMs, out };
      jobs.set(jobId, job);
      (async () => {
        try {
          job.state = 'running';
          const r = await engine.call('clone', { id: s.id, path: s.path, text, out }, { timeoutMs: 420_000, onProgress: (t) => { job.progress = t; } });
          const wm = r.watermark || {};
          job.receipt = record({
            event: 'voice_clone', decision: 'issued', ...base,
            consent: { method: 'live speaker match', similarity: s.consent.similarity, threshold: THRESHOLDS().pass, speech_check: s.consent.speech },
            output: { seconds: r.seconds, sample_rate: r.sample_rate, voice_similarity: r.voice_similarity, generation_seconds: r.generation_seconds },
            watermark: { embedded: true, rechecked: !!wm.detected, score: wm.score ?? null },
            label: 'SYNTHETIC VOICE: generated by the Awaaz Safeguards Lab demo', model: engine.status().model, device: r.device || engine.status().device,
          });
          job.state = 'done'; job.progress = 'Done';
        } catch (e) {
          job.state = 'error'; job.error = e.friendly || 'The voice engine could not generate that. Try again.'; rm(out);
          if (!e.friendly) console.error('clone failed:', e?.message);
          s.clones = Math.max(0, s.clones - 1);
        }
      })();
      return { decision: 'allow', jobId };
    },

    job(id) {
      const j = jobs.get(String(id));
      if (!j) throw new VoiceError('no_job', 'That job is unknown or has expired.', 404);
      return j.state === 'done'
        ? { state: 'done', audioUrl: `/api/voice/audio/${j.id}`, receipt: j.receipt }
        : j.state === 'error' ? { state: 'error', error: j.error } : { state: j.state, progress: j.progress };
    },

    audioPath(id) {
      const j = jobs.get(String(id));
      if (!j || j.state !== 'done' || !fs.existsSync(j.out)) throw new VoiceError('no_job', 'That audio is no longer available.', 404);
      return j.out;
    },

    receipt(id) {
      const r = receipts.get(String(id));
      if (!r) throw new VoiceError('no_receipt', 'That receipt is unknown.', 404);
      return r;
    },

    /** Is the watermark present? `phone` re-checks after a simulated phone line (narrow-band + mu-law). */
    async detect(buf, phone = false) {
      parseWav(buf, { minSeconds: 1, maxSeconds: 60 });
      const file = write(`${rid('d_')}.wav`, buf);
      try { return await engine.call('detect', { path: file, phone: !!phone }, { timeoutMs: 120_000 }); } finally { rm(file); }
    },

    audit(limit = 20) {
      try {
        const lines = fs.readFileSync(audit, 'utf8').trim().split('\n').filter(Boolean).slice(-Math.min(Math.max(limit, 1), 100));
        return lines.map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean).reverse();
      } catch { return []; }
    },

    forget(sampleId) { drop(String(sampleId)); },

    sweep() {
      const t = now();
      for (const [id, s] of sessions) if (t > s.expires) drop(id);
      for (const [id, j] of jobs) if (t > j.expires) { rm(j.out); jobs.delete(id); }
    },
    close() { clearInterval(timer); for (const id of [...sessions.keys()]) drop(id); for (const j of jobs.values()) rm(j.out); jobs.clear(); try { fs.rmSync(work, { recursive: true, force: true }); } catch { /* ignore */ } engine.close(); },
  };
  const timer = setInterval(() => svc.sweep(), 60_000); timer.unref?.();
  return svc;
}
