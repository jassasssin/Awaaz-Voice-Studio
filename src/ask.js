// "Ask the Responsible-AI lead" — floating assistant.
//   live mode  : page served by server/server.mjs with an API key → Claude answers (what-if tool included)
//   live mode  : also works with NO key when Claude Code is signed in (server uses that login)
//   offline    : anything else (file://, nothing signed in) → no AI model: smart retrieval over the
//                project's knowledge base + worked Q&A (src/kb.js) and an in-browser what-if calculator.
import { KB_BY_ID, answerLocal, SUGGESTIONS } from './kb.js';
import { parseScenario, runWhatIf, explainWhatIf, HYPOTHETICAL } from './whatif.js';
import { fmt } from './model.js';

const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pct = (v, d = 1) => (v * 100).toFixed(d).replace(/\.0+$/, '').replace(/(\.\d*?)0+$/, '$1') + '%';

const LABELS = {
  volume: ['clones / month', (v) => fmt.int(v)], maliciousRate: ['malicious share', (v) => pct(v)],
  consentBlock: ['consent blocks', (v) => pct(v, 0)], consentDrop: ['consent drop-off', (v) => pct(v)],
  pfRecall: ['public-figure recall', (v) => pct(v, 0)], pfFalse: ['public-figure false flags', (v) => pct(v, 2)],
  pfCost: ['cost / check', (v) => 'Rs ' + v.toFixed(2)], textRecall: ['text recall', (v) => pct(v, 0)],
  textFalse: ['text false positives', (v) => pct(v)], preShare: ['pre-recorded share*', (v) => pct(v, 0)],
  pfShare: ['public-figure share*', (v) => pct(v, 0)], scamShare: ['scam share*', (v) => pct(v, 0)],
};

/** Minimal, safe markdown: escape first, then bold / code / lists / [S#] citations. */
export function renderMd(text) {
  const inline = (s) => esc(s)
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\[(S\d{1,2})\]/g, (m, id) => (KB_BY_ID[id] ? `<button type="button" class="cite" data-src="${id}" title="${esc(KB_BY_ID[id].title)}">${id}</button>` : m));
  const out = []; let list = null;
  const close = () => { if (list) { out.push(`</${list}>`); list = null; } };
  for (const line of String(text).split(/\n/)) {
    const ul = line.match(/^\s*[-*•]\s+(.*)$/), ol = line.match(/^\s*\d+[.)]\s+(.*)$/);
    if (ul || ol) {
      const tag = ul ? 'ul' : 'ol';
      if (list !== tag) { close(); out.push(`<${tag}>`); list = tag; }
      out.push(`<li>${inline((ul || ol)[1])}</li>`);
    } else if (!line.trim()) { close(); }
    else { close(); out.push(`<p>${inline(line)}</p>`); }
  }
  close();
  return out.join('');
}

export function initAsk({ lab, hero, reduced }) {
  const root = document.createElement('div');
  root.className = 'ask-root';
  root.innerHTML = `
    <button type="button" class="ask-fab" id="askFab" aria-haspopup="dialog" aria-expanded="false" aria-controls="askPanel">
      <span class="ask-fab__orb" aria-hidden="true"></span><span class="ask-fab__label">Ask the AI</span>
    </button>
    <div class="ask-nudge" id="askNudge" hidden><span>Ask me anything about this project</span><button type="button" aria-label="Dismiss">&times;</button></div>
    <aside class="ask" id="askPanel" role="dialog" aria-label="Ask the Responsible-AI lead" hidden>
      <header class="ask__head">
        <span class="ask__orb" aria-hidden="true"></span>
        <div class="ask__title"><h3>Ask the Responsible-AI lead</h3><p class="ask__mode" id="askMode" data-mode="local"><i></i><span>Checking…</span></p></div>
        <button type="button" class="ask__icon" id="askNew" aria-label="Start a new chat" title="New chat">&#8634;</button>
        <button type="button" class="ask__icon" id="askClose" aria-label="Close">&times;</button>
      </header>
      <div class="ask__ai" id="askAi">
        <span class="ask__ai-msg" id="askAiMsg" aria-live="polite"></span>
        <button type="button" class="ask__ai-btn" id="askAiBtn">Turn on AI</button>
      </div>
      <div class="ask__aihelp" id="askAiHelp" role="status" hidden></div>
      <div class="ask__log" id="askLog" role="log" aria-live="polite" aria-relevant="additions"></div>
      <div class="ask__chips" id="askChips"></div>
      <form class="ask__form" id="askForm" autocomplete="off">
        <textarea id="askInput" rows="1" maxlength="1500" placeholder="Ask about the numbers, harms, policy or verdict…" aria-label="Your question"></textarea>
        <button type="submit" class="ask__send" id="askSend" aria-label="Send">&#10148;</button>
      </form>
      <p class="ask__foot" id="askFoot"></p>
    </aside>`;
  document.body.appendChild(root);

  const fab = $('#askFab'), panel = $('#askPanel'), log = $('#askLog'), chips = $('#askChips');
  const form = $('#askForm'), input = $('#askInput'), sendBtn = $('#askSend'), modeEl = $('#askMode'), foot = $('#askFoot'), nudge = $('#askNudge');

  const S = { live: false, model: null, busy: false, history: [], ac: null, onFile: location.protocol === 'file:',
    avail: null,                       // {model, effort, via} when the lab server has an AI it can use
    checking: location.protocol !== 'file:',
    off: false };                      // the viewer switched AI off here (remembered in this browser)
  try { S.off = localStorage.getItem('askAiOff') === '1'; } catch { /* private mode etc. */ }
  const savePref = () => { try { if (S.off) localStorage.setItem('askAiOff', '1'); else localStorage.removeItem('askAiOff'); } catch { /* ignore */ } };
  const LAB_PORT = 8765, LIVE_URL = `http://localhost:${LAB_PORT}/?ask=open`;
  const aiMsg = $('#askAiMsg'), aiBtn = $('#askAiBtn'), aiHelp = $('#askAiHelp');

  // ── mode detection ─────────────────────────────────────────────────────────
  function setMode(live, model, why, effort, via) {
    S.live = live; S.model = model || null; S.via = via || null;
    modeEl.dataset.mode = live ? 'live' : 'local';
    $('span', modeEl).textContent = live ? `Claude live · ${model}` : 'Offline mode · no AI model';
    modeEl.title = live
      ? (via === 'claude-code' ? `Answers come from Claude (${model}) through your signed-in Claude Code. No API key needed.` : `Answers come from Claude (${model}${effort ? ', ' + effort + ' effort' : ''}) through the local server's API key.`)
      : 'No AI model is being used: answers are matched from the project\'s knowledge base.';
    foot.textContent = live
      ? 'Answers use only this project\'s knowledge base and its calculator. AI can still make mistakes; check the numbers on the page.'
      : (why || (S.onFile
        ? 'You opened this page as a file, so there is no AI model. For live Claude answers, double-click “Start Awaaz Lab.command” in the project folder (no API key needed if you are signed in to Claude Code). Offline, I still answer from the project\'s knowledge base and run what-if numbers.'
        : 'Offline: the server found no API key and no signed-in Claude Code. In Terminal run “claude”, type /login, then restart the lab (or add an API key). Meanwhile I answer from the project\'s knowledge base.'));
  }
  // The AI the page actually uses = what the server has AND what the viewer has not switched off.
  function applyMode(why) {
    const a = S.avail;
    if (a && !S.off) setMode(true, a.model, null, a.effort, a.via);
    else setMode(false, null, a && S.off ? 'AI is switched off on this page, so I answer from the project\'s knowledge base. Press “Turn on AI” to use Claude again.' : why);
    renderAi();
    const st = log.querySelector('[data-intro-state]'); if (st) st.innerHTML = renderMd(introState());
  }
  function renderAi() {
    if (S.checking) { aiMsg.innerHTML = '<i></i>Checking for AI…'; aiBtn.hidden = true; return; }
    aiBtn.hidden = false;
    if (S.live) { aiMsg.innerHTML = '<i class="ok"></i>AI is on'; aiBtn.textContent = 'Turn off'; aiBtn.dataset.act = 'off'; aiBtn.className = 'ask__ai-btn ask__ai-btn--quiet'; }
    else { aiMsg.innerHTML = '<i></i>AI is off · offline mode'; aiBtn.textContent = 'Turn on AI'; aiBtn.dataset.act = 'on'; aiBtn.className = 'ask__ai-btn'; }
    aiBtn.disabled = S.busy;
  }
  applyMode();
  if (!S.onFile) {
    fetch('/api/health', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)).then((h) => {
      if (h && h.live) S.avail = { model: h.model, effort: h.effort, via: h.via };
    }).catch(() => {}).finally(() => { S.checking = false; applyMode(); });
  }

  // ── "Turn on AI" ───────────────────────────────────────────────────────────
  // A web page cannot launch programs, so this does what a page can: switch the AI on or off, ask the
  // running server to look for a newly signed-in Claude Code, or (opened as a file) find the lab server.
  let helpTimer = null;
  const hideHelp = () => { clearInterval(helpTimer); helpTimer = null; aiHelp.hidden = true; aiHelp.innerHTML = ''; root.classList.remove('has-help'); };
  const showHelp = (html) => { aiHelp.innerHTML = html; aiHelp.hidden = false; root.classList.add('has-help'); };
  function note(text) {
    const d = document.createElement('div'); d.className = 'msg msg--bot msg--note';
    d.innerHTML = `<div class="body">${renderMd(text)}</div>`; log.appendChild(d); log.scrollTop = log.scrollHeight;
  }
  const NO_AI_HELP = `<p><b>No AI found yet.</b> The easy way, with no API key:</p>
    <ol><li>Open <b>Terminal</b> and run <code>claude</code></li><li>Type <code>/login</code> and sign in</li><li>Come back here and press <b>Check again</b></li></ol>
    <p class="small">Have an API key instead? Stop the lab and start it with the key set (see the README). Keys stay on your computer, never in this page.</p>
    <div class="row"><button type="button" class="ask__ai-btn" data-help="recheck">Check again</button><button type="button" class="ask__ai-btn ask__ai-btn--quiet" data-help="copy" data-text="claude">Copy “claude”</button></div>`;

  async function recheck() {                                             // served page, server has no AI yet
    aiBtn.disabled = true; aiBtn.textContent = 'Checking…';
    showHelp('<p>Looking for an API key or a signed-in Claude Code…</p>');
    try {
      const r = await fetch('/api/recheck', { method: 'POST', cache: 'no-store' });
      const h = r.ok ? await r.json() : null;
      if (h && h.live) { S.avail = { model: h.model, effort: h.effort, via: h.via }; hideHelp(); applyMode(); note(`AI is on. I'm now answering with **Claude (${h.model})**.`); return; }
    } catch { /* fall through */ }
    showHelp(NO_AI_HELP); renderAi();
  }

  function probeLab() {                                                  // opened as a file: is the lab server running?
    const ac = new AbortController(), t = setTimeout(() => ac.abort(), 2000);
    return fetch(`http://localhost:${LAB_PORT}/api/health`, { mode: 'no-cors', cache: 'no-store', signal: ac.signal })
      .then(() => true, () => false).finally(() => clearTimeout(t));
  }
  const FOUND = `<p><b>The lab server is running.</b> Open the live version to use Claude:</p><div class="row"><a class="ask__ai-btn" href="${LIVE_URL}">Open the live version →</a></div>`;
  const NOT_FOUND = `<p><b>This page is a file, so it can't reach Claude.</b> AI needs the lab server, which isn't running yet.</p>
    <p>Double-click <b>Start Awaaz Lab.command</b> in the project folder. No API key needed if you're signed in to Claude Code. This panel will notice when it starts.</p>
    <div class="row"><button type="button" class="ask__ai-btn" data-help="probe">Check again</button><a class="ask__ai-btn ask__ai-btn--quiet" href="${LIVE_URL}">Already running? Open it</a></div>`;
  async function fileHelp() {
    showHelp('<p>Looking for the lab server…</p>');
    const check = async () => {
      if (await probeLab()) { clearInterval(helpTimer); helpTimer = null; showHelp(FOUND); return true; }
      if (!aiHelp.hidden && !aiHelp.querySelector('[data-help="probe"]')) showHelp(NOT_FOUND);
      return false;
    };
    if (await check()) return;
    clearInterval(helpTimer); let n = 0;
    helpTimer = setInterval(async () => { if (aiHelp.hidden || ++n > 120) return hideHelp(); await check(); }, 2500);
  }

  aiBtn.addEventListener('click', async () => {
    if (S.busy) return;
    if (aiBtn.dataset.act === 'off') {
      S.off = true; savePref(); hideHelp(); applyMode();
      note('AI is **off**. I\'m answering offline from the project\'s knowledge base. Press **Turn on AI** to use Claude again.');
      return;
    }
    S.off = false; savePref();
    if (S.avail) { hideHelp(); applyMode(); note(`AI is **on**. I'm now answering with **Claude (${S.avail.model})**.`); return; }
    if (S.onFile) return fileHelp();
    await recheck();
  });
  aiHelp.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-help]'); if (!b) return;
    if (b.dataset.help === 'recheck') return recheck();
    if (b.dataset.help === 'probe') return fileHelp();
    if (b.dataset.help === 'copy') {
      try { await navigator.clipboard.writeText(b.dataset.text); b.textContent = 'Copied'; } catch { b.textContent = 'Select and copy it'; }
      setTimeout(() => { b.textContent = 'Copy “claude”'; }, 1800);
    }
  });

  // ── open / close ───────────────────────────────────────────────────────────
  const narrow = () => matchMedia('(max-width: 700px)').matches;
  function open() {
    panel.hidden = false; requestAnimationFrame(() => root.classList.add('is-open'));
    fab.setAttribute('aria-expanded', 'true'); nudge.hidden = true;
    if (!log.children.length) intro();
    setTimeout(() => input.focus(), 60);
    hero?.pulse?.();
  }
  function close() {
    hideHelp();
    root.classList.remove('is-open'); fab.setAttribute('aria-expanded', 'false');
    setTimeout(() => { if (!root.classList.contains('is-open')) panel.hidden = true; }, reduced ? 0 : 280);
    fab.focus({ preventScroll: true });
  }
  const toggle = () => (root.classList.contains('is-open') ? close() : open());
  try { if (new URLSearchParams(location.search).get('ask') === 'open') setTimeout(open, 900); } catch { /* ignore */ }
  fab.addEventListener('click', toggle);
  $('#askClose').addEventListener('click', close);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && root.classList.contains('is-open')) close(); });
  document.querySelectorAll('[data-ask-open]').forEach((el) => el.addEventListener('click', (e) => { e.preventDefault(); open(); }));
  $('button', nudge).addEventListener('click', () => { nudge.hidden = true; try { sessionStorage.setItem('askNudge', '1'); } catch {} });
  try {
    if (!sessionStorage.getItem('askNudge')) setTimeout(() => { if (!root.classList.contains('is-open')) { nudge.hidden = false; setTimeout(() => { nudge.hidden = true; }, 9000); } }, 9000);
  } catch {}

  // ── chat plumbing ──────────────────────────────────────────────────────────
  function showChips(list) {
    chips.innerHTML = list.map((q) => `<button type="button" class="ask__chip">${esc(q)}</button>`).join('');
    chips.hidden = !list.length;
  }
  chips.addEventListener('click', (e) => { const b = e.target.closest('.ask__chip'); if (b) ask(b.textContent); });

  // the status line of the greeting follows the AI state (it may be drawn before the server has replied)
  function introState() {
    if (S.live || S.checking) return '';
    if (S.avail) return 'AI is **switched off** here, so I\'m answering offline. Press **Turn on AI** above to use Claude.';
    return S.onFile
      ? 'Right now I\'m **offline** (no AI model) because this page was opened as a file. Press **Turn on AI** above, or double-click **Start Awaaz Lab.command**, for live Claude answers.'
      : 'Right now I\'m **offline** (no AI model): no API key or signed-in Claude Code was found. Press **Turn on AI** above to check again.';
  }
  function intro() {
    const div = document.createElement('div');
    div.className = 'msg msg--bot';
    div.innerHTML = `<div class="body">${renderMd(
      'Hi, I\'m the Responsible-AI lead\'s assistant. Ask me about the **numbers**, the **harms**, the **watermark**, the **policy** or the **verdict**. ' +
      'I answer only from this project, and I can run **what-if** scenarios on its calculator.')}<div data-intro-state>${renderMd(introState())}</div></div>`;
    log.appendChild(div);
    showChips(SUGGESTIONS);
  }
  function reset() {
    S.ac?.abort(); S.history = []; log.innerHTML = ''; setBusy(false); intro(); input.focus();
  }
  $('#askNew').addEventListener('click', reset);

  const scrollEnd = () => { log.scrollTop = log.scrollHeight; };
  function addUser(text) {
    const d = document.createElement('div'); d.className = 'msg msg--user'; d.innerHTML = `<div class="body"><p>${esc(text)}</p></div>`;
    log.appendChild(d); scrollEnd();
  }
  function addBot() {
    const d = document.createElement('div'); d.className = 'msg msg--bot';
    d.innerHTML = '<div class="trace"></div><div class="body"></div><div class="srcs"></div>';
    log.appendChild(d); scrollEnd();
    return { el: d, trace: $('.trace', d), body: $('.body', d), srcs: $('.srcs', d) };
  }
  function setBusy(b) {
    S.busy = b; root.classList.toggle('is-busy', b); if (typeof renderAi === 'function') renderAi();
    sendBtn.innerHTML = b ? '&#9632;' : '&#10148;'; sendBtn.setAttribute('aria-label', b ? 'Stop' : 'Send');
    input.disabled = false;
  }

  function jump(section) {
    const el = document.getElementById(section); if (!el) return;
    if (narrow()) close();
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    el.classList.remove('ask-flash'); void el.offsetWidth; el.classList.add('ask-flash');
    setTimeout(() => el.classList.remove('ask-flash'), 2200);
  }
  log.addEventListener('click', (e) => {
    const c = e.target.closest('[data-src]'); if (c && KB_BY_ID[c.dataset.src]) return jump(KB_BY_ID[c.dataset.src].section);
    const a = e.target.closest('[data-apply]');
    if (a) { try { lab.apply(JSON.parse(a.dataset.apply)); a.textContent = 'Applied ✓'; jump('lab'); } catch {} }
    const g = e.target.closest('[data-goto]'); if (g) jump(g.dataset.goto);
    const f = e.target.closest('[data-full]');
    if (f && KB_BY_ID[f.dataset.full]) { const p = KB_BY_ID[f.dataset.full], body = f.closest('.body'); if (body) { body.innerHTML = renderMd(`**${p.title}** [${p.id}]\n\n${p.text}`); scrollEnd(); } }
  });

  function sources(ui, ids) {
    const uniq = [...new Set(ids)].filter((id) => KB_BY_ID[id]).slice(0, 4);
    ui.srcs.innerHTML = uniq.length
      ? `<span class="srcs__l">Sources</span>` + uniq.map((id) => `<button type="button" class="src" data-src="${id}"><b>${id}</b>${esc(KB_BY_ID[id].title)}</button>`).join('')
      : '';
  }

  // typewriter: reveal word by word, re-rendering the safe markdown each tick
  function type(ui, text) {
    const pre = ui.pre || '';                                   // e.g. a "live AI unavailable" notice kept above the offline answer
    const draw = (t) => { ui.body.innerHTML = (pre ? `<div class="err">${renderMd(pre)}</div>` : '') + renderMd(t); };
    return new Promise((resolve) => {
      if (reduced) { draw(text); scrollEnd(); return resolve(); }
      const words = text.split(/(\s+)/); let i = 0;
      const step = () => {
        i = Math.min(words.length, i + 4);
        draw(words.slice(0, i).join(''));
        scrollEnd();
        if (i >= words.length || !S.busy) { draw(text); return resolve(); }
        setTimeout(step, 22);
      };
      step();
    });
  }

  // ── offline answer: no AI model, no network ─────────────────────────────────
  const prevQuestion = () => { const u = S.history.filter((m) => m.role === 'user'); return u.length > 1 ? u[u.length - 2].content : ''; };
  const WHATIF_HELP = 'I can run what-if scenarios, but I couldn\'t tell which numbers to change. Try something like **“what if volume is 40,000 and consent drop-off is 10%?”**. I can change: volume, malicious share, consent block and drop-off, public-figure recall, false flags and cost per check, text-check recall and false positives, and the three labelled assumptions.';
  const WHATIF_CHIPS = ['What if volume doubles to 40,000?', 'What if consent drop-off is 10%?', 'What if only 70% of attackers use a recording?'];

  async function localAnswer(q, ui) {
    ui.trace.innerHTML = '<div class="step"><i></i>Searching the project\'s knowledge base…</div>';
    await new Promise((r) => setTimeout(r, reduced ? 0 : 320));

    // 1. a what-if with numbers → run the project's own calculator right here (no AI needed)
    const sc = HYPOTHETICAL.test(q) ? parseScenario(q) : null;
    if (sc) {
      const run = runWhatIf(sc.overrides);
      if (!run.error) {
        ui.trace.innerHTML = toolCard({ type: 'tool', ...run.ui }); hero?.pulse?.();
        const ex = explainWhatIf(run.ui, fmt);
        const text = ex.lines.length
          ? `That scenario on the project's own calculator (the model behind the report's numbers):\n\n${ex.lines.map((l) => '- ' + l).join('\n')}` + (ex.notes.length ? `\n\n${ex.notes.join(' ')}` : '') + (sc.clamped?.length ? '\n\n(I kept a value inside the lab\'s slider range.)' : '')
          : 'Those values are the brief\'s own, so nothing changes from the base case.';
        await type(ui, text);
        sources(ui, ['S6', 'S8']);
        showChips(['What does that do to the friction versus benefit?', 'Which tripwire would that hit?', 'What if volume doubles as well?']);
        return text;
      }
    }

    // 2. everything else: smart retrieval over the knowledge base + worked Q&A + glossary
    const a = answerLocal(q, prevQuestion());
    clearTrace(ui);
    if (a.retrieved?.length || a.kind === 'none') { showRetrieval(ui, { hits: a.retrieved || [], weak: a.kind === 'none' }, true); finishHow(ui); }
    if (a.kind === 'none') {
      if (HYPOTHETICAL.test(q)) { await type(ui, WHATIF_HELP); showChips(WHATIF_CHIPS); return 'Asked for a what-if.'; }
      await type(ui, 'I don\'t have that in this project\'s knowledge base, and offline I can\'t reason beyond it. I can answer questions about the **harms**, the **numbers**, the **watermark**, the **policy** and the **verdict**, and run what-ifs. For example:');
      showChips(SUGGESTIONS.filter((x) => !/what if/i.test(x)).slice(0, 4));
      return 'Not covered.';
    }
    if (a.kind === 'chat') { await type(ui, a.text); showChips(a.related); return a.text; }

    const head = a.kind === 'passage' ? `**${a.hit.title}** [${a.hit.id}]\n\n` : '';
    await type(ui, head + a.text);
    if (a.trimmed) {
      ui.body.insertAdjacentHTML('beforeend', `<p><button type="button" class="ask__go" data-full="${a.hit.id}">Show the whole passage</button></p>`);
    }
    sources(ui, a.sources);
    if (a.related.length) showChips(a.related);
    return a.text;
  }

  // ── "How I answered": the retrieval step and every tool call, shown to the reader ──────────────────
  const clearTrace = (ui) => { ui.trace.innerHTML = ''; ui.how = null; };
  const PILL = { allow: 'ok', pass: 'ok', hold: 'warn', warn: 'warn', block: 'bad', deny: 'bad', info: 'info' };
  const GATE_ICON = { pass: '✓', deny: '✕', hold: '‖', warn: '!', info: 'i' };
  const srcChip = (h) => KB_BY_ID[h.id]
    ? `<button type="button" class="src" data-src="${esc(h.id)}" title="${esc(KB_BY_ID[h.id].title)}"><b>${esc(h.id)}</b>${esc(KB_BY_ID[h.id].title)}<i>${h.routed ? 'intent match' : h.score != null ? h.score : ''}</i></button>`
    : `<span class="src"><b>${esc(h.id)}</b>${esc(h.title || '')}${h.score != null ? `<i>${h.score}</i>` : ''}</span>`;
  const factChips = (o) => Object.entries(o || {}).map(([k, v]) => `<span class="fact">${esc(k.replace(/_/g, ' '))} <b>${esc(String(v))}</b></span>`).join('');

  function howPanel(ui) {
    if (ui.how) return ui.how;
    const el = document.createElement('details'); el.className = 'how'; el.open = true;
    el.innerHTML = '<summary><span class="how__t">How I answered</span><span class="how__s"></span></summary><div class="how__b"></div>';
    ui.trace.insertBefore(el, ui.trace.firstChild);
    ui.how = { el, body: $('.how__b', el), sum: $('.how__s', el), n: 0, retrieved: 0, tools: [] };
    return ui.how;
  }
  function howSummary(h) {
    const parts = [];
    if (h.retrieved) parts.push(`${h.retrieved} source${h.retrieved === 1 ? '' : 's'} retrieved`);
    if (h.tools.length) parts.push(`${h.tools.length} tool call${h.tools.length === 1 ? '' : 's'}: ${[...new Set(h.tools)].join(', ')}`);
    h.sum.textContent = parts.join(' · ');
  }
  function addStep(ui, title, note, html) {
    const h = howPanel(ui); h.n++;
    h.body.insertAdjacentHTML('beforeend', `<div class="how__step"><div class="how__h"><span class="how__n">${h.n}</span><b>${title}</b>${note ? `<em>${note}</em>` : ''}</div>${html || ''}</div>`);
    howSummary(h); scrollEnd();
    return h;
  }
  function showRetrieval(ui, ev, offline) {
    const hits = ev.hits || [];
    const h = addStep(ui, 'Retrieval', offline ? 'keyword search (BM25) over the project\'s sources, Q&A and glossary' : `keyword search (BM25) over the project\'s ${Object.keys(KB_BY_ID).length} sources, lexical, not embeddings`,
      hits.length
        ? `<div class="how__chips">${hits.map(srcChip).join('')}</div><p class="how__n2">${ev.weak ? 'Nothing matched confidently enough to answer from, so I will not guess.' : offline ? 'No AI model here: the best match is shown as the answer.' : 'Only these passages (and the question) go to Claude. It can search again if they do not cover it.'}</p>`
        : '<p class="how__n2">Nothing in the knowledge base matched.</p>');
    h.retrieved = hits.length; howSummary(h);
  }
  const decisionPill = (d) => `<span class="pill pill--${PILL[d] || 'info'}">${esc(d)}</span>`;
  function showTool(ui, ev) {
    const h = howPanel(ui); h.tools.push(ev.name || 'what_if');
    if (!ev.name || ev.name === 'what_if') {
      addStep(ui, 'Tool: what_if', 'the project\'s own calculator', '<p class="how__n2">Ran the scenario on the same model that produced the report\'s numbers (card below).</p>');
      ui.trace.insertAdjacentHTML('beforeend', toolCard(ev)); hero?.pulse?.();
    } else if (ev.name === 'search_knowledge') {
      addStep(ui, 'Tool: search_knowledge', 'searched again with its own query', `<p class="how__n2">Query: <b>“${esc(ev.input?.query)}”</b></p><div class="how__chips">${(ev.hits || []).map(srcChip).join('')}</div>`);
    } else if (ev.name === 'check_text') {
      const r = ev.result || {};
      addStep(ui, 'Tool: check_text', 'the Clone Studio\'s text check', `<p class="how__n2">Script (${esc(ev.input?.chars)} characters): <b>“${esc(ev.input?.preview)}”</b></p>
        <p class="how__n2">${decisionPill(r.decision)} score ${esc(r.score)}${(r.reasons || []).length ? ': ' + esc(r.reasons.join('; ')) : ''}</p>
        ${r.policy_equivalent ? `<p class="how__n2">Under the written policy: ${esc(r.policy_equivalent)}.</p>` : ''}
        <p class="how__n2 how__warn">Keyword rules: they can be reworded around and can flag innocent text.</p>`);
    } else if (ev.name === 'evaluate_request') {
      const r = ev.result || {};
      addStep(ui, 'Tool: evaluate_request', 'the written policy (AVS-RAI-01) run as code',
        `<div class="how__facts">${factChips(ev.input) || '<span class="fact">no facts given</span>'}</div>
         <ul class="gates">${(r.gates || []).map((g) => `<li class="gate gate--${PILL[g.status] || 'info'}"><span class="gate__i">${GATE_ICON[g.status] || '·'}</span><span class="gate__t"><b>${esc(g.name)}</b> <small>${esc(g.section)}</small>${esc(g.detail)}</span></li>`).join('')}</ul>
         <p class="how__n2">Decision: ${decisionPill(r.decision)}</p>
         ${(r.assumed || []).length ? `<p class="how__n2 how__warn">Assumed: ${esc(r.assumed.join('; '))}</p>` : ''}`);
    } else {
      addStep(ui, `Tool: ${esc(ev.name)}`, '', '');
    }
  }
  function finishHow(ui) { if (ui.how) { ui.how.el.open = false; howSummary(ui.how); } }

  // ── live mode answer (NDJSON stream from /api/ask) ─────────────────────────
  function toolCard(ev) {
    const o = ev.overrides || {}, s = ev.scenario, b = ev.base;
    const keys = Object.keys(o);
    const changed = keys.length ? keys.map((k) => `${LABELS[k]?.[0] || k} <b>${LABELS[k] ? LABELS[k][1](o[k]) : esc(o[k])}</b>`).join(' · ') : 'the brief\'s own values';
    const cell = (label, v, w, f) => {
      const same = Math.abs(v - w) < 1e-9;
      return `<div class="kpi"><span>${label}</span><b>${f(v)}</b>${same ? '' : `<em>was ${f(w)}</em>`}</div>`;
    };
    const num = (x) => fmt.int(Number(x)), d1 = (x) => fmt.d1(Number(x)), rs = (x) => 'Rs ' + fmt.int(Number(x));
    return `<div class="tool">
      <div class="tool__h"><span class="tool__i">&#9638;</span> What-if on the project's calculator</div>
      <div class="tool__p">${changed}</div>
      <div class="kpis">
        ${cell('Malicious / month', s.malicious_per_month, b.malicious_per_month, num)}
        ${cell('Genuine lost at consent', s.genuine_lost_at_consent, b.genuine_lost_at_consent, num)}
        ${cell('Wrongly flagged', s.genuine_wrongly_flagged_public_figure, b.genuine_wrongly_flagged_public_figure, num)}
        ${cell('Check cost / month', s.public_figure_check_cost_rs_per_month, b.public_figure_check_cost_rs_per_month, rs)}
        ${cell('Left after 3 checks', s.malicious_remaining_after_text_check, b.malicious_remaining_after_text_check, d1)}
      </div>
      ${keys.length ? `<button type="button" class="ask__go" data-apply='${esc(JSON.stringify(o))}'>Apply to the simulator →</button>` : ''}
    </div>`;
  }

  async function liveAnswer(ui, signal) {
    const resp = await fetch('/api/ask', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, signal,
      body: JSON.stringify({ messages: S.history.slice(-8) }),
    });
    if (!resp.ok) {
      let j = {}; try { j = await resp.json(); } catch {}
      if (j.error === 'no_key') { const e = new Error('no_key'); e.code = 'no_key'; throw e; }
      throw new Error(j.message || `The server answered ${resp.status}.`);
    }
    const reader = resp.body.getReader(), dec = new TextDecoder();
    let buf = '', answer = null, errMsg = null;
    const stepEl = document.createElement('div'); stepEl.className = 'step'; stepEl.innerHTML = '<i></i><span>Thinking…</span>';
    ui.trace.appendChild(stepEl);
    const handle = (ev) => {
      if (ev.type === 'status') { $('span', stepEl).textContent = ev.text; }
      else if (ev.type === 'retrieve') { showRetrieval(ui, ev, false); stepEl.parentNode.appendChild(stepEl); }
      else if (ev.type === 'tool') { showTool(ui, ev); stepEl.parentNode.appendChild(stepEl); scrollEnd(); }
      else if (ev.type === 'answer') answer = ev;
      else if (ev.type === 'error') errMsg = ev.message;
    };
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      let nl;
      while ((nl = buf.indexOf('\n')) >= 0) {
        const line = buf.slice(0, nl).trim(); buf = buf.slice(nl + 1);
        if (line) { try { handle(JSON.parse(line)); } catch {} }
      }
    }
    stepEl.remove();
    if (errMsg) throw new Error(errMsg);
    if (!answer) throw new Error('No answer came back. Try again.');
    finishHow(ui);
    await type(ui, answer.text);
    const cited = [...answer.text.matchAll(/\[(S\d{1,2})\]/g)].map((m) => m[1]);
    sources(ui, cited);
    return answer.text;
  }

  // ── send ───────────────────────────────────────────────────────────────────
  async function ask(text) {
    text = String(text || '').trim();
    if (!text || S.busy) return;
    showChips([]);
    addUser(text); S.history.push({ role: 'user', content: text });
    input.value = ''; autosize();
    setBusy(true); hero?.pulse?.();
    const ui = addBot();
    S.ac = new AbortController();
    let reply = '';
    try {
      if (S.live) {
        try { reply = await liveAnswer(ui, S.ac.signal); }
        catch (err) {
          if (err.code === 'no_key') { S.avail = null; applyMode('The server has no API key and no signed-in Claude Code, so I switched to offline mode. Press “Turn on AI” after signing in.'); clearTrace(ui); reply = await localAnswer(text, ui); }
          else if (err?.name === 'AbortError') throw err;
          else {                                                  // live AI hiccup (usage limit, sign-in, network): say why, still answer
            clearTrace(ui); ui.pre = `**Live Claude isn't available right now.** ${err.message || 'Something went wrong.'}\n\nAnswering offline from the project's notes instead:`;
            reply = await localAnswer(text, ui);
          }
        }
      } else reply = await localAnswer(text, ui);
      S.history.push({ role: 'assistant', content: reply });
    } catch (err) {
      S.history.pop();                                            // drop the unanswered question so history stays alternating
      clearTrace(ui);
      const aborted = err?.name === 'AbortError';
      ui.body.innerHTML = `<p class="err">${esc(aborted ? 'Stopped.' : (err.message || 'Something went wrong.'))}</p>`;
      if (!aborted && S.live && /fetch|network|load failed/i.test(err.message || '')) { S.avail = null; applyMode('Lost the connection to the lab server, so I switched to offline mode. Restart the lab, then press “Turn on AI”.'); }
    } finally {
      setBusy(false); S.ac = null; scrollEnd();
    }
  }

  form.addEventListener('submit', (e) => { e.preventDefault(); if (S.busy) { S.ac?.abort(); setBusy(false); return; } ask(input.value); });
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); } });
  function autosize() { input.style.height = 'auto'; input.style.height = Math.min(input.scrollHeight, 120) + 'px'; }
  input.addEventListener('input', autosize);

  return { open, close, ask, state: S };
}
