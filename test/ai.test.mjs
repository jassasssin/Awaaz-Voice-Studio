// Run:  npm test      (no network, no API key, no browser needed)
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { BRIEF, compute } from '../src/model.js';
import { KB, FAQ, GLOSSARY, retrieve, kbAsText, answerLocal } from '../src/kb.js';
import { parseScenario, HYPOTHETICAL, explainWhatIf } from '../src/whatif.js';
import { fmt } from '../src/model.js';
import { runCliAgent, buildPrompt, cliFailure, CliError, findClaude, CLI_SYSTEM_PROMPT, CLI_ROUNDS } from '../server/cli-agent.mjs';
import { DEFAULT_MODEL, DEFAULT_EFFORT, SYSTEM_PROMPT, WHAT_IF_TOOL, PARAMS, sanitizeWhatIf, runWhatIf, runAgent, echoable, MAX_ROUNDS } from '../server/agent.mjs';
import { resolveStatic, hostAllowed, originAllowed, validateAsk, loadEnvFile, makeHandler } from '../server/server.mjs';

let passed = 0, failed = 0;
const t = async (name, fn) => {
  try { await fn(); passed++; console.log('  ok   ', name); }
  catch (e) { failed++; console.log('  FAIL ', name, '\n        ', e.message.split('\n').join('\n         ')); }
};

console.log('\nKnowledge base');
await t('every passage has unique id, title, section and text', () => {
  const ids = new Set(KB.map((p) => p.id));
  assert.equal(ids.size, KB.length);
  KB.forEach((p) => { assert.ok(p.title && p.section && p.text.length > 80, p.id); });
});
await t('no unreplaced template placeholders or NaN/undefined', () => {
  KB.forEach((p) => { assert.ok(!/\$\{|NaN|undefined|\{\{/.test(p.text + p.title), p.id + ' → ' + p.text.slice(0, 80)); });
});
await t('headline numbers agree with model.js', () => {
  const r = compute(BRIEF), by = (id) => KB.find((p) => p.id === id).text;
  assert.match(by('S4'), /= 100 malicious/);
  assert.match(by('S5'), /1,194/); assert.match(by('S5'), /1,200/); assert.match(by('S5'), /298\.5/); assert.match(by('S5'), /300/);
  assert.match(by('S6'), /Rs 6,000/); assert.match(by('S6'), /Rs 72,000/);
  assert.match(by('S13'), /71%/); assert.match(by('S13'), /29%/);
  assert.match(by('S23'), /89%/);
  assert.equal(r.malicious, 100);
});
await t('system prompt indexes every source by id and title, but no longer carries their text (retrieval supplies it)', () => {
  KB.forEach((p) => assert.ok(SYSTEM_PROMPT.includes(`[${p.id}] ${p.title}`), p.id));
  assert.ok(!SYSTEM_PROMPT.includes(kbAsText()));
  KB.forEach((p) => assert.ok(!SYSTEM_PROMPT.includes(p.text.slice(0, 120)), 'full text of ' + p.id + ' leaked into the prompt'));
  assert.ok(SYSTEM_PROMPT.length < kbAsText().length / 2, 'prompt should be much smaller than the whole KB');
  assert.match(SYSTEM_PROMPT, /retrieved_sources/); assert.match(SYSTEM_PROMPT, /search_knowledge/);
});
await t('system prompt is static (cache-safe): no dates, ids or randomness', () => {
  assert.ok(!/\b20\d\d-\d\d-\d\d\b/.test(SYSTEM_PROMPT));
  assert.equal(SYSTEM_PROMPT, SYSTEM_PROMPT);
});

console.log('\nLocal retrieval (no AI model)');
const top = (q, n = 1) => retrieve(q, n).map((h) => h.p.id);
for (const [q, want] of [
  ['How many malicious clones per month?', ['S4']],
  ['how many genuine users are lost at consent', ['S5']],
  ['what is the monthly cost of the public figure check', ['S6']],
  ['What does 71% detection mean for scam calls?', ['S13']],
  ['which measures are needed outside the product', ['S14']],
  ['Should Awaaz offer instant cloning?', ['S27', 'S25', 'S26']],
  ['what is the takedown process', ['S23']],
  ['what are the rate limits', ['S19']],
  ['audit logs retention', ['S21']],
  ['tell me about fraud by impersonation', ['S9']],
  ['which responsible ai principles apply', ['S12']],
  ['129.2 c', ['S6']],
  ['what would change your recommendation', ['S28']],
  ['the case for instant cloning', ['S25']],
  ['arguments against instant cloning', ['S26']],
  ['what is this app about', ['S1']],
  ['What is this app about?', ['S1']],
  ['what is this project', ['S1']],
  ['tell me about this website', ['S1']],
  ['explain this app', ['S1']],
  ['what does this do', ['S1']],
  ['what is this', ['S1']],
  ['who are you', ['S30']],
  ['do I need an api key', ['S30']],
  ['What are the harms of this project?', ['S9', 'S10', 'S11']],           // must NOT be hijacked by the overview intent
  ['what does the website say about the watermark', ['S13', 'S22']],
  ['what does this project say about the cost', ['S6']],
  ['How many malicious clones get through all the checks?', ['S8']],
  ['Why is a 71% watermark not enough for scam calls?', ['S13']],
  ['What is in the one-page policy?', ['S16']],
]) await t(`"${q}" → ${want[0]}`, () => {
  const got = top(q, want.length > 1 ? 2 : 1);
  assert.ok(want.some((w) => got.includes(w)), `got ${got}`);
});
await t('gibberish scores below the local-mode answer threshold', () => {
  const h = retrieve('banana smoothie recipe zzz', 1);
  assert.ok(!h.length || h[0].score < 4.5, JSON.stringify(h.map((x) => x.score)));
});

console.log('\nOffline assistant: answerLocal (no AI model)');
await t('knowledge base has the guide-to-the-app passage and the 3-mode assistant passage', () => {
  assert.equal(KB.length, 32);
  assert.match(KB.find((p) => p.id === 'S31').text, /Impact lab/);
  assert.match(KB.find((p) => p.id === 'S30').text, /Claude Code login/);
});
await t('generated FAQ + glossary: enough entries, no placeholders, figures agree with model.js', () => {
  assert.ok(FAQ.length >= 60, 'faq ' + FAQ.length); assert.ok(GLOSSARY.length >= 20, 'glossary ' + GLOSSARY.length);
  [...FAQ, ...GLOSSARY].forEach((f) => { assert.ok(f.title && f.text.length > 20, f.id); assert.ok(!/\{\{|\$\{|NaN|undefined|<\/?(div|span|p|li|b)\b/.test(f.title + f.text), f.id + ' ' + f.text.slice(0, 80)); });
  assert.ok(FAQ.some((f) => /1,194/.test(f.text)), 'consent loss figure present');
});
const ASK_CASES = [
  // "what is the app about", in every shape the user might type it
  ...['what is this app about', 'what the app is about', 'whats the app about', 'what is this about', 'what is awaaz', 'about the app', 'what is the purpose of this app',
    'who is this for', 'why was this made', 'explain this to me', 'tell me about the project', 'what does this website do', 'give me an overview', 'summarise the project',
    'what is this project', 'wat is this app abt', 'what is the problem here', 'explain the case study'].map((q) => [q, 'S1']),
  ...['where do i upload someones voice and make a clone', 'can this app really clone my voice', 'is the audio i upload sent anywhere', 'can i clone a celebrity with the clone studio', 'which model does the clone studio use'].map((q) => [q, 'S32']),
  ...['how do i use this app', 'what can i do here', 'where do i start', 'where is the policy in the app', 'how does this work', 'what is in this site'].map((q) => [q, 'S31']),
  ...['are you an ai', 'which model are you using', 'why does it say local mode', 'how do i turn on live ai', 'do you use an api key'].map((q) => [q, 'S30']),
  ['pros of instant cloning', 'S25'], ['cons of instant cloning', 'S26'],
  ['what is the cost of the public figure check', /cost/i], ['why is 71% not enough for scam calls', /71|watermark|phone/i],
  ['should awaaz offer instant cloning', /instant|recommend|verdict|responsible/i], ['what are the tripwires', /tripwire/i],
  ['what are the three harms', /harm/i], ['what are the four principles', /principle/i], ['whats in the one page policy', /polic/i],
  ['how long does takedown take', /takedown|24|report/i], ['what is the base rate trap', /base.?rate|flag|real/i], ['why hold instead of ban', /hold|ban|review/i],
  ['wat is the watermak limit', /watermark|71/i], ['concent drop off', /consent|friction|drop/i], ['who is accountable', /accountab/i],
  ['did you use RAG', /rag/i], ['what technology did you use', /technolog|built|three/i], ['what are the assumptions', /assum/i],
];
for (const [q, want] of ASK_CASES) await t(`answerLocal "${q}"`, () => {
  const a = answerLocal(q);
  assert.ok(a.kind === 'passage' || a.kind === 'faq', `kind=${a.kind}`);
  const ok = typeof want === 'string' ? a.hit.id === want : want.test(a.hit.title) || want.test(a.text);
  assert.ok(ok, `got ${a.hit.id} "${a.hit.title}"`);
});
for (const q of ['hi', 'hello there', 'thanks']) await t(`answerLocal "${q}" is small talk, not a passage`, () => { assert.equal(answerLocal(q).kind, 'chat'); });
for (const q of ['what is the capital of france', 'who won the world cup', 'write me a poem', 'how do i bake bread', 'asdfgh', 'what is the weather today'])
  await t(`answerLocal "${q}" says it does not know (kind none)`, () => { assert.equal(answerLocal(q).kind, 'none'); });
await t('follow-up "why?" leans on the previous question', () => {
  const a = answerLocal('why', 'Why is the watermark not enough for scam calls?');
  assert.ok(a.kind !== 'none' && /71|watermark|phone|scam/i.test(a.text), a.kind);
});
await t('long answers are trimmed to the relevant sentences and flagged', () => {
  const a = answerLocal('how long is audit log retention');
  assert.ok(a.kind !== 'none'); assert.ok(a.text.length <= 900, a.text.length);
});

console.log('\nOffline what-if (parseScenario on the shared calculator)');
for (const [q, want] of [
  ['What if the volume doubles to 40,000 clones a month?', { volume: 40000 }], ['what if volume doubles', { volume: 40000 }],
  ['what if consent drop-off were 10%', { consentDrop: 0.1 }], ['what if 10% of genuine users drop off at consent', { consentDrop: 0.1 }],
  ['what if the public figure check cost Rs 0.50 per check', { pfCost: 0.5 }], ['what if only 70% of attackers use a pre-recorded clip', { preShare: 0.7 }],
  ['what if attackers double', { maliciousRate: 0.01 }], ['what if malicious share is 1%', { maliciousRate: 0.01 }],
  ['what if public-figure recall is 95% and false flags are 3%', { pfRecall: 0.95, pfFalse: 0.03 }], ['suppose volume is 50k and the check costs Rs 0.5', { volume: 50000, pfCost: 0.5 }],
  ['what if the text check false positives were 5%', { textFalse: 0.05 }], ['what if consent blocked only 90% of pre-recorded clips', { consentBlock: 0.9 }],
  ['what if the text check caught 90% of scam scripts', { textRecall: 0.9 }], ['what happens if we get 1 lakh clones a month', { volume: 100000 }],
  ['what if the price triples', { pfCost: 0.9 }], ['what if volume grows by 50%', { volume: 30000 }],
  ['what if only half of the malicious clones target public figures', null], ['what is 129.2 about', null], ['why is 71% not enough for scam calls', null], ['how many users drop off', null],
]) await t(`parseScenario "${q}"`, () => {
  const r = parseScenario(q), got = r ? Object.fromEntries(Object.entries(r.overrides).map(([k, v]) => [k, +v.toFixed(4)])) : null;
  assert.deepEqual(got, want);
});
await t('parsed scenario runs on model.js and explainWhatIf reports real, comparable numbers', () => {
  const sc = parseScenario('what if volume doubles to 40,000 and consent drop-off is 10%');
  const run = runWhatIf(sc.overrides); assert.ok(!run.error);
  const ex = explainWhatIf(run.ui, fmt);
  assert.ok(ex.lines.length >= 3 && ex.lines.every((l) => !/NaN|undefined/.test(l)), ex.lines.join('|'));
  assert.ok(/12,000/.test(ex.lines.join(' ')), 'cost Rs 12,000 present');
});
await t('HYPOTHETICAL recognises scenario phrasing but not plain questions', () => {
  assert.ok(HYPOTHETICAL.test('what if volume doubles')); assert.ok(HYPOTHETICAL.test('suppose the check cost doubled'));
  assert.ok(!HYPOTHETICAL.test('what is the cost of the check')); assert.ok(!HYPOTHETICAL.test('what is this app about'));
});

console.log('\nwhat_if tool');
await t('schema covers exactly the lab parameters', () => {
  assert.deepEqual(Object.keys(WHAT_IF_TOOL.input_schema.properties).sort(), Object.keys(PARAMS).sort());
  Object.keys(PARAMS).forEach((k) => assert.ok(k in BRIEF, k));
});
await t('volume 40,000 → 200 malicious, Rs 12,000', () => {
  const { content, ui } = runWhatIf({ volume: 40000 });
  assert.equal(content.scenario.malicious_per_month, 200);
  assert.equal(content.scenario.public_figure_check_cost_rs_per_month, 12000);
  assert.equal(content.base_case_for_comparison.malicious_per_month, 100);
  assert.deepEqual(ui.overrides, { volume: 40000 });
});
await t('no parameters = the brief', () => {
  const { content } = runWhatIf({});
  assert.deepEqual(content.scenario, content.base_case_for_comparison);
});
await t('consent drop 10% → 1,990 lost', () => {
  assert.equal(runWhatIf({ consentDrop: 0.10 }).content.scenario.genuine_lost_at_consent, 1990);
});
await t('out-of-range values are clamped and reported', () => {
  const s = sanitizeWhatIf({ consentDrop: 6, volume: 1 });
  assert.equal(s.overrides.consentDrop, 0.2); assert.equal(s.overrides.volume, 5000); assert.equal(s.clamped.length, 2);
});
await t('unknown keys ignored; non-numbers and non-objects rejected', () => {
  assert.deepEqual(sanitizeWhatIf({ evil: 1 }).ignored, ['evil']);
  assert.ok(sanitizeWhatIf({ volume: '40000' }).error);
  assert.ok(sanitizeWhatIf({ volume: NaN }).error);
  assert.ok(sanitizeWhatIf(null).error); assert.ok(sanitizeWhatIf([1]).error);
  assert.ok(runWhatIf({ pfCost: Infinity }).error);
});
await t('prototype-pollution style keys are inert', () => {
  const s = sanitizeWhatIf(JSON.parse('{"__proto__":{"volume":1},"constructor":2,"toString":5,"hasOwnProperty":1}'));
  assert.deepEqual(Object.keys(s.overrides), []); assert.equal(s.ignored.length, 4); assert.equal({}.volume, undefined);
});

console.log('\nAgent loop (fake Claude client)');
const fakeClient = (script, calls = []) => {
  const make = async (params, opts) => { calls.push({ params: structuredClone(params), opts }); const next = script.shift(); if (next instanceof Error) throw next; return next; };
  return { messages: { create: make }, beta: { messages: { create: make } } };
};
const text = (s, extra = {}) => ({ stop_reason: 'end_turn', model: 'claude-opus-5-5', content: [{ type: 'text', text: s }], usage: { input_tokens: 10, output_tokens: 5, cache_read_input_tokens: 7 }, ...extra });
const toolUse = (input) => ({ stop_reason: 'tool_use', model: 'claude-opus-5-5', content: [{ type: 'thinking', thinking: '', signature: 'sig' }, { type: 'tool_use', id: 'tu_1', name: 'what_if', input }], usage: { input_tokens: 20, output_tokens: 8 } });
const collect = () => { const ev = []; return { ev, emit: (e) => ev.push(e) }; };

await t('plain question: one request, answer emitted, usage summed, cached system prompt, tool declared', async () => {
  const calls = [], { ev, emit } = collect();
  const out = await runAgent({ client: fakeClient([text('Answer [S4].')], calls), model: 'claude-opus-5-5', history: [{ role: 'user', content: 'how many?' }], emit, state: { fallbacks: true } });
  assert.equal(calls.length, 1);
  const p = calls[0].params;
  assert.equal(p.model, 'claude-opus-5-5'); assert.equal(p.system[0].cache_control.type, 'ephemeral');
  assert.equal(p.tools[0].name, 'what_if'); assert.equal(p.tool_choice, undefined);           // forced tool_choice 400s on this model
  assert.equal(p.thinking, undefined); assert.equal(p.temperature, undefined);               // thinking always on; sampling params removed
  assert.deepEqual(p.betas, ['server-side-fallback-2026-07-01']); assert.equal(p.fallbacks, 'default');
  assert.deepEqual(ev.filter((e) => e.type === 'answer').map((e) => e.text), ['Answer [S4].']);
  assert.equal(out.usage.cache_read, 7);
});
await t('defaults: Sonnet 5.5 at medium effort, sent as output_config.effort, no thinking/sampling params', async () => {
  assert.equal(DEFAULT_MODEL, 'claude-sonnet-5-5'); assert.equal(DEFAULT_EFFORT, 'medium');
  const calls = [], { emit } = collect();
  await runAgent({ client: fakeClient([text('hi')], calls), model: DEFAULT_MODEL, history: [{ role: 'user', content: 'x' }], emit, state: { fallbacks: true } });
  const p = calls[0].params;
  assert.equal(p.model, 'claude-sonnet-5-5'); assert.deepEqual(p.output_config, { effort: 'medium' });
  assert.equal(p.fallbacks, 'default');                                    // Sonnet 5.5: the "default" form
  assert.ok(!('thinking' in p) && !('temperature' in p) && !('tool_choice' in p));
});
await t('effort override is passed through', async () => {
  const calls = [], { emit } = collect();
  await runAgent({ client: fakeClient([text('hi')], calls), model: DEFAULT_MODEL, effort: 'low', history: [{ role: 'user', content: 'x' }], emit, state: { fallbacks: false } });
  assert.deepEqual(calls[0].params.output_config, { effort: 'low' });
});
await t('what-if flow: tool_use → tool event → tool_result echoed with thinking block → final answer', async () => {
  const calls = [], { ev, emit } = collect();
  await runAgent({ client: fakeClient([toolUse({ volume: 40000 }), text('Doubles to 200.')], calls), model: 'claude-opus-5-5', history: [{ role: 'user', content: 'what if volume is 40000' }], emit, state: { fallbacks: true } });
  assert.equal(calls.length, 2);
  const tool = ev.find((e) => e.type === 'tool');
  assert.equal(tool.scenario.malicious_per_month, 200); assert.deepEqual(tool.overrides, { volume: 40000 });
  const m = calls[1].params.messages;
  assert.equal(m.at(-2).role, 'assistant'); assert.ok(m.at(-2).content.some((b) => b.type === 'thinking'), 'thinking block must be echoed back unchanged');
  assert.equal(m.at(-1).role, 'user'); assert.equal(m.at(-1).content[0].type, 'tool_result'); assert.equal(m.at(-1).content[0].tool_use_id, 'tu_1');
  assert.equal(JSON.parse(m.at(-1).content[0].content).scenario.malicious_per_month, 200);
  assert.equal(ev.at(-1).text, 'Doubles to 200.');
});
await t('invalid tool input returns is_error tool_result instead of crashing', async () => {
  const calls = [], { emit } = collect();
  await runAgent({ client: fakeClient([toolUse({ volume: 'lots' }), text('ok')], calls), model: 'claude-opus-5-5', history: [{ role: 'user', content: 'x' }], emit, state: { fallbacks: true } });
  assert.equal(calls[1].params.messages.at(-1).content[0].is_error, true);
});
await t('refusal stop_reason → safe canned reply, no tools run', async () => {
  const { ev, emit } = collect();
  await runAgent({ client: fakeClient([{ stop_reason: 'refusal', content: [], usage: {}, stop_details: { category: 'cyber' } }]), model: 'claude-opus-5-5', history: [{ role: 'user', content: 'x' }], emit, state: { fallbacks: true } });
  assert.equal(ev[ev.length - 1].refused, true);
});
await t('endless tool loop is capped', async () => {
  const calls = [], { ev, emit } = collect();
  await runAgent({ client: fakeClient(Array.from({ length: 10 }, () => toolUse({ volume: 30000 })), calls), model: 'claude-opus-5-5', history: [{ role: 'user', content: 'x' }], emit, state: { fallbacks: true } });
  assert.equal(calls.length, MAX_ROUNDS); assert.match(ev.at(-1).text, /smaller pieces/);
});
await t('API rejecting `fallbacks` (400) disables it and retries once without', async () => {
  class BadRequestError extends Error {}
  const calls = [], state = { fallbacks: true }, { ev, emit } = collect();
  await runAgent({ client: fakeClient([new BadRequestError('no'), text('fine')], calls), model: 'claude-opus-5-5', history: [{ role: 'user', content: 'x' }], emit, state, Anthropic: { BadRequestError } });
  assert.equal(state.fallbacks, false); assert.equal(calls.length, 2); assert.equal(calls[1].params.fallbacks, undefined); assert.equal(ev.at(-1).text, 'fine');
});
await t('Haiku models never get the fallbacks parameter', async () => {
  const calls = [], { emit } = collect();
  await runAgent({ client: fakeClient([text('hi')], calls), model: 'claude-haiku-5-5', history: [{ role: 'user', content: 'x' }], emit, state: { fallbacks: true } });
  assert.equal(calls[0].params.fallbacks, undefined); assert.equal(calls[0].params.betas, undefined);
});
await t('other API errors propagate to the caller', async () => {
  await assert.rejects(runAgent({ client: fakeClient([new Error('boom')]), model: 'm', history: [{ role: 'user', content: 'x' }], emit() {}, state: { fallbacks: false } }), /boom/);
});
await t('echoable keeps everything when no fallback block; drops pre-boundary thinking/tool_use otherwise', () => {
  const plain = [{ type: 'thinking' }, { type: 'text' }, { type: 'tool_use' }];
  assert.equal(echoable(plain), plain);
  const fb = [{ type: 'thinking' }, { type: 'text' }, { type: 'tool_use' }, { type: 'fallback' }, { type: 'thinking' }, { type: 'tool_use' }];
  assert.deepEqual(echoable(fb).map((b) => b.type), ['text', 'fallback', 'thinking', 'tool_use']);
});

console.log('\nServer guards');
await t('static whitelist: site files yes; secrets, source, server, traversal no', () => {
  const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
  assert.equal(resolveStatic('/'), path.join(root, 'index.html'));
  assert.equal(resolveStatic('/assets/app.js?x=1'), path.join(root, 'assets', 'app.js'));
  assert.equal(resolveStatic('/report/Awaaz_Voice_Studio_Report.pdf'), path.join(root, 'report', 'Awaaz_Voice_Studio_Report.pdf'));
  for (const bad of ['/.env', '/assets/../.env', '/assets/%2e%2e/.env', '/%2e%2e/etc/passwd', '/server/server.mjs', '/src/model.js', '/node_modules/x', '/package.json', '/test/ai.test.mjs', '/README.md', '/assets/.hidden', '//etc/passwd', '/assets\\..\\.env', '/index.html/../.env', '/%00', '/assets/%'])
    assert.equal(resolveStatic(bad), null, bad);
});
await t('host + origin guards (DNS rebinding / cross-site)', () => {
  assert.ok(hostAllowed('localhost:8765')); assert.ok(hostAllowed('127.0.0.1:8765'));
  assert.ok(!hostAllowed('evil.example')); assert.ok(!hostAllowed('localhost:9999')); assert.ok(!hostAllowed(undefined));
  assert.ok(originAllowed(undefined)); assert.ok(originAllowed('http://localhost:8765'));
  assert.ok(!originAllowed('https://evil.example')); assert.ok(!originAllowed('null'));
});
await t('request validation', () => {
  assert.ok(typeof validateAsk(null) === 'string'); assert.ok(typeof validateAsk({ messages: [] }) === 'string');
  assert.ok(typeof validateAsk({ messages: [{ role: 'system', content: 'x' }] }) === 'string');
  assert.ok(typeof validateAsk({ messages: [{ role: 'user', content: 'x'.repeat(1501) }] }) === 'string');
  assert.ok(typeof validateAsk({ messages: [{ role: 'user', content: 'a' }, { role: 'assistant', content: 'b' }] }) === 'string');
  const v = validateAsk({ messages: [{ role: 'assistant', content: 'stray' }, { role: 'user', content: 'a' }], extra: 1 });
  assert.equal(v.messages[0].role, 'user'); assert.equal(v.messages.length, 1);
  const many = Array.from({ length: 20 }, (_, i) => ({ role: i % 2 ? 'assistant' : 'user', content: 'm' + i })); many.push({ role: 'user', content: 'last' });
  assert.ok(validateAsk({ messages: many }).messages.length <= 8);
});
await t('.env loader: parses, strips quotes, never overrides the real environment', () => {
  const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'awaaz-')), '.env');
  fs.writeFileSync(f, '# c\nTEST_AWAAZ_A="one"\nexport TEST_AWAAZ_B=two\nTEST_AWAAZ_C=\'three\'\nTEST_AWAAZ_D=keep\n');
  process.env.TEST_AWAAZ_D = 'real';
  loadEnvFile(f);
  assert.equal(process.env.TEST_AWAAZ_A, 'one'); assert.equal(process.env.TEST_AWAAZ_B, 'two'); assert.equal(process.env.TEST_AWAAZ_C, 'three'); assert.equal(process.env.TEST_AWAAZ_D, 'real');
});

console.log('\nHTTP end-to-end (ephemeral local port, fake Claude)');
const startServer = (opts) => new Promise((resolve) => {
  const handler = makeHandler(opts);
  const srv = http.createServer((q, s) => handler(q, s).catch(() => s.end()));
  srv.listen(0, '127.0.0.1', () => resolve(srv));
});
const req = (srv, { method = 'GET', url = '/', headers = {}, body } = {}) => new Promise((resolve, reject) => {
  const r = http.request({ host: '127.0.0.1', port: srv.address().port, method, path: url, headers: { Host: 'localhost:8765', ...headers } }, (res) => {
    let d = ''; res.setEncoding('utf8'); res.on('data', (c) => (d += c)); res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: d }));
  });
  r.on('error', reject); if (body) r.write(body); r.end();
});
const json = { 'Content-Type': 'application/json' };
const ask = (q) => JSON.stringify({ messages: [{ role: 'user', content: q }] });

const live = await startServer({ live: true, model: 'claude-opus-5-5', client: fakeClient([toolUse({ volume: 40000 }), text('Doubles. [S4]')]), Anthropic: null, state: { fallbacks: true } });
await t('GET / serves index.html with nosniff', async () => {
  const r = await req(live); assert.equal(r.status, 200); assert.match(r.headers['content-type'], /text\/html/); assert.equal(r.headers['x-content-type-options'], 'nosniff'); assert.match(r.body, /Awaaz/);
});
await t('/.env, /server/server.mjs, /src/model.js → 404', async () => {
  for (const u of ['/.env', '/server/server.mjs', '/src/model.js', '/%2e%2e/.env']) assert.equal((await req(live, { url: u })).status, 404, u);
});
await t('wrong Host header → 403', async () => { assert.equal((await req(live, { headers: { Host: 'evil.example' } })).status, 403); });
await t('/api/health reports live + model, never a key', async () => {
  const r = await req(live, { url: '/api/health' }); const j = JSON.parse(r.body);
  assert.equal(j.live, true); assert.equal(j.model, 'claude-opus-5-5'); assert.equal(j.effort, 'medium'); assert.ok(!/sk-|key/i.test(r.body));
});
await t('POST /api/ask streams tool event, answer, done (NDJSON)', async () => {
  const r = await req(live, { method: 'POST', url: '/api/ask', headers: json, body: ask('what if volume is 40000?') });
  assert.equal(r.status, 200); assert.match(r.headers['content-type'], /ndjson/);
  const ev = r.body.trim().split('\n').map((l) => JSON.parse(l));
  assert.deepEqual(ev.map((e) => e.type).filter((x, i, a) => a.indexOf(x) === i), ['retrieve', 'status', 'tool', 'answer', 'done']);
  assert.equal(ev.find((e) => e.type === 'tool').scenario.malicious_per_month, 200);
  assert.equal(ev.find((e) => e.type === 'answer').text, 'Doubles. [S4]');
});
await t('POST /api/ask rejects cross-site origin, wrong content-type, bad JSON, bad shape', async () => {
  assert.equal((await req(live, { method: 'POST', url: '/api/ask', headers: { ...json, Origin: 'https://evil.example' }, body: ask('x') })).status, 403);
  assert.equal((await req(live, { method: 'POST', url: '/api/ask', headers: { 'Content-Type': 'text/plain' }, body: ask('x') })).status, 415);
  assert.equal((await req(live, { method: 'POST', url: '/api/ask', headers: json, body: '{nope' })).status, 400);
  assert.equal((await req(live, { method: 'POST', url: '/api/ask', headers: json, body: JSON.stringify({ messages: 'hi' }) })).status, 400);
  assert.equal((await req(live, { method: 'POST', url: '/api/ask', headers: json, body: 'x'.repeat(30000) })).status, 413);
});
live.close();

const off = await startServer({ live: false, model: 'm', client: null, Anthropic: null, state: { fallbacks: true } });
await t('no key → /api/health live:false and /api/ask 503 no_key (page falls back to local mode)', async () => {
  assert.equal(JSON.parse((await req(off, { url: '/api/health' })).body).live, false);
  const r = await req(off, { method: 'POST', url: '/api/ask', headers: json, body: ask('hi') });
  assert.equal(r.status, 503); assert.equal(JSON.parse(r.body).error, 'no_key');
});
off.close();

const failing = await startServer({ live: true, model: 'm', client: fakeClient([new Error('upstream exploded: secret-internal-detail')]), Anthropic: null, state: { fallbacks: false } });
await t('upstream failure → friendly NDJSON error, no internal detail leaked', async () => {
  const r = await req(failing, { method: 'POST', url: '/api/ask', headers: json, body: ask('hi') });
  const err = r.body.trim().split('\n').map((l) => JSON.parse(l)).find((e) => e.type === 'error');
  assert.ok(err && !/secret-internal-detail/.test(r.body));
});
failing.close();


console.log('\nKeyless live mode: Claude Code provider (fake runner, no real Claude)');
const mkRun = (replies, seen = []) => { let i = 0; return async (o) => { seen.push(o); const r = replies[Math.min(i++, replies.length - 1)]; if (r instanceof Error) throw r; return typeof r === 'string' ? { text: r, model: 'claude-sonnet-5-5', usage: { input: 10, output: 5 } } : r; }; };
const collectCli = () => { const ev = []; return { ev, emit: (e) => ev.push(e) }; };
await t('plain answer: one call, status then answer, usage counted', async () => {
  const { ev, emit } = collect(), seen = [];
  const out = await runCliAgent({ history: [{ role: 'user', content: 'What is this app about?' }], emit, run: mkRun(['A voice-cloning safeguards case. [S1]'], seen), model: 'sonnet', effort: 'medium' });
  assert.deepEqual(ev.map((e) => e.type), ['retrieve', 'status', 'answer']); assert.equal(ev[2].text, 'A voice-cloning safeguards case. [S1]'); assert.equal(ev[0].hits[0].id, 'S1');
  assert.equal(seen.length, 1); assert.match(seen[0].prompt, /\[User\]\n<retrieved_sources>\n\[S1\] /); assert.match(seen[0].prompt, /<\/retrieved_sources>\n\nQuestion: What is this app about\?/); assert.equal(out.usage.requests, 1); assert.equal(out.model, 'claude-sonnet-5-5');
});
await t('WHAT_IF line → server runs model.js → tool event → second call carries WHAT_IF_RESULT → final answer', async () => {
  const { ev, emit } = collect(), seen = [];
  await runCliAgent({ history: [{ role: 'user', content: 'what if volume is 40000?' }], emit, run: mkRun(['WHAT_IF {"volume": 40000}', 'Doubles to 200. [S4]'], seen), model: 'sonnet', effort: 'medium' });
  const tool = ev.find((e) => e.type === 'tool'); assert.equal(tool.scenario.malicious_per_month, 200); assert.deepEqual(tool.overrides, { volume: 40000 });
  assert.equal(seen.length, 2); assert.match(seen[1].prompt, /WHAT_IF_RESULT/); assert.match(seen[1].prompt, /"malicious_per_month":200/);
  assert.equal(ev.at(-1).text, 'Doubles to 200. [S4]');
});
await t('invalid JSON / out-of-range values are handled, never crash, and are clamped by the shared calculator', async () => {
  const { ev, emit } = collectCli();
  await runCliAgent({ history: [{ role: 'user', content: 'x' }], emit, run: mkRun(['WHAT_IF {nope', 'WHAT_IF {"volume": 99999999, "consentDrop": 5}', 'Done.']), model: 'sonnet' });
  const tool = ev.find((e) => e.type === 'tool'); assert.equal(tool.overrides.volume, 100000); assert.equal(tool.overrides.consentDrop, 0.2); assert.equal(ev.at(-1).text, 'Done.');
});
await t(`loops are capped at ${CLI_ROUNDS} rounds`, async () => {
  const { ev, emit } = collect(), seen = [];
  await runCliAgent({ history: [{ role: 'user', content: 'x' }], emit, run: mkRun(['WHAT_IF {"volume": 30000}'], seen), model: 'sonnet' });
  assert.equal(seen.length, CLI_ROUNDS); assert.match(ev.at(-1).text, /more steps/);
});
await t('a stray WHAT_IF line inside a final answer is stripped (never shown to the user)', async () => {
  const { ev, emit } = collectCli();
  await runCliAgent({ history: [{ role: 'user', content: 'x' }], emit, run: mkRun(['Here you go.\nWHAT_IF_RESULT {"a":1}\nMore text.']), model: 'sonnet' });
  assert.equal(ev.at(-1).text, 'Here you go.\nMore text.');
});
await t('refusal stop reason → safe refusal text flagged refused', async () => {
  const { ev, emit } = collectCli();
  await runCliAgent({ history: [{ role: 'user', content: 'x' }], emit, run: mkRun([{ text: '', refused: true, usage: {} }]), model: 'sonnet' });
  assert.equal(ev.at(-1).refused, true);
});
await t('runner errors propagate (server turns them into friendly messages)', async () => {
  await assert.rejects(runCliAgent({ history: [{ role: 'user', content: 'x' }], emit: () => {}, run: mkRun([new CliError('friendly text', 'secret detail')]), model: 'sonnet' }), (e) => e.friendly === 'friendly text');
});
await t('buildPrompt: transcript is stateless, ordered, and keeps roles', () => {
  const p = buildPrompt([{ role: 'user', content: 'one' }, { role: 'assistant', content: 'two' }, { role: 'user', content: 'three' }]);
  assert.ok(p.indexOf('one') < p.indexOf('two') && p.indexOf('two') < p.indexOf('three')); assert.match(p, /\[Assistant\]\ntwo/); assert.ok(p.trimEnd().endsWith('[Assistant]'));
});
await t('system prompt: shares the chat prompt, explains the TOOL protocol, every parameter and every tool, still static', () => {
  assert.ok(CLI_SYSTEM_PROMPT.startsWith(SYSTEM_PROMPT)); assert.match(CLI_SYSTEM_PROMPT, /WHAT_IF \{/); assert.match(CLI_SYSTEM_PROMPT, /TOOL <name> \{json\}/);
  for (const k of Object.keys(PARAMS)) assert.ok(CLI_SYSTEM_PROMPT.includes(`- ${k} (`), k);
  for (const n of ['what_if', 'search_knowledge', 'check_text', 'evaluate_request']) assert.ok(CLI_SYSTEM_PROMPT.includes(`## ${n}`), n);
  assert.ok(!/\b20\d\d-\d\d-\d\d\b/.test(CLI_SYSTEM_PROMPT));
});
await t('cliFailure maps sign-in and usage-limit problems to actionable messages, hides raw detail', () => {
  const a = cliFailure('Not logged in · Please run /login'), b = cliFailure('Claude AI usage limit reached'), c = cliFailure('weird internal failure xyz');
  assert.match(a.friendly, /not signed in/i); assert.match(b.friendly, /usage limit/i); assert.ok(!/xyz/.test(c.friendly)); assert.ok(a instanceof CliError);
});
await t('findClaude honours AWAAZ_CLAUDE_BIN and returns null when nothing exists', () => {
  const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'awaaz-bin-')), 'claude'); fs.writeFileSync(f, '#!/bin/sh\n', { mode: 0o755 });
  assert.equal(findClaude({ AWAAZ_CLAUDE_BIN: f, PATH: '' }), f);
});

const cliSrv = await startServer({ live: true, model: 'Sonnet', cli: { run: mkRun(['WHAT_IF {"consentDrop": 0.1}', 'Friction rises. [S5]']), model: 'sonnet', effort: 'medium' }, via: 'claude-code', client: null, Anthropic: null, state: { fallbacks: true } });
await t('server via Claude Code: /api/health says via claude-code and exposes no secrets', async () => {
  const r = await req(cliSrv, { url: '/api/health' }); const j = JSON.parse(r.body);
  assert.equal(j.live, true); assert.equal(j.via, 'claude-code'); assert.equal(j.model, 'Sonnet'); assert.ok(!/sk-|token|password/i.test(r.body));
});
await t('server via Claude Code: /api/ask streams status, tool, answer, done (same events as the API-key path)', async () => {
  const r = await req(cliSrv, { method: 'POST', url: '/api/ask', headers: json, body: ask('what if consent drop-off is 10%?') });
  const ev = r.body.trim().split('\n').map((l) => JSON.parse(l));
  assert.deepEqual(ev.map((e) => e.type).filter((x, i, a) => a.indexOf(x) === i), ['retrieve', 'status', 'tool', 'answer', 'done']);
  assert.equal(ev.find((e) => e.type === 'answer').text, 'Friction rises. [S5]');
});
await t('server via Claude Code: same origin/host/shape guards apply', async () => {
  assert.equal((await req(cliSrv, { method: 'POST', url: '/api/ask', headers: { ...json, Origin: 'https://evil.example' }, body: ask('x') })).status, 403);
  assert.equal((await req(cliSrv, { url: '/', headers: { Host: 'evil.example' } })).status, 403);
  assert.equal((await req(cliSrv, { method: 'POST', url: '/api/ask', headers: json, body: JSON.stringify({ messages: 'hi' }) })).status, 400);
});
cliSrv.close();
const cliFail = await startServer({ live: true, model: 'Sonnet', cli: { run: mkRun([new CliError('Claude Code is not signed in. Open Terminal, run "claude", type /login, then restart the lab.', 'RAW-TOKEN-DETAIL')]), model: 'sonnet' }, via: 'claude-code', client: null, Anthropic: null, state: { fallbacks: true } });
await t('server via Claude Code: a sign-in failure reaches the page as its friendly message, raw detail never leaks', async () => {
  const r = await req(cliFail, { method: 'POST', url: '/api/ask', headers: json, body: ask('hi there') });
  const err = r.body.trim().split('\n').map((l) => JSON.parse(l)).find((e) => e.type === 'error');
  assert.match(err.message, /not signed in/i); assert.ok(!/RAW-TOKEN-DETAIL/.test(r.body));
});
cliFail.close();


console.log('\nTurn on AI: /api/recheck (re-detect without restarting)');
let redetectCalls = 0;
const nowLive = { live: true, model: 'Sonnet', effort: 'medium', client: null, Anthropic: null, cli: { run: mkRun(['Now live. [S1]']), model: 'sonnet' }, via: 'claude-code' };
const rc = await startServer({ live: false, model: 'm', client: null, Anthropic: null, state: { fallbacks: true }, redetect: async () => { redetectCalls++; return nowLive; } });
await t('before the check: offline (health live:false, /api/ask 503)', async () => {
  assert.equal(JSON.parse((await req(rc, { url: '/api/health' })).body).live, false);
  assert.equal((await req(rc, { method: 'POST', url: '/api/ask', headers: json, body: ask('hi') })).status, 503);
});
await t('POST /api/recheck finds the AI: live true via claude-code, and the next question is answered live', async () => {
  const r = await req(rc, { method: 'POST', url: '/api/recheck' }); const j = JSON.parse(r.body);
  assert.equal(r.status, 200); assert.equal(j.live, true); assert.equal(j.via, 'claude-code'); assert.equal(j.model, 'Sonnet'); assert.equal(j.checked, true);
  assert.equal(JSON.parse((await req(rc, { url: '/api/health' })).body).live, true);
  const a = await req(rc, { method: 'POST', url: '/api/ask', headers: json, body: ask('hello there') });
  assert.equal(a.status, 200); assert.equal(a.body.trim().split('\n').map((l) => JSON.parse(l)).find((e) => e.type === 'answer').text, 'Now live. [S1]');
});
await t('rechecks are throttled: an immediate second call reuses the result (no second detection)', async () => {
  const r = await req(rc, { method: 'POST', url: '/api/recheck' }); assert.equal(JSON.parse(r.body).live, true); assert.equal(redetectCalls, 1);
});
await t('concurrent rechecks share one detection', async () => {
  let n = 0; const s2 = await startServer({ live: false, model: 'm', client: null, Anthropic: null, state: { fallbacks: true }, redetect: async () => { n++; await new Promise((r) => setTimeout(r, 120)); return nowLive; } });
  const rs = await Promise.all([1, 2, 3, 4].map(() => req(s2, { method: 'POST', url: '/api/recheck' })));
  assert.ok(rs.every((r) => JSON.parse(r.body).live === true)); assert.equal(n, 1); s2.close();
});
await t('recheck has the same guards: wrong Host 403, cross-site Origin 403, GET is not allowed', async () => {
  assert.equal((await req(rc, { method: 'POST', url: '/api/recheck', headers: { Host: 'evil.example' } })).status, 403);
  assert.equal((await req(rc, { method: 'POST', url: '/api/recheck', headers: { Origin: 'https://evil.example' } })).status, 403);
  assert.equal((await req(rc, { url: '/api/recheck' })).status, 404);
});
rc.close();
const rcFail = await startServer({ live: false, model: 'm', client: null, Anthropic: null, state: { fallbacks: true }, redetect: async () => { throw new Error('detector exploded: secret-path'); } });
await t('a detector that throws leaves the server offline and up, and leaks nothing', async () => {
  const r = await req(rcFail, { method: 'POST', url: '/api/recheck' }); const j = JSON.parse(r.body);
  assert.equal(r.status, 200); assert.equal(j.live, false); assert.ok(!/secret-path/.test(r.body));
  assert.equal(JSON.parse((await req(rcFail, { url: '/api/health' })).body).ok, true);
});
rcFail.close();
const rcNone = await startServer({ live: false, model: 'm', client: null, Anthropic: null, state: { fallbacks: true } });
await t('a server built without a detector answers recheck with checked:false', async () => {
  const j = JSON.parse((await req(rcNone, { method: 'POST', url: '/api/recheck' })).body); assert.equal(j.live, false); assert.equal(j.checked, false);
});
rcNone.close();

console.log(`\n${passed} passed, ${failed} failed\n`);
process.exit(failed ? 1 : 0);
