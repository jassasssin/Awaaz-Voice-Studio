#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
//  Awaaz Voice Safeguards Lab — local server
//    • serves the built site (index.html, assets/, report/) — nothing else
//    • POST /api/ask   → streams the assistant's steps and answer (NDJSON)
//    • GET  /api/health → {live, model}
//  The API key lives only in this process (environment or an optional .env file).
//  It is never sent to the browser. Binds to 127.0.0.1 only.
// ─────────────────────────────────────────────────────────────────────────────
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEFAULT_MODEL, DEFAULT_EFFORT, EFFORTS, runAgent, friendlyError } from './agent.mjs';
import { findClaude, isSignedIn, runCliAgent, spawnClaude } from './cli-agent.mjs';
import { reviewText, validateReview, ReviewError } from './review.mjs';
import { createVoiceService, VoiceEngine, VoiceError, LIMITS as VOICE_LIMITS } from './voice.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.PORT) || 8765;
const HOST = process.env.AWAAZ_HOST || '127.0.0.1';

// ── optional .env (KEY=VALUE lines). Real environment variables win. ─────────
export function loadEnvFile(file = path.join(ROOT, '.env')) {
  let text;
  try { text = fs.readFileSync(file, 'utf8'); } catch { return; }
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/^\s*(?:export\s+)?([A-Z][A-Z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!m || m[1].startsWith('#')) continue;
    let v = m[2];
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
    if (process.env[m[1]] === undefined && v) process.env[m[1]] = v;
  }
}

// ── static files: an explicit whitelist, no dotfiles, no traversal ───────────
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.pdf': 'application/pdf', '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon',
};
export function resolveStatic(urlPath) {
  let p;
  try { p = decodeURIComponent(urlPath.split('?')[0].split('#')[0]); } catch { return null; }
  if (p.includes('\0') || p.includes('\\')) return null;
  if (p === '/' || p === '') p = '/index.html';
  const parts = p.split('/').filter(Boolean);
  if (parts.some((s) => s === '..' || s.startsWith('.'))) return null;
  const top = parts[0];
  const allowed = (parts.length === 1 && top === 'index.html') || top === 'assets' || top === 'report';
  if (!allowed) return null;
  const file = path.resolve(ROOT, ...parts);
  if (!file.startsWith(ROOT + path.sep)) return null;
  return file;
}

// ── request guards ───────────────────────────────────────────────────────────
const ok = new Set([`localhost:${PORT}`, `127.0.0.1:${PORT}`, `[::1]:${PORT}`]);
export const hostAllowed = (h) => ok.has(String(h || '').toLowerCase());                 // DNS-rebinding guard
export const originAllowed = (o) => o === undefined || ok.has(String(o).replace(/^https?:\/\//, '').toLowerCase());

const hits = [];                                   // sliding-window rate limit for /api/ask
const LIMIT = Number(process.env.AWAAZ_RATE) || 30, WINDOW = 10 * 60 * 1000;
function rateLimited(now = Date.now()) {
  while (hits.length && now - hits[0] > WINDOW) hits.shift();
  if (hits.length >= LIMIT) return true;
  hits.push(now); return false;
}
let inFlight = 0;

/** A fresh sliding-window limiter: returns true when the caller is over `limit` calls in the window. */
export function makeLimiter(limit, windowMs = WINDOW) {
  const h = [];
  return (now = Date.now()) => { while (h.length && now - h[0] > windowMs) h.shift(); if (h.length >= limit) return true; h.push(now); return false; };
}

export function validateAsk(body) {
  if (!body || !Array.isArray(body.messages)) return 'messages must be an array';
  const ms = body.messages.slice(-8);
  if (!ms.length) return 'no messages';
  for (const m of ms) {
    if (!m || (m.role !== 'user' && m.role !== 'assistant') || typeof m.content !== 'string') return 'bad message';
    if (!m.content.trim() || m.content.length > 1500) return 'message empty or too long (max 1500 characters)';
  }
  if (ms[ms.length - 1].role !== 'user') return 'last message must be from the user';
  while (ms[0].role !== 'user') ms.shift();                                // API needs a user turn first
  return { messages: ms.map((m) => ({ role: m.role, content: m.content.slice(0, 1500) })) };
}

// ── the app ──────────────────────────────────────────────────────────────────
/** Look for an AI: API key (env / .env) first, else the user's signed-in Claude Code, else none. Safe to call again. */
export async function detectProvider() {
  loadEnvFile();                                    // never overrides real env vars; picks up a key added to .env since startup
  const model = process.env.AWAAZ_MODEL || DEFAULT_MODEL;
  const effort = EFFORTS.includes(process.env.AWAAZ_EFFORT) ? process.env.AWAAZ_EFFORT : DEFAULT_EFFORT;
  const hasKey = !!(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN || process.env.AWAAZ_AI === '1');
  let Anthropic = null, client = null;
  if (hasKey) {
    try {
      Anthropic = (await import('@anthropic-ai/sdk')).default;
      client = new Anthropic({ maxRetries: 2, timeout: 90_000 });
    } catch (e) {
      console.error('  ! @anthropic-ai/sdk is not installed — run `npm install --omit=dev` once. AI answers are off.');
    }
  }
  // No API key? Use the user's own signed-in Claude Code app instead (AWAAZ_CLI=off disables this).
  let cli = null, shownModel = model;
  if (!client && process.env.AWAAZ_CLI !== 'off') {
    const bin = findClaude();
    if (bin && await isSignedIn(bin)) {
      const cliModel = process.env.AWAAZ_MODEL || 'sonnet';
      cli = { run: (o) => spawnClaude({ bin, ...o }), model: cliModel, effort };
      shownModel = process.env.AWAAZ_MODEL || 'Sonnet';
    }
  }
  const live = !!(client || cli);
  const via = client ? 'api' : cli ? 'claude-code' : null;
  return { live, model: shownModel, effort, client, Anthropic, cli, via };
}

export async function createApp() {
  const first = await detectProvider();
  const state = { fallbacks: process.env.AWAAZ_FALLBACK !== 'off' };
  const voice = createVoiceService({ engine: new VoiceEngine() });
  if (voice.engineInstalled && process.env.AWAAZ_VOICE_WARM !== 'off') voice.warm();           // load the speaker encoder in the background
  return { handler: makeHandler({ ...first, state, redetect: detectProvider, voice }), live: first.live, model: first.model, effort: first.effort, via: first.via, voice };
}

export function makeHandler({ live, model, effort = DEFAULT_EFFORT, client, Anthropic, state, cli = null, via = null, redetect = null, voice = null }) {
  // the AI provider can change while the server runs: "Turn on AI" in the page re-checks it (see /api/recheck)
  const P = { live, model, effort, client, Anthropic, cli, via };
  let lastCheck = 0, checking = null;
  const status = () => ({ ok: true, live: P.live, model: P.live ? P.model : null, effort: P.live ? P.effort : null, via: P.live ? (P.via || (P.client ? 'api' : null)) : null });
  const send = (res, code, obj, extra = {}) => {
    res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...extra });
    res.end(JSON.stringify(obj));
  };

  const reviewLimited = makeLimiter(Number(process.env.AWAAZ_REVIEW_RATE) || 12);                              // second opinions per 10 min
  const vlim = { sample: makeLimiter(10), consent: makeLimiter(15), clone: makeLimiter(12), detect: makeLimiter(25) };   // Clone Studio, per server

  return async function handler(req, res) {
    const url = req.url || '/';
    if (!hostAllowed(req.headers.host)) return send(res, 403, { error: 'forbidden host' });

    if (url.startsWith('/api/')) {
      if (url === '/api/health' && req.method === 'GET') return send(res, 200, status());
      if (url === '/api/recheck' && req.method === 'POST') return recheck(req, res);
      if (url.startsWith('/api/voice/')) return voiceRoute(req, res, url);
      if (url === '/api/ask' && req.method === 'POST') return ask(req, res);
      if (url === '/api/review' && req.method === 'POST') return review(req, res);
      return send(res, 404, { error: 'not found' });
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, { error: 'method not allowed' });
    const file = resolveStatic(url);
    if (!file) return send(res, 404, { error: 'not found' });
    fs.stat(file, (err, st) => {
      if (err || !st.isFile()) return send(res, 404, { error: 'not found' });
      res.writeHead(200, {
        'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream',
        'Content-Length': st.size, 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer',
        'Cache-Control': 'no-cache',
      });
      if (req.method === 'HEAD') return res.end();
      fs.createReadStream(file).pipe(res);
    });
  };

  // ── Clone Studio ────────────────────────────────────────────────────────────
  function voiceErr(res, e) {
    if (e instanceof VoiceError || e?.friendly) return send(res, e.status || 400, { error: e.code || 'error', message: e.friendly });
    console.error('voice route failed:', String(e?.message || e).slice(0, 200));
    return send(res, 500, { error: 'server', message: 'Something went wrong in the Clone Studio.' });
  }
  async function readRaw(req, limit) {
    if (Number(req.headers['content-length']) > limit) throw new VoiceError('too_large', 'That upload is too large.', 413);
    const chunks = []; let n = 0;
    for await (const c of req) { n += c.length; if (n > limit) throw new VoiceError('too_large', 'That upload is too large.', 413); chunks.push(c); }
    return Buffer.concat(chunks);
  }
  async function readJson(req) {
    if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) throw new VoiceError('bad_request', 'Send application/json.', 415);
    try { return JSON.parse((await readRaw(req, 8_000)).toString('utf8')); } catch (e) { if (e instanceof VoiceError) throw e; throw new VoiceError('bad_request', 'Invalid JSON.', 400); }
  }
  async function readAudio(req) {
    if (!/^audio\/(x-)?wav\b/i.test(req.headers['content-type'] || '')) throw new VoiceError('bad_request', 'Send audio/wav.', 415);
    return readRaw(req, VOICE_LIMITS.maxWavBytes);
  }
  function tooMany(res) { return send(res, 429, { error: 'rate_limited', message: 'Slow down: too many Clone Studio requests. Try again in a few minutes.' }); }

  async function voiceRoute(req, res, url) {
    const u = new URL(url, 'http://localhost');
    const p = u.pathname.slice('/api/voice/'.length), m = req.method;
    try {
      if (!voice) return send(res, 503, { error: 'not_installed', message: 'The Clone Studio is not available in this build.' });
      if (p === 'status' && m === 'GET') return send(res, 200, await voice.status());
      if (m !== 'GET' && !originAllowed(req.headers.origin)) return send(res, 403, { error: 'forbidden origin' });

      if (p === 'audit' && m === 'GET') return send(res, 200, { entries: voice.audit(20) });
      if (p.startsWith('receipt/') && m === 'GET') return send(res, 200, voice.receipt(decodeURIComponent(p.slice(8))));
      if (p.startsWith('job/') && m === 'GET') return send(res, 200, voice.job(decodeURIComponent(p.slice(4))));
      if (p.startsWith('audio/') && m === 'GET') return serveAudio(req, res, voice.audioPath(decodeURIComponent(p.slice(6))), u.searchParams.get('download') === '1');
      if (p.startsWith('sample/') && m === 'DELETE') { voice.forget(decodeURIComponent(p.slice(7))); return send(res, 200, { ok: true }); }

      if (m !== 'POST') return send(res, 404, { error: 'not found' });
      if (!voice.engineInstalled) return send(res, 503, { error: 'not_installed', message: 'The voice engine is not installed yet. In Terminal run: bash voice/setup.sh' });
      if (p === 'sample') { if (vlim.sample()) return tooMany(res); return send(res, 200, await voice.addSample(await readAudio(req))); }
      if (p === 'challenge') { const b = await readJson(req); return send(res, 200, voice.challenge(String(b.sampleId || ''))); }
      if (p === 'consent') {
        if (vlim.consent()) return tooMany(res);
        const speech = ['matched', 'mismatch', 'unavailable'].includes(u.searchParams.get('speech')) ? u.searchParams.get('speech') : 'unavailable';
        return send(res, 200, await voice.consent(u.searchParams.get('sampleId') || '', u.searchParams.get('challengeId') || '', await readAudio(req), speech));
      }
      if (p === 'clone') {
        if (vlim.clone()) return tooMany(res);
        const b = await readJson(req), r = voice.clone(String(b.sampleId || ''), String(b.text ?? ''));
        return send(res, r.decision === 'allow' ? 202 : r.decision === 'blocked' ? 422 : 200, r);
      }
      if (p === 'detect') { if (vlim.detect()) return tooMany(res); return send(res, 200, await voice.detect(await readAudio(req), u.searchParams.get('phone') === '1')); }
      return send(res, 404, { error: 'not found' });
    } catch (e) { return voiceErr(res, e); }
  }

  /** Serve a generated WAV with byte-range support (Safari will not play media without it). */
  function serveAudio(req, res, file, download) {
    fs.stat(file, (err, st) => {
      if (err || !st.isFile()) return send(res, 404, { error: 'not found' });
      const head = { 'Content-Type': 'audio/wav', 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff',
        'Content-Disposition': `${download ? 'attachment' : 'inline'}; filename="synthetic-voice.wav"` };
      const r = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
      if (r && (r[1] || r[2])) {
        let a = r[1] === '' ? st.size - Number(r[2]) : Number(r[1]), b = r[1] === '' || r[2] === '' ? st.size - 1 : Math.min(Number(r[2]), st.size - 1);
        if (!(a >= 0 && a <= b && a < st.size)) { res.writeHead(416, { 'Content-Range': `bytes */${st.size}` }); return res.end(); }
        res.writeHead(206, { ...head, 'Content-Range': `bytes ${a}-${b}/${st.size}`, 'Content-Length': b - a + 1 });
        return req.method === 'HEAD' ? res.end() : fs.createReadStream(file, { start: a, end: b }).pipe(res);
      }
      res.writeHead(200, { ...head, 'Content-Length': st.size });
      if (req.method === 'HEAD') return res.end();
      fs.createReadStream(file).pipe(res);
    });
  }

  // Re-detect the AI (API key or signed-in Claude Code) without restarting. Throttled: at most one check per 1.5 s,
  // and concurrent calls share one check, so the page cannot make the server spawn a stream of `claude` processes.
  async function recheck(req, res) {
    if (!originAllowed(req.headers.origin)) return send(res, 403, { error: 'forbidden origin' });
    if (!redetect) return send(res, 200, { ...status(), checked: false });
    if (!checking && Date.now() - lastCheck >= 1500) {
      checking = (async () => {
        try { Object.assign(P, await redetect()); } catch (e) { console.error('recheck failed:', String(e?.message || e).slice(0, 160)); }
        finally { lastCheck = Date.now(); checking = null; }
      })();
    }
    if (checking) await checking;
    return send(res, 200, { ...status(), checked: true });
  }

  // Second opinion on a script: ONE Claude call, advisory only (server/review.mjs). The text is held in memory for the call and never logged.
  async function review(req, res) {
    if (!originAllowed(req.headers.origin)) return send(res, 403, { error: 'forbidden origin' });
    if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) return send(res, 415, { error: 'send application/json' });
    if (!P.live) return send(res, 503, { error: 'no_key', message: 'The AI second opinion needs live Claude. Press “Turn on AI” in the assistant first. The keyword rules still apply.' });
    if (reviewLimited()) return send(res, 429, { error: 'rate_limited', message: 'Slow down: only a few second opinions are allowed every 10 minutes.' });
    if (inFlight >= (P.cli ? 2 : 3)) return send(res, 429, { error: 'busy', message: 'Still working on earlier requests. Try again in a moment.' });
    let text;
    try { text = validateReview(JSON.parse((await readRaw(req, 2_000)).toString('utf8'))); }
    catch (e) {
      if (e instanceof ReviewError) return send(res, e.status, { error: e.code, message: e.message });
      if (e instanceof VoiceError) return send(res, e.status || 400, { error: e.code, message: e.message });
      return send(res, 400, { error: 'bad_request', message: 'Send {"text": "the script"} as JSON.' });
    }
    const ac = new AbortController();
    res.on('close', () => { if (!res.writableFinished) ac.abort(); });
    inFlight++;
    const provider = { ...P };                                                   // one provider for the whole call
    try {
      const out = await reviewText({ text, provider, signal: ac.signal, friendly: (e) => e?.friendly || friendlyError(e, provider.Anthropic) });
      send(res, 200, out);
    } catch (e) {
      if (ac.signal.aborted) return;
      if (e instanceof ReviewError) return send(res, e.status, { error: e.code, message: e.message });
      console.error('review failed:', String(e?.message || e).slice(0, 160));
      send(res, 502, { error: 'unavailable', message: 'Claude could not be reached for a second opinion.' });
    } finally { inFlight--; }
  }

  async function ask(req, res) {
    if (!originAllowed(req.headers.origin)) return send(res, 403, { error: 'forbidden origin' });
    if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) return send(res, 415, { error: 'send application/json' });
    if (!P.live) return send(res, 503, { error: 'no_key', message: 'No API key or signed-in Claude Code was found, so the assistant is in offline mode.' });
    if (rateLimited()) return send(res, 429, { error: 'rate_limited', message: `Slow down: at most ${LIMIT} questions per 10 minutes.` });
    if (inFlight >= (P.cli ? 2 : 3)) return send(res, 429, { error: 'busy', message: 'Still answering earlier questions. Try again in a moment.' });

    let raw = '';
    req.setEncoding('utf8');
    try {
      for await (const chunk of req) { raw += chunk; if (raw.length > 20_000) return send(res, 413, { error: 'too large' }); }
    } catch { return send(res, 400, { error: 'bad request' }); }
    let body; try { body = JSON.parse(raw); } catch { return send(res, 400, { error: 'invalid JSON' }); }
    const v = validateAsk(body);
    if (typeof v === 'string') return send(res, 400, { error: v });

    res.writeHead(200, { 'Content-Type': 'application/x-ndjson; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'X-Accel-Buffering': 'no' });
    const emit = (ev) => { if (!res.writableEnded) res.write(JSON.stringify(ev) + '\n'); };
    const ac = new AbortController();
    res.on('close', () => { if (!res.writableFinished) ac.abort(); });
    inFlight++;
    const { cli: cliP, client: clientP, model: modelP, effort: effortP, Anthropic: AnthropicP } = P;      // one provider for the whole answer
    try {
      const { usage, model: usedModel } = cliP
        ? await runCliAgent({ history: v.messages, emit, signal: ac.signal, run: cliP.run, model: cliP.model, effort: effortP })
        : await runAgent({ client: clientP, model: modelP, history: v.messages, emit, signal: ac.signal, state, Anthropic: AnthropicP, effort: effortP });
      emit({ type: 'done', model: usedModel || modelP, usage });
    } catch (err) {
      if (!ac.signal.aborted) {
        console.error('ask failed:', err?.status || '', err?.name || '', String(err?.message || '').slice(0, 200));
        emit({ type: 'error', message: err?.friendly || friendlyError(err, AnthropicP) });
      }
    } finally {
      inFlight--;
      res.end();
    }
  }
}

// ── start ────────────────────────────────────────────────────────────────────
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { handler, live, model, effort, via, voice } = await createApp();
  for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => { try { voice.close(); } catch { /* ignore */ } process.exit(0); });
  const server = http.createServer((req, res) => { handler(req, res).catch((e) => { console.error(e); try { res.end(); } catch {} }); });
  server.on('error', (e) => {
    if (e.code === 'EADDRINUSE') console.error(`\n  Port ${PORT} is already in use — the lab may already be running at http://localhost:${PORT}\n`);
    else console.error(e);
    process.exit(1);
  });
  server.listen(PORT, HOST, () => {
    console.log(`\n  Awaaz Voice Safeguards Lab → http://localhost:${PORT}`);
    console.log(!live
      ? '  AI assistant: OFFLINE MODE  (no API key and no signed-in Claude Code found: answers come from the project\'s knowledge base, no AI model)'
      : via === 'claude-code'
        ? `  AI assistant: LIVE via your Claude Code login  (${model}, ${effort} effort; no API key needed; uses your Claude plan)`
        : `  AI assistant: LIVE  (model ${model}, ${effort} effort; key stays on this machine)`);
    console.log('  Press Ctrl+C to stop.\n');
  });
}
