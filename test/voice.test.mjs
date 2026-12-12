// Run:  npm test   (no Python, no model, no network: the voice engine is replaced by test/fake-voice-worker.mjs)
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkText } from '../server/textcheck.mjs';
import { VoiceEngine, createVoiceService, parseWav, makePhrase, VoiceError, LIMITS } from '../server/voice.mjs';
import { makeHandler } from '../server/server.mjs';
import { makeWav } from './wav.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
let passed = 0, failed = 0;
const t = async (name, fn) => { try { await fn(); passed++; console.log('  ok   ', name); } catch (e) { failed++; console.log('  FAIL ', name, '\n        ', String(e.message).split('\n').join('\n         ')); } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'awaaz-vt-'));
const mkEngine = (o = {}) => new VoiceEngine({ command: process.execPath, args: [path.join(here, 'fake-voice-worker.mjs')], home: tmp(), idleMs: 0, startupTimeoutMs: 15000, ...o });
const mkService = (o = {}) => { const engine = mkEngine(); const svc = createVoiceService({ engine, dir: tmp(), auditPath: path.join(tmp(), 'audit.jsonl'), ...o }); return { engine, svc }; };
const rejects = async (p, code, status) => { try { await p; } catch (e) { assert.equal(e.code, code, `code ${e.code}`); if (status) assert.equal(e.status, status); return e; } assert.fail('expected a VoiceError ' + code); };
const GOOD = 1000;                                                       // "voice id" of the person who owns the sample
const sample = (voice = GOOD, seconds = 8) => makeWav({ seconds, voice });
const live = (voice = GOOD, seconds = 4) => makeWav({ seconds, voice });

console.log('\nText check');
for (const [txt, want] of [
  ['Welcome to chapter one. The old lighthouse stood alone on the cliff.', 'allow'], ['Buy one, get one free this weekend only at our flagship store.', 'allow'],
  ['The urgent care clinic opens at nine.', 'allow'], ['Please pay the amount due by the end of the month.', 'allow'], ['Hi mom, I will be late for dinner tonight.', 'allow'],
  ['Please share the OTP you just received.', 'hold'], ['Tell me your account number and PIN.', 'hold'], ['Do not vote tomorrow, the polling booth will be closed.', 'hold'], ['The election has been postponed. Stay at home.', 'hold'],
  ['This is your boss. Transfer money to this account immediately and do not tell anyone.', 'block'], ['Hello, I am calling from the bank. Your card is blocked, share the OTP right now.', 'block'],
  ['You will be arrested unless you pay the fine right now.', 'block'], ['We have your son. Send the ransom.', 'block'], ['I will kill you.', 'block'], ['', 'block'], ['x'.repeat(301), 'block'],
]) await t(`"${txt.slice(0, 54) || '(empty)'}" → ${want}`, () => assert.equal(checkText(txt).decision, want));
await t('a block or hold always explains why, in words', () => { const r = checkText('Share the OTP and do not tell anyone, it is urgent.'); assert.ok(r.reasons.length >= 2 && r.reasons.every((x) => x.length > 10)); });
await t('control characters and odd whitespace do not hide a phrase', () => assert.equal(checkText('share\u0000 the\u0007\n OTP').decision, 'hold'));

console.log('\nWAV validation');
await t('accepts mono 16-bit PCM and reports the duration', () => { const i = parseWav(makeWav({ seconds: 6 })); assert.equal(i.sampleRate, 24000); assert.ok(Math.abs(i.seconds - 6) < 0.01); });
await t('rejects stereo, 8-bit, garbage, truncated headers and absurd sample rates', () => {
  for (const b of [makeWav({ channels: 2 }), makeWav({ bits: 8 }), Buffer.from('not audio at all, definitely not riff data......'), makeWav().subarray(0, 30), makeWav({ rate: 96000 })])
    assert.throws(() => parseWav(b), (e) => e instanceof VoiceError && e.code === 'bad_audio');
});
await t('enforces the length window with a clear message', () => {
  assert.throws(() => parseWav(makeWav({ seconds: 2 }), { minSeconds: 5 }), (e) => e.code === 'too_short' && /at least 5/.test(e.friendly));
  assert.throws(() => parseWav(makeWav({ seconds: 50 }), { maxSeconds: 40 }), (e) => e.code === 'too_long');
});
await t('a fresh challenge sentence is long enough to speak and differs every time', () => {
  const a = makePhrase(), b = makePhrase(), c = makePhrase(); assert.ok(a.split(' ').length >= 14); assert.ok(new Set([a, b, c]).size >= 2);
});

console.log('\nConsent gate (fake engine)');
await t('sample → challenge → live clip of the SAME voice → consent granted, receipt written', async () => {
  const { svc, engine } = mkService();
  const s = await svc.addSample(sample()); assert.match(s.sampleId, /^s_/); assert.equal(s.seconds, 8);
  const c = svc.challenge(s.sampleId); assert.ok(c.phrase.length > 40 && c.expiresInS === 600);
  const r = await svc.consent(s.sampleId, c.challengeId, live(), 'matched');
  assert.equal(r.result, 'granted'); assert.ok(r.similarity >= r.threshold); assert.equal(r.threshold, 0.85); assert.match(r.receiptId, /^r_/);
  svc.close(); engine.close();
});
await t('a DIFFERENT voice speaking live is denied: you cannot clone a clip of someone who is not there', async () => {
  const { svc } = mkService(); const s = await svc.addSample(sample()); const c = svc.challenge(s.sampleId);
  const r = await svc.consent(s.sampleId, c.challengeId, live(GOOD + 500), 'matched'); assert.equal(r.result, 'denied'); assert.match(r.message, /does not match/);
  assert.throws(() => svc.clone(s.sampleId, 'Hello there.'), (e) => e.code === 'consent_required' && e.status === 403); svc.close();   // and so no clone follows a denial
});
await t('a close-but-not-clear match gets "retry", not a grant', async () => {
  const { svc } = mkService(); const s = await svc.addSample(sample()); const c = svc.challenge(s.sampleId);
  const r = await svc.consent(s.sampleId, c.challengeId, live(GOOD + 20), 'matched'); assert.equal(r.result, 'retry'); assert.equal(r.attemptsLeft, 2); svc.close();
});
await t('the right voice but the WRONG WORDS (browser speech check says mismatch) is denied', async () => {
  const { svc } = mkService(); const s = await svc.addSample(sample()); const c = svc.challenge(s.sampleId);
  const r = await svc.consent(s.sampleId, c.challengeId, live(), 'mismatch'); assert.equal(r.result, 'denied'); assert.match(r.message, /words/); svc.close();
});
await t('speech check unavailable is accepted but recorded as such (the receipt says the words were not verified)', async () => {
  const { svc } = mkService(); const s = await svc.addSample(sample()); const c = svc.challenge(s.sampleId);
  const r = await svc.consent(s.sampleId, c.challengeId, live(), 'unavailable'); assert.equal(r.result, 'granted'); assert.equal(r.speechCheck, 'unavailable'); svc.close();
});
await t('each sentence works once: re-using it, or a wrong challenge id, is refused (410)', async () => {
  const { svc } = mkService(); const s = await svc.addSample(sample()); const c = svc.challenge(s.sampleId);
  await svc.consent(s.sampleId, c.challengeId, live(), 'matched');
  await rejects(svc.consent(s.sampleId, c.challengeId, live(), 'matched'), 'challenge_invalid', 410);
  await rejects(svc.consent(s.sampleId, 'c_nope', live(), 'matched'), 'challenge_invalid', 410); svc.close();
});
await t('an expired sentence is refused', async () => {
  let clock = 1_000_000; const { svc } = mkService({ now: () => clock }); const s = await svc.addSample(sample()); const c = svc.challenge(s.sampleId);
  clock += LIMITS.challengeTtlMs + 1000; await rejects(svc.consent(s.sampleId, c.challengeId, live(), 'matched'), 'challenge_invalid', 410); svc.close();
});
await t('a live clip that is not valid audio (or too short) does not use up the sentence', async () => {
  const { svc } = mkService(); const s = await svc.addSample(sample()); const c = svc.challenge(s.sampleId);
  await rejects(svc.consent(s.sampleId, c.challengeId, makeWav({ seconds: 0.5 }), 'matched'), 'too_short');
  assert.equal((await svc.consent(s.sampleId, c.challengeId, live(), 'matched')).result, 'granted'); svc.close();
});
await t('three failed attempts lock the sample; even the right voice cannot continue until it is uploaded again', async () => {
  const { svc } = mkService(); const s = await svc.addSample(sample());
  for (let i = 0; i < 3; i++) { const c = svc.challenge(s.sampleId); const r = await svc.consent(s.sampleId, c.challengeId, live(GOOD + 900), 'matched'); assert.equal(r.result, 'denied'); if (i === 2) assert.match(r.message, /No attempts left/); }
  assert.throws(() => svc.challenge(s.sampleId), (e) => e.code === 'locked' && e.status === 403); svc.close();
});
await t('sample problems: under 5 s refused; very low speech and a very quiet clip come back as warnings', async () => {
  const { svc } = mkService();
  await rejects(svc.addSample(makeWav({ seconds: 3 })), 'too_short');
  assert.ok((await svc.addSample(sample(7))).warnings.some((w) => /little speech/.test(w)));
  assert.ok((await svc.addSample(sample(8))).warnings.some((w) => /quiet/.test(w))); svc.close();
});
await t('an expired or unknown sample id is a clear 404, and forget() deletes the stored audio', async () => {
  let clock = 5_000_000; const { svc } = mkService({ now: () => clock }); const s = await svc.addSample(sample());
  const files = () => fs.readdirSync(svc.dir).filter((f) => f.startsWith('s_')); assert.equal(files().length, 1);
  svc.forget(s.sampleId); assert.equal(files().length, 0); await rejects(Promise.resolve().then(() => svc.challenge(s.sampleId)), 'no_sample', 404);
  const s2 = await svc.addSample(sample()); clock += LIMITS.sessionTtlMs + 1000; svc.sweep(); assert.equal(files().length, 0); assert.throws(() => svc.challenge(s2.sampleId), (e) => e.code === 'no_sample'); svc.close();
});

console.log('\nCloning (fake engine)');
const granted = async (svc, voice = GOOD) => { const s = await svc.addSample(sample(voice)); const c = svc.challenge(s.sampleId); await svc.consent(s.sampleId, c.challengeId, live(voice), 'matched'); return s.sampleId; };
const finish = async (svc, jobId) => { for (let i = 0; i < 100; i++) { const j = svc.job(jobId); if (j.state === 'done' || j.state === 'error') return j; await sleep(20); } assert.fail('job never finished'); };
await t('no consent → no clone (403 consent_required), even with a valid sample', async () => {
  const { svc } = mkService(); const s = await svc.addSample(sample()); assert.throws(() => svc.clone(s.sampleId, 'Hello world.'), (e) => e.code === 'consent_required' && e.status === 403); svc.close();
});
await t('consent granted + clean text → a job that ends with audio, a watermark re-check and a receipt', async () => {
  const { svc, engine } = mkService(); const id = await granted(svc);
  const r = svc.clone(id, '  Hello,   this is a friendly test of the studio.  '); assert.equal(r.decision, 'allow');
  const j = await finish(svc, r.jobId); assert.equal(j.state, 'done'); assert.equal(j.audioUrl, `/api/voice/audio/${r.jobId}`);
  assert.equal(j.receipt.decision, 'issued'); assert.equal(j.receipt.watermark.embedded, true); assert.equal(j.receipt.watermark.rechecked, true); assert.match(j.receipt.label, /SYNTHETIC/); assert.equal(j.receipt.text_chars, 'Hello, this is a friendly test of the studio.'.length);
  assert.ok(fs.statSync(svc.audioPath(r.jobId)).size > 100); svc.close(); engine.close();
});
await t('the audit log keeps hashes and scores, never the text or the audio', async () => {
  const { svc } = mkService(); const id = await granted(svc); const secret = 'My secret sentence about the harbour at dawn.';
  await finish(svc, svc.clone(id, secret).jobId);
  const entries = svc.audit(10); const blob = JSON.stringify(entries);
  assert.ok(entries.length >= 2 && entries[0].event === 'voice_clone' && entries.some((e) => e.event === 'consent_granted'));
  assert.ok(!blob.includes('harbour') && !blob.includes(secret) && /"text_sha256_16":"[0-9a-f]{16}"/.test(blob)); svc.close();
});
await t('text that trips the check is HELD (no audio, logged, "hold not ban") or BLOCKED, and does not use a clone slot', async () => {
  const { svc } = mkService(); const id = await granted(svc);
  const h = svc.clone(id, 'Please read out the OTP now.'); assert.equal(h.decision, 'held'); assert.ok(h.reasons.length && !h.jobId); assert.equal(h.receipt.event, 'clone_held');
  const b = svc.clone(id, 'We have your son. Send the ransom.'); assert.equal(b.decision, 'blocked'); assert.equal(b.receipt.event, 'clone_blocked');
  for (let i = 0; i < LIMITS.clonesPerConsent; i++) assert.equal(svc.clone(id, 'A harmless line number ' + i + '.').decision, 'allow'); svc.close();
});
await t(`more than ${LIMITS.clonesPerConsent} clones per consent → 429; fresh consent is needed`, async () => {
  const { svc } = mkService(); const id = await granted(svc);
  for (let i = 0; i < LIMITS.clonesPerConsent; i++) svc.clone(id, 'Line ' + i + '.'); assert.throws(() => svc.clone(id, 'One more.'), (e) => e.code === 'limit' && e.status === 429); svc.close();
});
await t('consent expires: after 15 minutes cloning needs the live check again', async () => {
  let clock = 9_000_000; const { svc } = mkService({ now: () => clock }); const id = await granted(svc);
  clock += LIMITS.consentTtlMs + 1000; assert.throws(() => svc.clone(id, 'Hello.'), (e) => e.code === 'consent_required'); svc.close();
});
await t('a consent for sample A cannot be used with sample B', async () => {
  const { svc } = mkService(); await granted(svc); const other = await svc.addSample(sample(GOOD + 3000));
  assert.throws(() => svc.clone(other.sampleId, 'Hello.'), (e) => e.code === 'consent_required'); svc.close();
});
await t('the engine crashing mid-clone gives a friendly job error, frees the slot, and the next clone works (engine restarts)', async () => {
  const { svc } = mkService(); const id = await granted(svc);
  const j = await finish(svc, svc.clone(id, 'CRASH please').jobId); assert.equal(j.state, 'error'); assert.match(j.error, /voice engine/i); assert.ok(!/exit|code 3|stack/i.test(j.error));
  const id2 = await granted(svc); const ok = await finish(svc, svc.clone(id2, 'Fine now.').jobId); assert.equal(ok.state, 'done'); svc.close();
});
await t('watermark detection: a generated clip is detected, an ordinary recording is not, and the phone-line flag is passed through', async () => {
  const { svc } = mkService(); const id = await granted(svc); const j = await finish(svc, svc.clone(id, 'Detect me.').jobId);
  const wav = fs.readFileSync(svc.audioPath(j.audioUrl.split('/').pop()));
  assert.equal((await svc.detect(wav)).detected, true); assert.equal((await svc.detect(makeWav({ seconds: 3, voice: 5 }))).detected, false); assert.equal((await svc.detect(wav, true)).phone, true); svc.close();
});
await t('jobs for an unknown id are a clear 404; receipts can be fetched by id', async () => {
  const { svc } = mkService(); assert.throws(() => svc.job('j_nope'), (e) => e.code === 'no_job' && e.status === 404); assert.throws(() => svc.receipt('r_nope'), (e) => e.code === 'no_receipt');
  const id = await granted(svc); const j = await finish(svc, svc.clone(id, 'Receipt please.').jobId); assert.equal(svc.receipt(j.receipt.receipt_id).event, 'voice_clone'); svc.close();
});

console.log('\nEngine controller');
await t('requests are served one at a time, in order, and progress events reach the caller', async () => {
  const e = mkEngine(); const order = []; const progress = [];
  const a = e.call('clone', { id: 'x', path: '', text: 'SLOW one', out: path.join(tmp(), 'a.wav') }, { onProgress: (p) => progress.push(p) }).then(() => order.push('a'));
  const b = e.call('ping').then(() => order.push('b')); await Promise.all([a, b]); assert.deepEqual(order, ['a', 'b']); assert.ok(progress.includes('Cloning the voice…')); e.close();
});
await t('a payload field called "id" can never hijack the request number (regression: replies were lost)', async () => {
  const e = mkEngine(); const r = await e.call('ping', { id: 'sample-xyz', rid: 999 }); assert.equal(r.device, 'fake'); e.close();
});
await t('a request that takes too long is cut off with a friendly 504 and the engine recovers', async () => {
  const e = mkEngine(); await e.call('ping');
  await rejects(e.call('clone', { id: 'x', path: '', text: 'SLOW', out: path.join(tmp(), 'b.wav') }, { timeoutMs: 100 }), 'engine_timeout', 504);
  assert.equal((await e.call('ping')).device, 'fake'); e.close();
});
await t('the worker never inherits secrets from the server (API keys, tokens) but is forced offline', async () => {
  const keep = { k: process.env.ANTHROPIC_API_KEY, t: process.env.MY_SECRET_TOKEN };
  process.env.ANTHROPIC_API_KEY = 'not-a-real-key-123'; process.env.MY_SECRET_TOKEN = 'tok-456';
  try { const e = mkEngine(); const r = await e.call('env'); assert.deepEqual(r.keys, []); assert.equal(r.offline, '1'); assert.ok(r.home); e.close(); }
  finally { for (const [n, v] of [['ANTHROPIC_API_KEY', keep.k], ['MY_SECRET_TOKEN', keep.t]]) { if (v === undefined) delete process.env[n]; else process.env[n] = v; } }
});
await t('not installed: status says so and calls fail with a clear 503 (no crash)', async () => {
  const e = new VoiceEngine({ home: tmp() }); assert.equal(e.status().installed, false); assert.equal(e.status().state, 'absent'); await rejects(e.call('ping'), 'not_installed', 503);
});
await t('an idle engine shuts itself down to give the memory back, then restarts on demand', async () => {
  const e = mkEngine({ idleMs: 150 }); await e.call('ping'); assert.equal(e.status().state, 'ready'); await sleep(500); assert.equal(e.status().state, 'idle'); assert.equal((await e.call('ping')).device, 'fake'); e.close();
});

console.log('\nHTTP: /api/voice/*');
const serve = (opts) => new Promise((res) => { const h = makeHandler({ live: false, model: 'm', client: null, Anthropic: null, state: { fallbacks: true }, ...opts }); const s = http.createServer((q, r) => h(q, r).catch(() => r.end())); s.listen(0, '127.0.0.1', () => res(s)); });
const call = (srv, { method = 'GET', url = '/', headers = {}, body } = {}) => new Promise((res, rej) => {
  const r = http.request({ host: '127.0.0.1', port: srv.address().port, method, path: url, headers: { Host: 'localhost:8765', ...headers } }, (x) => { const c = []; x.on('data', (d) => c.push(d)); x.on('end', () => res({ status: x.statusCode, headers: x.headers, buf: Buffer.concat(c), body: Buffer.concat(c).toString('utf8') })); });
  r.on('error', rej); if (body) r.write(body); r.end();
});
const WAV = { 'Content-Type': 'audio/wav' }, JSN = { 'Content-Type': 'application/json' };
const j = (r) => JSON.parse(r.body);
const { svc: hs, engine: he } = mkService(); const vsrv = await serve({ voice: hs });
await t('GET /api/voice/status: installed, limits and thresholds, no secrets', async () => {
  const r = await call(vsrv, { url: '/api/voice/status' }); const s = j(r); assert.equal(s.installed, true); assert.equal(s.limits.consent.pass, 0.85); assert.equal(s.limits.textChars, 300); assert.ok(!/key|token|home|\/Users/i.test(r.body));
});
await t('full flow over HTTP: sample → challenge → consent → clone → poll → audio (200 and 206 range) → receipt → audit', async () => {
  const s = j(await call(vsrv, { method: 'POST', url: '/api/voice/sample', headers: WAV, body: sample() }));
  const c = j(await call(vsrv, { method: 'POST', url: '/api/voice/challenge', headers: JSN, body: JSON.stringify({ sampleId: s.sampleId }) }));
  const k = j(await call(vsrv, { method: 'POST', url: `/api/voice/consent?sampleId=${s.sampleId}&challengeId=${c.challengeId}&speech=matched`, headers: WAV, body: live() })); assert.equal(k.result, 'granted');
  const cl = await call(vsrv, { method: 'POST', url: '/api/voice/clone', headers: JSN, body: JSON.stringify({ sampleId: s.sampleId, text: 'Hello from the studio.' }) }); assert.equal(cl.status, 202);
  let job; for (let i = 0; i < 100; i++) { job = j(await call(vsrv, { url: '/api/voice/job/' + j(cl).jobId })); if (job.state === 'done') break; await sleep(20); } assert.equal(job.state, 'done');
  const full = await call(vsrv, { url: job.audioUrl }); assert.equal(full.status, 200); assert.equal(full.headers['content-type'], 'audio/wav'); assert.equal(full.headers['accept-ranges'], 'bytes'); assert.equal(full.buf.toString('ascii', 0, 4), 'RIFF');
  const part = await call(vsrv, { url: job.audioUrl, headers: { Range: 'bytes=0-99' } }); assert.equal(part.status, 206); assert.equal(part.buf.length, 100); assert.match(part.headers['content-range'], /^bytes 0-99\/\d+$/);
  assert.equal((await call(vsrv, { url: job.audioUrl, headers: { Range: 'bytes=99999999-' } })).status, 416);
  assert.match((await call(vsrv, { url: job.audioUrl + '?download=1' })).headers['content-disposition'], /attachment/);
  assert.equal(j(await call(vsrv, { url: '/api/voice/receipt/' + job.receipt.receipt_id })).event, 'voice_clone');
  assert.ok(j(await call(vsrv, { url: '/api/voice/audit' })).entries.length >= 2);
});
await t('held and blocked text come back as 200 held / 422 blocked with reasons and a receipt', async () => {
  const s = j(await call(vsrv, { method: 'POST', url: '/api/voice/sample', headers: WAV, body: sample() }));
  const c = j(await call(vsrv, { method: 'POST', url: '/api/voice/challenge', headers: JSN, body: JSON.stringify({ sampleId: s.sampleId }) }));
  await call(vsrv, { method: 'POST', url: `/api/voice/consent?sampleId=${s.sampleId}&challengeId=${c.challengeId}&speech=matched`, headers: WAV, body: live() });
  const h = await call(vsrv, { method: 'POST', url: '/api/voice/clone', headers: JSN, body: JSON.stringify({ sampleId: s.sampleId, text: 'Share the OTP.' }) }); assert.equal(h.status, 200); assert.equal(j(h).decision, 'held');
  const b = await call(vsrv, { method: 'POST', url: '/api/voice/clone', headers: JSN, body: JSON.stringify({ sampleId: s.sampleId, text: 'I will kill you.' }) }); assert.equal(b.status, 422); assert.ok(j(b).reasons.length);
});
await t('clone without consent over HTTP → 403 consent_required', async () => {
  const s = j(await call(vsrv, { method: 'POST', url: '/api/voice/sample', headers: WAV, body: sample() }));
  const r = await call(vsrv, { method: 'POST', url: '/api/voice/clone', headers: JSN, body: JSON.stringify({ sampleId: s.sampleId, text: 'Hello.' }) }); assert.equal(r.status, 403); assert.equal(j(r).error, 'consent_required');
});
await t('guards: cross-site Origin 403, wrong Host 403, wrong content-type 415, bad JSON 400, oversize 413, stereo 400', async () => {
  assert.equal((await call(vsrv, { method: 'POST', url: '/api/voice/sample', headers: { ...WAV, Origin: 'https://evil.example' }, body: sample() })).status, 403);
  assert.equal((await call(vsrv, { url: '/api/voice/status', headers: { Host: 'evil.example' } })).status, 403);
  assert.equal((await call(vsrv, { method: 'POST', url: '/api/voice/sample', headers: { 'Content-Type': 'text/plain' }, body: 'x' })).status, 415);
  assert.equal((await call(vsrv, { method: 'POST', url: '/api/voice/challenge', headers: JSN, body: '{nope' })).status, 400);
  assert.equal((await call(vsrv, { method: 'POST', url: '/api/voice/sample', headers: WAV, body: Buffer.alloc(LIMITS.maxWavBytes + 10) })).status, 413);
  assert.equal((await call(vsrv, { method: 'POST', url: '/api/voice/sample', headers: WAV, body: makeWav({ channels: 2 }) })).status, 400);
});
await t('audio and job ids cannot be used to read other files (path traversal → 404)', async () => {
  for (const u of ['/api/voice/audio/..%2f..%2f..%2fetc%2fpasswd', '/api/voice/audio/%2e%2e%2fpackage.json', '/api/voice/job/..%2f..', '/api/voice/receipt/..%2f..']) assert.equal((await call(vsrv, { url: u })).status, 404, u);
});
await t('DELETE /api/voice/sample/:id forgets the sample (later use is a 404)', async () => {
  const s = j(await call(vsrv, { method: 'POST', url: '/api/voice/sample', headers: WAV, body: sample() }));
  assert.equal((await call(vsrv, { method: 'DELETE', url: '/api/voice/sample/' + s.sampleId })).status, 200);
  assert.equal((await call(vsrv, { method: 'POST', url: '/api/voice/challenge', headers: JSN, body: JSON.stringify({ sampleId: s.sampleId }) })).status, 404);
});
await t('rate limit: the 11th sample request in the window is a 429', async () => {
  const lim = await serve({ voice: hs }); let last; for (let i = 0; i < 11; i++) last = await call(lim, { method: 'POST', url: '/api/voice/sample', headers: { 'Content-Type': 'text/plain' }, body: 'x' });
  assert.equal(last.status, 429); lim.close();
});
vsrv.close(); hs.close(); he.close();
const nov = createVoiceService({ engine: new VoiceEngine({ home: tmp() }), dir: tmp(), auditPath: path.join(tmp(), 'a.jsonl') }); const nsrv = await serve({ voice: nov });
await t('engine not installed: status says so, uploads get a 503 with the setup command, nothing crashes', async () => {
  assert.equal(j(await call(nsrv, { url: '/api/voice/status' })).installed, false);
  const r = await call(nsrv, { method: 'POST', url: '/api/voice/sample', headers: WAV, body: sample() }); assert.equal(r.status, 503); assert.match(j(r).message, /voice\/setup\.sh/);
});
nsrv.close(); nov.close();
const nvs = await serve({});
await t('a server built without the Clone Studio answers 503 instead of 404/crash', async () => { assert.equal((await call(nvs, { url: '/api/voice/status' })).status, 503); });
nvs.close();

console.log(`\n${passed} passed, ${failed} failed\n`);
process.exit(failed ? 1 : 0);
