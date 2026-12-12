// ─────────────────────────────────────────────────────────────────────────────
//  Keyless live mode: answer with Claude through the user's own, already signed-in
//  Claude Code app (`claude -p`, its documented non-interactive mode).  No API key.
//
//  How it is locked down:
//    • every tool is switched off (--tools ""), no slash-commands, no MCP servers, no hooks/settings
//      (--setting-sources ""), nothing is saved to disk (--no-session-persistence)
//    • runs in a fresh empty temp folder, so no project files or memory are in reach
//    • the user's text goes in over stdin, never on the command line (no flag injection)
//    • spawned with execFile-style argv (no shell), with a time limit and an output size limit
//    • the model has no tool-calling here, so it asks for a tool with a one-line text protocol
//      (`TOOL <name> {json}`, or the older `WHAT_IF {json}`), which the server validates and runs with
//      server/tools.mjs: the same four tools and the same retrieval step as the API-key path
//
//  It spends the user's own Claude plan usage, and is used only when there is no API key.
//  AWAAZ_CLI=off disables it.  `run` is injected so the loop is testable without Claude.
// ─────────────────────────────────────────────────────────────────────────────
import { spawn, execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { SYSTEM_PROMPT, PARAMS, groundHistory } from './agent.mjs';
import { TOOLS, runTool } from './tools.mjs';

export const CLI_ROUNDS = 5;                 // claude calls per question (so up to 4 tool calls, then the answer)
export const CLI_TIMEOUT_MS = 120_000;
const MAX_OUT = 2_000_000;

/** A failure with a message that is safe to show the user. */
export class CliError extends Error {
  constructor(friendly, detail) { super(detail || friendly); this.friendly = friendly; this.name = 'CliError'; }
}

const describeField = (k, f) => `- ${k} (${f.enum ? 'one of: ' + f.enum.join(', ') : f.type === 'number' || f.type === 'integer' ? `${f.type}, ${f.minimum} to ${f.maximum}` : f.type}): ${f.description || ''}`.trim();
export const CLI_SYSTEM_PROMPT = `${SYSTEM_PROMPT}

# Calling tools in this session
There is no tool-calling interface here, so call a tool by replying with ONE line and nothing else:
TOOL <name> {json}
for example:  TOOL check_text {"text": "Please share the OTP you just received."}
or, for the calculator, the older form also works:  WHAT_IF {"volume": 40000, "consentDrop": 0.1}
The JSON object holds only the fields you want to set; leave everything else out. The system replies in its next message with TOOL_RESULT <name> (or WHAT_IF_RESULT) followed by JSON. You may call a tool, read the result, and call another (one tool call per reply), then write your final answer. Never include a TOOL or WHAT_IF line in a final answer, and never calculate changed scenarios yourself.

Tools and their fields:
${TOOLS.map((t) => `## ${t.name}\n${t.description}\nFields:\n${Object.entries(t.name === 'what_if' ? Object.fromEntries(Object.entries(PARAMS).map(([k, [lo, hi, d]]) => [k, { type: 'number', minimum: lo, maximum: hi, description: d }])) : t.input_schema.properties).map(([k, f]) => describeField(k, f)).join('\n')}`).join('\n\n')}`;

/** Locate the Claude Code binary (PATH first, then the usual install folders). */
export function findClaude(env = process.env) {
  const home = os.homedir();
  const cands = [
    env.AWAAZ_CLAUDE_BIN,
    ...String(env.PATH || '').split(path.delimiter).filter(Boolean).map((d) => path.join(d, 'claude')),
    path.join(home, '.local/bin/claude'), '/opt/homebrew/bin/claude', '/usr/local/bin/claude', path.join(home, '.claude/local/claude'),
  ].filter(Boolean);
  for (const c of cands) {
    try { if (fs.statSync(c).isFile()) { fs.accessSync(c, fs.constants.X_OK); return c; } } catch { /* next */ }
  }
  return null;
}

/** Is Claude Code signed in? Reads only the `loggedIn` flag from `claude auth status` (free, local). */
export function isSignedIn(bin) {
  return new Promise((resolve) => {
    try {
      execFile(bin, ['auth', 'status'], { timeout: 8000, maxBuffer: 200_000, windowsHide: true }, (err, stdout) => {
        if (err && !stdout) return resolve(false);
        try { resolve(JSON.parse(stdout).loggedIn === true); } catch { resolve(false); }
      });
    } catch { resolve(false); }
  });
}

const sysFiles = new Map();                   // one temp file per distinct system prompt (the chat prompt and the reviewer's)
function systemFile(text = CLI_SYSTEM_PROMPT) {
  const known = sysFiles.get(text);
  if (known && fs.existsSync(known)) return known;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'awaaz-cli-'));
  const file = path.join(dir, 'system.txt');
  fs.writeFileSync(file, text, { mode: 0o600 });
  process.on('exit', () => { try { fs.rmSync(dir, { recursive: true, force: true }); } catch { /* ignore */ } });
  sysFiles.set(text, file);
  return file;
}

/** The real runner: one `claude -p` call. Returns {text, model, usage, refused}. */
export function spawnClaude({ bin, prompt, system, model = 'sonnet', effort = 'medium', signal }) {
  return new Promise((resolve, reject) => {
    const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'awaaz-run-'));
    const done = (fn, v) => { try { fs.rmSync(cwd, { recursive: true, force: true }); } catch { /* ignore */ } fn(v); };
    const args = ['-p', '--tools', '', '--no-session-persistence', '--disable-slash-commands', '--strict-mcp-config', '--setting-sources', '',
      '--model', model, '--effort', effort, '--output-format', 'json', '--system-prompt-file', systemFile(system || CLI_SYSTEM_PROMPT)];
    let child;
    try { child = spawn(bin, args, { cwd, stdio: ['pipe', 'pipe', 'pipe'], env: { ...process.env }, windowsHide: true }); }
    catch { return done(reject, new CliError('Could not start Claude Code. Is it installed?')); }
    let out = '', err = '', killed = false;
    const kill = () => { killed = true; try { child.kill('SIGKILL'); } catch { /* ignore */ } };
    const timer = setTimeout(() => { kill(); }, CLI_TIMEOUT_MS);
    const onAbort = () => kill();
    signal?.addEventListener('abort', onAbort, { once: true });
    child.stdout.on('data', (d) => { out += d; if (out.length > MAX_OUT) kill(); });
    child.stderr.on('data', (d) => { err += d; if (err.length > 20_000) err = err.slice(-10_000); });
    child.on('error', () => { clearTimeout(timer); done(reject, new CliError('Could not start Claude Code. Is it installed?')); });
    child.on('close', () => {
      clearTimeout(timer); signal?.removeEventListener?.('abort', onAbort);
      if (signal?.aborted) return done(reject, Object.assign(new Error('aborted'), { name: 'AbortError' }));
      if (killed) return done(reject, new CliError('Claude took too long to answer. Try again.'));
      let j; try { j = JSON.parse(out); } catch { console.error('claude -p: unparseable output:', String(err || out).slice(0, 200)); return done(reject, new CliError('Claude Code did not return an answer. Try again.')); }
      if (j.is_error) return done(reject, cliFailure(String(j.result || '')));
      const mu = j.modelUsage ? Object.keys(j.modelUsage)[0] : null;
      done(resolve, { text: String(j.result || ''), model: mu || model, refused: j.stop_reason === 'refusal', usage: { input: j.usage?.input_tokens || 0, output: j.usage?.output_tokens || 0 } });
    });
    child.stdin.on('error', () => { /* closed early */ });
    child.stdin.end(prompt);
  });
}

/** Map what Claude Code reports to something a user can act on. */
export function cliFailure(msg) {
  if (/not logged in|please run \/login|login|sign in|authenticat|credential|401/i.test(msg)) return new CliError('Claude Code is not signed in. Open Terminal, run "claude", type /login, then restart the lab.', msg);
  if (/limit|quota|usage|rate.?limit|overloaded|capacity|429|529/i.test(msg)) return new CliError('Your Claude plan is at its usage limit (or Claude is busy) right now. Wait a little and ask again.', msg);
  return new CliError('Claude Code could not answer that. Try again.', msg);
}

const REFUSAL_TEXT = 'I can\'t help with that one. I can explain how the safeguards work and why they exist, or answer another question about the project.';

/** Turn the chat history (+ any tool exchanges) into one stateless prompt. */
export function buildPrompt(history, steps = []) {
  const turns = history.map((m) => `[${m.role === 'user' ? 'User' : 'Assistant'}]\n${m.content}`).join('\n\n');
  const tool = steps.map((s) => (!s.name || s.name === 'what_if')
    ? `[Assistant asked for the calculator]\nWHAT_IF ${JSON.stringify(s.call)}\n\n[System]\nWHAT_IF_RESULT ${JSON.stringify(s.result)}`
    : `[Assistant used the ${s.name} tool]\nTOOL ${s.name} ${JSON.stringify(s.call)}\n\n[System]\nTOOL_RESULT ${s.name} ${JSON.stringify(s.result)}`).join('\n\n');
  return `Conversation so far (oldest first). Write only the Assistant's next message.\n\n${turns}${tool ? '\n\n' + tool : ''}\n\n[Assistant]\n`;
}

const TOOL_START = /^\s*(?:WHAT_IF|TOOL\s+([a-z_]+))\b/;
const WHAT_IF_START = /^\s*WHAT_IF\b/;

/** `TOOL name {json}` or `WHAT_IF {json}` → {name, input}; input is null if the JSON is broken (the model is told and may retry). */
export function parseToolLine(text) {
  const m = TOOL_START.exec(text);
  if (!m) return null;
  const rest = text.slice(m[0].length).trim(), first = rest.split('\n')[0].trim();
  for (const cand of [first, rest]) { try { const v = JSON.parse(cand); if (v && typeof v === 'object' && !Array.isArray(v)) return { name: m[1] || 'what_if', input: v }; } catch { /* next */ } }
  return { name: m[1] || 'what_if', input: null };
}

/** `WHAT_IF {json}` → the parsed object; null if the JSON is broken. */
export function parseWhatIfLine(text) {
  const rest = text.replace(WHAT_IF_START, '').trim();
  const first = rest.split('\n')[0].trim();
  for (const cand of [first, rest]) { try { const v = JSON.parse(cand); if (v && typeof v === 'object' && !Array.isArray(v)) return v; } catch { /* next */ } }
  return null;
}

/**
 * Answer one question through Claude Code. Emits the same events as runAgent
 * ({type:'retrieve'|'status'|'tool'|'answer'}), so the page treats both live paths alike.
 */
export async function runCliAgent({ history, emit, signal, run, model, effort }) {
  const { messages, hits, query } = groundHistory(history);
  emit({ type: 'retrieve', query, method: 'BM25 keyword retrieval', hits: hits.map(({ id, title, score, routed }) => ({ id, title, score, routed })) });
  const steps = [], counts = {};
  const usage = { input: 0, output: 0, requests: 0 };
  let seenModel = model;
  for (let round = 0; round < CLI_ROUNDS; round++) {
    emit({ type: 'status', text: round === 0 ? 'Reading the retrieved sources…' : 'Thinking…' });
    const out = await run({ prompt: buildPrompt(messages, steps), model, effort, signal });
    usage.requests++; usage.input += out.usage?.input || 0; usage.output += out.usage?.output || 0; seenModel = out.model || seenModel;
    if (out.refused) { emit({ type: 'answer', text: REFUSAL_TEXT, refused: true }); return { usage, model: seenModel }; }

    const text = String(out.text || '').trim();
    if (!TOOL_START.test(text)) {
      const clean = text.split('\n').filter((l) => !/^\s*(WHAT_IF|TOOL)(_RESULT)?\b/.test(l)).join('\n').trim();
      emit({ type: 'answer', text: clean || 'I could not form an answer to that. Try rephrasing.' });
      return { usage, model: seenModel };
    }
    const call = parseToolLine(text);
    if (call.input === null) { steps.push({ name: call.name, call: {}, result: { error: `${call.name} needs a valid JSON object, for example TOOL ${call.name} {"query": "..."}` } }); continue; }
    const r = runTool(call.name, call.input, counts);
    if (r.error) { steps.push({ name: call.name, call: call.input, result: { error: r.error } }); continue; }
    emit(r.event);
    steps.push({ name: call.name, call: call.input, result: r.content });
  }
  emit({ type: 'answer', text: 'That question needed more steps than I allow in one turn. Try asking it in smaller pieces.' });
  return { usage, model: seenModel };
}
