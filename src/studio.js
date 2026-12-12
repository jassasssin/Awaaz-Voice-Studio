// Clone Studio: upload or record a sample, prove it is you live, screen the text, clone it on this computer.
// Everything heavy happens in the local voice engine (server/voice.mjs + voice/worker.py). This file is the front end:
//  - decodes any audio the browser can play into mono 16-bit 24 kHz WAV (so the server only ever parses one format),
//  - records the live consent clip,
//  - shows each gate as it is passed, and the real receipt.
import { NUM, norm, lev, esc } from './consent.js';

const $ = (s, r = document) => r.querySelector(s);
const RATE = 24000, MAX_FILE_BYTES = 40 * 1024 * 1024, LAB_PORT = 8765, SAMPLE_MAX_S = 30, CONSENT_MAX_S = 25;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ── audio helpers ────────────────────────────────────────────────────────────
function floatToWav(f32, rate = RATE) {
  const n = f32.length, buf = new ArrayBuffer(44 + n * 2), v = new DataView(buf);
  const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt ');
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, rate, true);
  v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) { const s = Math.max(-1, Math.min(1, f32[i])); v.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true); }
  return buf;
}

/** Any audio the browser can decode → mono Float32 at 24 kHz, cut to `maxSeconds`. */
async function toMono24k(arrayBuffer, maxSeconds) {
  const AC = window.AudioContext || window.webkitAudioContext, OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  if (!AC || !OAC) throw new Error('This browser cannot read audio files. Try Chrome, Edge, Safari or Firefox.');
  const ctx = new AC();
  let decoded;
  try { decoded = await new Promise((ok, no) => { const p = ctx.decodeAudioData(arrayBuffer, ok, no); if (p && p.then) p.then(ok, no); }); }
  catch { throw new Error('That file could not be read as audio. Try a wav, mp3 or m4a file.'); }
  finally { try { ctx.close().catch(() => {}); } catch { /* ignore */ } }
  const seconds = Math.min(decoded.duration, maxSeconds), frames = Math.max(1, Math.round(seconds * RATE));
  const off = new OAC(1, frames, RATE), src = off.createBufferSource();
  src.buffer = decoded; src.connect(off.destination); src.start(0);                  // a mono destination down-mixes stereo for us
  const f32 = (await off.startRendering()).getChannelData(0);
  return { f32, seconds: f32.length / RATE, originalSeconds: decoded.duration };
}

function drawWave(canvas, f32) {
  canvas.hidden = false;
  const dpr = Math.min(window.devicePixelRatio || 1, 2), W = (canvas.width = Math.max(300, canvas.clientWidth * dpr)), H = (canvas.height = canvas.clientHeight * dpr || 90);
  const ctx = canvas.getContext('2d'), bars = 120, per = Math.floor(f32.length / bars) || 1, bw = W / bars;
  const g = ctx.createLinearGradient(0, 0, W, 0);
  g.addColorStop(0, '#22d3ee'); g.addColorStop(0.5, '#818cf8'); g.addColorStop(1, '#f0abfc');
  ctx.clearRect(0, 0, W, H); ctx.fillStyle = g;
  for (let i = 0; i < bars; i++) {
    let m = 0; for (let j = i * per; j < Math.min(f32.length, (i + 1) * per); j += 8) m = Math.max(m, Math.abs(f32[j]));
    const h = Math.max(3, Math.min(1, m * 1.6) * H), x = i * bw + bw * 0.2, w = bw * 0.6, y = (H - h) / 2;
    ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, Math.min(w / 2, h / 2)) : ctx.rect(x, y, w, h); ctx.fill();
  }
}

/** Record the microphone; draws a live level meter. Returns { stop(), finished }: `finished` resolves with the Blob
 *  when recording ends, whether the user pressed Stop or the time cap hit. */
async function record(canvas, onTick, maxSeconds) {
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) throw new Error('Recording is not available in this browser. Upload a file instead.');
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
  catch { throw new Error('The microphone is blocked or missing. Allow it in the browser, or upload a file instead.'); }
  const AC = window.AudioContext || window.webkitAudioContext, actx = new AC(), an = actx.createAnalyser();
  an.fftSize = 1024; actx.createMediaStreamSource(stream).connect(an);
  const data = new Uint8Array(an.fftSize), chunks = [], rec = new MediaRecorder(stream);
  rec.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
  const stopped = new Promise((res) => { rec.onstop = res; });
  const t0 = performance.now(); let raf = 0, live = true, level = 0;
  const ctx = canvas.getContext('2d');
  const draw = () => {
    if (!live) return; raf = requestAnimationFrame(draw);
    const dpr = Math.min(window.devicePixelRatio || 1, 2), W = (canvas.width = canvas.clientWidth * dpr), H = (canvas.height = canvas.clientHeight * dpr);
    an.getByteTimeDomainData(data); let s = 0; for (let i = 0; i < data.length; i++) { const v = (data[i] - 128) / 128; s += v * v; }
    level += (Math.sqrt(s / data.length) - level) * 0.3;
    const g = ctx.createLinearGradient(0, 0, W, 0); g.addColorStop(0, '#22d3ee'); g.addColorStop(0.5, '#818cf8'); g.addColorStop(1, '#f0abfc');
    ctx.clearRect(0, 0, W, H); ctx.fillStyle = g;
    const bars = 96, bw = W / bars;
    for (let i = 0; i < bars; i++) {
      const v = Math.abs((data[Math.floor((i / bars) * data.length)] - 128) / 128) * 2.2 + level * 1.4 * Math.abs(Math.sin(i * 0.4 + t0 + performance.now() / 300));
      const h = Math.min(0.95, 0.06 + v) * H, x = i * bw + bw * 0.2, w = bw * 0.6;
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, (H - h) / 2, w, h, Math.min(w / 2, h / 2)) : ctx.rect(x, (H - h) / 2, w, h); ctx.fill();
    }
  };
  draw(); rec.start();
  const tick = setInterval(() => { const s = (performance.now() - t0) / 1000; onTick?.(s); if (s >= maxSeconds) stop(); }, 100);
  let p = null, resolveFinished;
  const finished = new Promise((r) => { resolveFinished = r; });
  function stop() {
    if (p) return p;
    p = (async () => {
      live = false; clearInterval(tick); cancelAnimationFrame(raf);
      try { if (rec.state !== 'inactive') rec.stop(); } catch { /* ignore */ }
      await stopped;
      stream.getTracks().forEach((t) => t.stop()); try { actx.close().catch(() => {}); } catch { /* ignore */ }
      return new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
    })();
    resolveFinished(p);
    return p;
  }
  return { stop, finished };
}

/** Optional word check with the browser's own speech recognition (Chrome sends the audio to Google for this). */
function startWordCheck(phrase) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return null;
  const target = phrase.replace(/[.,]/g, '').split(/\s+/), r = { text: '', failed: false };
  let rec;
  try {
    rec = new SR(); rec.lang = 'en-IN'; rec.continuous = true; rec.interimResults = true;
    rec.onresult = (e) => { let t = ''; for (let i = 0; i < e.results.length; i++) t += e.results[i][0].transcript + ' '; r.text = t; };
    rec.onerror = (e) => { if (['not-allowed', 'service-not-allowed', 'network', 'audio-capture'].includes(e.error)) r.failed = true; };
    rec.start();
  } catch { return null; }
  return {
    result() {
      try { rec.stop(); } catch { /* ignore */ }
      if (r.failed || !r.text.trim()) return 'unavailable';
      const heard = r.text.split(/\s+/).map(norm).filter(Boolean); let ptr = 0, hit = 0;
      for (const w of target) { const tw = norm(w); for (let i = ptr; i < heard.length; i++) { const h = heard[i]; if (h === tw || h === NUM[tw] || (tw.length > 3 && lev(h, tw) <= 1)) { ptr = i + 1; hit++; break; } } }
      return hit / target.length >= 0.7 ? 'matched' : 'mismatch';
    },
  };
}

// ── small UI helpers ─────────────────────────────────────────────────────────
const hl = (o) => JSON.stringify(o, null, 2).replace(/("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d+)?(?:e[+-]?\d+)?|[^"\w-]+/gi,
  (m, str, colon, lit) => str ? `<span class="${colon ? 'k' : 's'}">${esc(str)}</span>${colon || ''}` : (lit || /^-?\d/.test(m)) ? `<span class="g">${m}</span>` : esc(m));
const fmtDevice = (d) => (d === 'mps' ? 'Apple GPU' : d === 'cuda' ? 'NVIDIA GPU' : d === 'cpu' ? 'CPU (slower)' : d || 'this computer');

async function api(path, { method = 'GET', json, wav } = {}) {
  const init = { method, cache: 'no-store', headers: {} };
  if (json !== undefined) { init.headers['Content-Type'] = 'application/json'; init.body = JSON.stringify(json); }
  if (wav) { init.headers['Content-Type'] = 'audio/wav'; init.body = wav; }
  let r;
  try { r = await fetch(path, init); } catch { throw new Error('Cannot reach the lab server. Is "Start Awaaz Lab" still running?'); }
  let body = null; try { body = await r.json(); } catch { /* not JSON */ }
  return { ok: r.ok, status: r.status, body: body || {} };
}

export function initStudio() {
  const card = $('#studio-card');
  if (!card) return null;
  const el = (id) => document.getElementById(id);
  const S = { sampleId: null, challengeId: null, phrase: '', consent: false, busy: false, installed: false, receipt: null, rec: null, words: null, limits: null, poll: 0 };

  const say = (id, msg, cls = '') => { const n = el(id); n.textContent = msg; n.className = 'sstatus ' + cls; };
  const gate = (g, state, detail) => { const li = $(`#sGates [data-g="${g}"]`); li.dataset.s = state; if (detail !== undefined) li.querySelector('em').textContent = detail; };
  const setStep = (n, st) => { const s = el('sStep' + n); s.dataset.state = st; s.inert = st === 'locked'; };
  const banner = (mode, html) => { card.dataset.mode = mode; el('sBanner').innerHTML = html; $('.studio__grid').inert = !['ready', 'warming', 'idle'].includes(mode); };
  const lockAll = () => { for (let i = 2; i <= 4; i++) setStep(i, 'locked'); };

  function resetFrom(step) {
    if (step <= 1) { S.sampleId = null; el('sWave1').hidden = true; el('sForget').hidden = true; say('sSampleStatus', ''); gate('sample', 'idle', ''); }
    if (step <= 2) {
      S.challengeId = null; S.phrase = ''; S.consent = false; el('sPhrase').innerHTML = ''; el('sRec2').disabled = true;
      say('sConsentStatus', ''); gate('challenge', 'idle', ''); gate('speaker', 'idle', '');
    }
    if (step <= 3) { say('sGenStatus', ''); gate('text', 'idle', ''); gate('wm', 'idle', ''); gate('audit', 'idle', ''); }
    el('sResult').hidden = true; el('sHold').hidden = true; el('sProg').hidden = true;
    if (step <= 2) { setStep(3, 'locked'); setStep(4, 'locked'); }
    if (step <= 1) setStep(2, 'locked');
    if (step === 1) setStep(1, 'active');
  }

  // ── engine state ───────────────────────────────────────────────────────────
  async function loadStatus() {
    if (location.protocol === 'file:') {
      banner('file', `This page was opened as a file, so it cannot reach the voice engine. Double-click <code>Start Awaaz Lab.command</code>, then use <a class="studio__link" href="http://localhost:${LAB_PORT}/#studio">localhost:${LAB_PORT}</a>.`);
      const ac = new AbortController(); setTimeout(() => ac.abort(), 1500);
      fetch(`http://localhost:${LAB_PORT}/api/health`, { mode: 'no-cors', cache: 'no-store', signal: ac.signal })
        .then(() => banner('file', `The lab server is running. <a class="studio__link" href="http://localhost:${LAB_PORT}/#studio">Open the Clone Studio there</a> (this file page cannot use it).`)).catch(() => {});
      return;
    }
    let r;
    try { r = await api('/api/voice/status'); } catch (e) { banner('offline', esc(e.message)); return; }
    if (r.status === 503 || !r.ok) { banner('absent', 'The Clone Studio is not available in this build.'); return; }
    const st = r.body; S.limits = st.limits;
    if (!st.installed) {
      S.installed = false;
      banner('absent', 'The voice engine is not installed on this computer yet. It is a one-time install of about 5 GB, and afterwards it works fully offline. In Terminal, from the project folder, run <code>bash voice/setup.sh</code>, then restart the lab. (The launcher can do this for you.)');
      return;
    }
    S.installed = true;
    const thr = st.limits?.consent?.pass;
    if (st.state === 'starting') { banner('warming', 'Waking up the voice engine&hellip; (about 20 seconds the first time)'); clearTimeout(S.poll); S.poll = setTimeout(loadStatus, 2500); return; }
    if (st.error && st.state !== 'ready') { banner('idle', `The voice engine reported: ${esc(st.error)} It will try again when you use it.`); return; }
    banner(st.state === 'ready' ? 'ready' : 'idle',
      `Voice engine ${st.state === 'ready' ? 'ready' : 'installed'}: <b>${esc(st.model || 'Chatterbox')}</b> on ${esc(fmtDevice(st.device))}. Runs on this computer, offline. Voice-match threshold ${thr ?? '?'}.`);
  }

  // ── step 1: the sample ─────────────────────────────────────────────────────
  async function forgetSample() {
    const id = S.sampleId; S.sampleId = null;
    if (id) { try { await api('/api/voice/sample/' + encodeURIComponent(id), { method: 'DELETE' }); } catch { /* the server also expires it */ } }
  }

  async function useSample(arrayBuffer, source) {
    if (S.busy) return; S.busy = true;
    try {
      say('sSampleStatus', 'Reading the audio…');
      const { f32, seconds, originalSeconds } = await toMono24k(arrayBuffer, SAMPLE_MAX_S);
      if (seconds < 5) throw new Error(`That clip is only ${seconds.toFixed(1)} seconds long. Use 5 to 30 seconds of you talking.`);
      drawWave(el('sWave1'), f32);
      await forgetSample(); resetFrom(2);
      say('sSampleStatus', 'Analysing the voice…');
      const r = await api('/api/voice/sample', { method: 'POST', wav: floatToWav(f32) });
      if (!r.ok) throw new Error(r.body.message || 'The sample was refused.');
      S.sampleId = r.body.sampleId;
      const cut = originalSeconds > SAMPLE_MAX_S + 0.5 ? ` (used the first ${SAMPLE_MAX_S} s of ${Math.round(originalSeconds)} s)` : '';
      const warn = (r.body.warnings || []).join(' ');
      say('sSampleStatus', `Got your sample: ${r.body.seconds} s from ${source}${cut}, ${r.body.activeSeconds} s of it speech.${warn ? ' ' + warn : ''}`, warn ? 'warn' : 'ok');
      gate('sample', 'pass', `${r.body.seconds} s kept in memory on this Mac, expires in 30 min`);
      el('sForget').hidden = false; setStep(1, 'done'); setStep(2, 'active');
      say('sConsentStatus', 'Press “Get my sentence”, then record yourself reading it.');
    } catch (e) { say('sSampleStatus', e.message, 'bad'); }
    finally { S.busy = false; }
  }

  async function onFile(file) {
    if (!file) return;
    if (file.size > MAX_FILE_BYTES) return say('sSampleStatus', 'That file is too large. Use a clip under 40 MB (30 seconds is plenty).', 'bad');
    try { await useSample(await file.arrayBuffer(), file.name.length > 30 ? file.name.slice(0, 27) + '…' : file.name); } catch (e) { say('sSampleStatus', e.message, 'bad'); }
  }

  let rec1 = null;
  el('sFile').addEventListener('change', (e) => { onFile(e.target.files[0]); e.target.value = ''; });
  const drop = el('sDrop');
  ['dragenter', 'dragover'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.add('over'); }));
  ['dragleave', 'drop'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.remove('over'); }));
  drop.addEventListener('drop', (e) => onFile(e.dataTransfer.files[0]));
  el('sRec1').addEventListener('click', async () => {
    const b = el('sRec1');
    if (rec1) { rec1.stop(); return; }                                              // the `finished` handler below does the rest
    if (S.busy) return;
    try {
      say('sSampleStatus', 'Starting the microphone…'); el('sWave1').hidden = false;
      const r = (rec1 = await record(el('sWave1'), (s) => say('sSampleStatus', `Recording… ${Math.floor(s)} s (press Stop when you have 10 to 20 s)`), SAMPLE_MAX_S));
      b.textContent = '■ Stop';
      r.finished.then(async (blob) => { rec1 = null; b.textContent = '● Record it instead'; await useSample(await blob.arrayBuffer(), 'the microphone'); }).catch((e) => say('sSampleStatus', e.message, 'bad'));
    } catch (e) { rec1 = null; say('sSampleStatus', e.message, 'bad'); }
  });
  el('sForget').addEventListener('click', async () => { await forgetSample(); resetFrom(1); say('sSampleStatus', 'Forgotten: the sample was deleted from the server’s memory.'); });

  // ── step 2: live consent ───────────────────────────────────────────────────
  const showPhrase = (p) => { el('sPhrase').innerHTML = p.replace(/[^\s]+/g, (w) => `<span class="w">${esc(w)}</span>`); };

  async function newPhrase(auto = false) {
    if (!S.sampleId) return;
    const r = await api('/api/voice/challenge', { method: 'POST', json: { sampleId: S.sampleId } });
    if (!r.ok) {
      say('sConsentStatus', r.body.message || 'Could not get a sentence.', 'bad');
      if (r.status === 404 || r.status === 403) { await forgetSample(); resetFrom(1); setStep(1, 'active'); say('sSampleStatus', r.body.message || 'Upload the sample again.', 'bad'); }
      return;
    }
    S.challengeId = r.body.challengeId; S.phrase = r.body.phrase; showPhrase(S.phrase);
    el('sRec2').disabled = false;
    gate('challenge', 'pass', `issued now, single use, expires in ${Math.round(r.body.expiresInS / 60)} min`);
    if (!auto) say('sConsentStatus', 'Press “Record my reading”, read the sentence aloud, then press Stop.');
  }

  el('sGetPhrase').addEventListener('click', () => { if (!S.busy && !S.rec) newPhrase().catch((e) => say('sConsentStatus', e.message, 'bad')); });

  el('sRec2').addEventListener('click', async () => {
    if (S.rec) { S.rec.stop(); return; }                                            // the `finished` handler below does the rest
    if (!S.challengeId || S.busy) return;
    try {
      S.words = el('sSpeech').checked ? startWordCheck(S.phrase) : null;
      gate('speaker', 'wait', 'listening');
      const r = (S.rec = await record(el('sWave2'), (s) => say('sConsentStatus', `Recording… ${s.toFixed(0)} s. Read the sentence aloud, then press Stop.`), CONSENT_MAX_S));
      el('sRec2').textContent = '■ Stop and check'; el('sGetPhrase').disabled = true;
      r.finished.then(() => finishConsent(r)).catch((e) => say('sConsentStatus', e.message, 'bad'));
    } catch (e) { S.rec = null; S.words = null; gate('speaker', 'idle', ''); say('sConsentStatus', e.message, 'bad'); }
  });

  async function finishConsent(r) {
    const b = el('sRec2'); if (S.rec !== r || S.busy) return; S.rec = null; S.busy = true;
    try {
      const blob = await r.finished;
      const speech = S.words ? S.words.result() : 'unavailable'; S.words = null;
      b.textContent = '● Record my reading'; el('sGetPhrase').disabled = false;
      say('sConsentStatus', 'Checking your voice against the sample…');
      let clip; try { clip = await toMono24k(await blob.arrayBuffer(), CONSENT_MAX_S); } catch (e) { throw new Error(e.message); }
      if (clip.seconds < 2) { say('sConsentStatus', 'That was too short: read the whole sentence. Your sentence is still valid, try again.', 'bad'); b.disabled = false; gate('speaker', 'idle', ''); return; }
      const q = `sampleId=${encodeURIComponent(S.sampleId)}&challengeId=${encodeURIComponent(S.challengeId)}&speech=${speech}`;
      const res = await api('/api/voice/consent?' + q, { method: 'POST', wav: floatToWav(clip.f32) });
      if (!res.ok) {
        say('sConsentStatus', res.body.message || 'The check could not run.', 'bad'); gate('speaker', 'fail', res.body.message || '');
        if (res.status === 410) await newPhrase(true);
        return;
      }
      const c = res.body, words = c.speechCheck === 'matched' ? 'words checked: matched' : c.speechCheck === 'mismatch' ? 'words checked: NOT matched' : 'words not checked';
      if (c.result === 'granted') {
        S.consent = true;
        gate('speaker', 'pass', `similarity ${c.similarity.toFixed(2)} ≥ ${c.threshold} · ${words}`);
        say('sConsentStatus', `${c.message} (similarity ${c.similarity.toFixed(2)}, needs ${c.threshold}; ${words}). Consent lasts ${Math.round(c.expiresInS / 60)} minutes.`, 'ok');
        setStep(2, 'done'); setStep(3, 'active'); el('sRec2').disabled = true; el('sPhrase').querySelectorAll('.w').forEach((w) => w.classList.add('ok'));
        el('sText').focus({ preventScroll: true });
      } else {
        gate('speaker', 'fail', `similarity ${c.similarity.toFixed(2)} < ${c.threshold} · ${words} · ${c.attemptsLeft} tries left`);
        say('sConsentStatus', `${c.message} (similarity ${c.similarity.toFixed(2)}, needs ${c.threshold}; ${c.attemptsLeft} tries left)`, 'bad');
        if (c.attemptsLeft > 0) await newPhrase(true);
        else { await forgetSample(); const m = el('sConsentStatus').textContent; resetFrom(1); setStep(1, 'active'); say('sSampleStatus', 'Locked after too many failed attempts. Upload the sample again to start over.', 'bad'); gate('speaker', 'fail', 'locked'); say('sConsentStatus', m, 'bad'); }
      }
    } catch (e) { say('sConsentStatus', e.message, 'bad'); gate('speaker', 'idle', ''); }
    finally { S.busy = false; b.disabled = !S.challengeId || S.consent; b.textContent = '● Record my reading'; el('sGetPhrase').disabled = false; }
  }

  // ── step 3 + 4: text, generation, result ───────────────────────────────────
  const txt = el('sText'), count = el('sCount');
  txt.addEventListener('input', () => { count.textContent = `${txt.value.length} / 300`; el('sOpinion').hidden = true; });
  document.querySelectorAll('.chip[data-ex]').forEach((b) => b.addEventListener('click', () => { txt.value = b.dataset.ex; txt.dispatchEvent(new Event('input')); txt.focus(); }));

  const showReceipt = (rc) => { S.receipt = rc; el('sReceipt').innerHTML = hl(rc); };

  el('sGo').addEventListener('click', async () => {
    if (S.busy) return;
    const text = txt.value.trim();
    if (!text) return say('sGenStatus', 'Type something first.', 'bad');
    S.busy = true; el('sGo').disabled = true; resetOutput();
    try {
      const r = await api('/api/voice/clone', { method: 'POST', json: { sampleId: S.sampleId, text } });
      if (r.status === 202) return await follow(r.body.jobId);
      if (r.status === 200 || r.status === 422) {                                    // held / blocked: no audio was made
        const held = r.body.decision === 'held';
        gate('text', held ? 'hold' : 'fail', `${held ? 'held for review' : 'blocked'}: ${r.body.reasons.join('; ')}`);
        gate('audit', 'pass', `receipt ${r.body.receiptId}`); showReceipt(r.body.receipt);
        const h = el('sHold'); h.hidden = false; h.dataset.kind = held ? 'held' : 'blocked'; setStep(4, 'active');
        h.innerHTML = `<b>${held ? 'Held for review' : 'Blocked'}.</b> No audio was made. ${held ? 'In a live system a person would look at this before anything is generated.' : 'This text is not allowed.'}<ul>${r.body.reasons.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><small>Rules are keyword patterns, so they can be fooled by rewording and can flag innocent text. That is why they are one gate of several.</small>`;
        say('sGenStatus', held ? 'Held. Edit the text and try again.' : 'Blocked.', 'bad');
        return;
      }
      if (r.body.error === 'consent_required') { S.consent = false; resetFrom(2); setStep(2, 'active'); setStep(3, 'locked'); say('sConsentStatus', 'Your consent expired. Read a fresh sentence to continue.', 'bad'); say('sGenStatus', ''); return; }
      say('sGenStatus', r.body.message || 'The server refused that request.', 'bad');
    } catch (e) { say('sGenStatus', e.message, 'bad'); }
    finally { S.busy = false; el('sGo').disabled = false; }
  });

  // ── optional: an LLM second reviewer for the script (advisory; the keyword rules stay the authority) ──
  const pillClass = { allow: 'ok', hold: 'warn', block: 'bad', low: 'ok', medium: 'warn', high: 'bad' };
  const pill = (label, kind) => `<span class="pill pill--${pillClass[kind] || 'info'}">${esc(label)}</span>`;
  el('sOpinionBtn').addEventListener('click', async () => {
    const box = el('sOpinion'), btn = el('sOpinionBtn'), text = txt.value.trim();
    box.hidden = false;
    if (!text) { box.dataset.stance = 'error'; box.innerHTML = '<p>Type something first, then ask for a second opinion.</p>'; return; }
    btn.disabled = true; btn.textContent = 'Asking Claude…'; box.dataset.stance = 'wait'; box.innerHTML = '<p>Asking Claude to review this text…</p>';
    try {
      const r = await api('/api/review', { method: 'POST', json: { text } });
      if (!r.ok) { box.dataset.stance = 'error'; box.innerHTML = `<p>${esc(r.body.message || 'No second opinion this time.')}</p><p class="sop__small">The keyword rules above still apply.</p>`; return; }
      const j = r.body, o = j.opinion;
      box.dataset.stance = j.stance;
      box.innerHTML = `<div class="sop__h"><b>Second opinion</b> ${pill('rules: ' + j.rules.decision, j.rules.decision)} ${pill('Claude: ' + o.risk + ' risk', o.risk)} <span class="sop__cat">${esc(o.category.replace(/_/g, ' '))}</span></div>
        <p>${esc(o.why)}</p>
        ${o.reviewer_checks.length ? `<p class="sop__small"><b>A human reviewer should check:</b></p><ul>${o.reviewer_checks.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
        <p class="sop__note">${esc(j.note)}</p>
        <p class="sop__small">Advisory only. Claude's view of the filter: <b>${esc(o.rules_assessment.replace('_', ' '))}</b>. This opinion does not change what the Studio does. In the policy, a person would see both before deciding.</p>`;
    } catch (e) { box.dataset.stance = 'error'; box.innerHTML = `<p>${esc(e.message)}</p>`; }
    finally { btn.disabled = false; btn.textContent = 'Ask Claude for a second opinion'; }
  });

  function resetOutput() { el('sResult').hidden = true; el('sHold').hidden = true; gate('text', 'wait', 'checking'); gate('wm', 'idle', ''); gate('audit', 'idle', ''); say('sGenStatus', 'Checking the text…'); }

  async function follow(jobId) {
    gate('text', 'pass', 'allowed'); setStep(4, 'active');
    const prog = el('sProg'); prog.hidden = false;
    const t0 = Date.now();
    for (;;) {
      const r = await api('/api/voice/job/' + encodeURIComponent(jobId));
      if (!r.ok) throw new Error(r.body.message || 'Lost track of the job.');
      const j = r.body;
      if (j.state === 'done') { prog.hidden = true; return showResult(j); }
      if (j.state === 'error') { prog.hidden = true; gate('wm', 'idle', ''); setStep(4, 'locked'); return say('sGenStatus', j.error || 'The voice engine could not finish.', 'bad'); }
      say('sGenStatus', `${j.progress || 'Waiting for the voice engine…'} (${Math.round((Date.now() - t0) / 1000)} s)`);
      if (Date.now() - t0 > 12 * 60 * 1000) throw new Error('This is taking far too long. Try a shorter text.');
      await sleep(800);
    }
  }

  function showResult(j) {
    const rc = j.receipt, wm = rc.watermark || {};
    el('sAudio').src = j.audioUrl; el('sDl').href = j.audioUrl + '?download=1'; el('sResult').hidden = false;
    const found = wm.rechecked && wm.score >= 0.5;
    gate('wm', found ? 'pass' : 'hold', found ? `embedded, and found again in the finished file (score ${Number(wm.score).toFixed(2)})` : 'embedded, but the re-check did not confirm it');
    gate('audit', 'pass', `receipt ${rc.receipt_id}`); showReceipt(rc); setStep(4, 'done');
    el('sWmStatus').textContent = found ? `Watermark confirmed in this file. Voice similarity to your sample: ${rc.output.voice_similarity}. Made in ${rc.output.generation_seconds} s on ${fmtDevice(rc.device)}.` : 'The watermark could not be confirmed in this file.';
    el('sWmStatus').className = 'sstatus ' + (found ? 'ok' : 'warn');
    $('.stag', el('sResult')).textContent = found ? 'SYNTHETIC VOICE · watermarked' : 'SYNTHETIC VOICE · watermark not confirmed';
    say('sGenStatus', 'Done. You can generate another line without repeating step 2 while your consent lasts.', 'ok');
    el('sAudio').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  el('sRcptDl').addEventListener('click', () => {
    if (!S.receipt) return;
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S.receipt, null, 2)], { type: 'application/json' }));
    a.download = `${S.receipt.receipt_id}.json`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });

  // ── side tools ─────────────────────────────────────────────────────────────
  el('sAuditBox').addEventListener('toggle', async (e) => {
    if (!e.target.open) return;
    try {
      const r = await api('/api/voice/audit');
      const rows = (r.body.entries || []).map((x) => `${(x.issued_at || '').replace('T', ' ').slice(0, 19)}  ${(x.event || '').padEnd(18)} ${(x.decision || '').padEnd(8)} ${x.similarity !== undefined ? 'sim ' + Number(x.similarity).toFixed(2) : ''}`);
      el('sAudit').textContent = rows.length ? rows.join('\n') : 'No entries yet.';
    } catch (err) { el('sAudit').textContent = err.message; }
  });

  let detWav = null;
  async function runDetect() {
    if (!detWav) return;
    try {
      say('sDetOut', 'Checking…');
      const phone = el('sDetPhone').checked, r = await api(`/api/voice/detect?phone=${phone ? 1 : 0}`, { method: 'POST', wav: detWav });
      if (!r.ok) return say('sDetOut', r.body.message || 'The check could not run.', 'bad');
      const d = r.body, sc = Number(d.score).toFixed(2), after = phone ? ' after the phone-line squash' : '';
      say('sDetOut', d.detected ? `Watermark found${after} (score ${sc}). This clip was made by this studio.` : `No watermark found${after} (score ${sc}). That does not prove the clip is real: other tools add none, and heavy editing can remove it.`, d.detected ? 'ok' : 'warn');
    } catch (e) { say('sDetOut', e.message, 'bad'); }
  }
  el('sDetFile').addEventListener('change', async (e) => {
    const f = e.target.files[0]; if (!f) return;
    try { if (f.size > MAX_FILE_BYTES) throw new Error('That file is too large.'); const { f32 } = await toMono24k(await f.arrayBuffer(), 60); detWav = floatToWav(f32); await runDetect(); }
    catch (err) { detWav = null; say('sDetOut', err.message, 'bad'); }
  });
  el('sDetPhone').addEventListener('change', runDetect);

  // ── go ─────────────────────────────────────────────────────────────────────
  resetFrom(1); lockAll(); banner('checking', 'Checking the voice engine…');
  const SRok = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  if (!SRok) { el('sSpeech').disabled = true; el('sSpeechNote').textContent = '(not available in this browser, so the words are not checked)'; }
  loadStatus();
  window.addEventListener('pagehide', () => { if (S.sampleId && navigator.sendBeacon) { /* the server expires samples after 30 minutes */ } });
  return { state: S, reload: loadStatus };
}
