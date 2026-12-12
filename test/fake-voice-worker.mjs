// A stand-in for voice/worker.py that speaks the same protocol, so the server logic can be tested in milliseconds.
// "Voice id" = the first sample of a WAV. Same id → similarity 0.97; within 50 → 0.80; otherwise 0.30.
import fs from 'node:fs';
import readline from 'node:readline';
import { makeWav, firstSample } from './wav.mjs';

const emb = new Map(), send = (o) => process.stdout.write(JSON.stringify(o) + '\n');
send({ event: 'ready', device: 'fake', model: 'fake-engine' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const WM = 4242;
readline.createInterface({ input: process.stdin }).on('line', async (line) => {
  let q; try { q = JSON.parse(line); } catch { return; }
  const ok = (result) => send({ rid: q.rid, ok: true, result }), fail = (code, error) => send({ rid: q.rid, ok: false, code, error });
  try {
    if (q.op === 'shutdown') process.exit(0);
    if (q.op === 'ping') return ok({ device: 'fake', model: 'fake-engine' });
    if (q.op === 'env') return ok({ keys: Object.keys(process.env).filter((k) => /KEY|TOKEN|SECRET|ANTHROPIC/i.test(k)), offline: process.env.HF_HUB_OFFLINE, home: process.env.AWAAZ_VOICE_HOME });
    if (q.op === 'analyze') { const b = fs.readFileSync(q.path), v = firstSample(b); emb.set(q.id, v); return ok({ seconds: (b.length - 44) / 2 / 24000, active_seconds: v === 7 ? 1 : (b.length - 44) / 2 / 24000, rms_db: v === 8 ? -60 : -20, clipped_pct: 0 }); }
    if (q.op === 'compare') {
      if (!emb.has(q.id)) return fail('no_sample', 'That voice sample is no longer available. Upload it again.');
      const v = firstSample(fs.readFileSync(q.path)), d = Math.abs(v - emb.get(q.id));
      return ok({ seconds: 5, active_seconds: 5, rms_db: -20, clipped_pct: 0, similarity: d === 0 ? 0.97 : d <= 50 ? 0.8 : 0.3 });
    }
    if (q.op === 'clone') {
      if (q.text.includes('CRASH')) process.exit(3);
      if (q.text.includes('SLOW')) await sleep(400);
      send({ rid: q.rid, event: 'progress', text: 'Cloning the voice…' });
      fs.writeFileSync(q.out, makeWav({ seconds: 1, voice: WM }));
      return ok({ seconds: 1, sample_rate: 24000, device: 'fake', generation_seconds: 0.1, voice_similarity: 0.9, watermark: { score: 1, detected: true, phone: false } });
    }
    if (q.op === 'detect') { const hit = firstSample(fs.readFileSync(q.path)) === WM; return ok({ score: hit ? 1 : 0, detected: hit, phone: !!q.phone, sample_rate: 24000 }); }
    if (q.op === 'forget') { emb.delete(q.id); return ok({}); }
    return fail('bad_op', 'Unknown operation.');
  } catch (e) { fail('engine_error', 'The voice engine hit an error: ' + e.name); }
});
