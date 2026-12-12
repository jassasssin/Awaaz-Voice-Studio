// Impact lab: sliders ↔ model ↔ DOM bindings ↔ 3D simulator.
import { BRIEF, compute, fmt } from './model.js';
import { tween } from './page.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const p = (v, d = 1) => (v * 100).toFixed(d).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '') + '%';
const SLIDERS = {
  volume: (v) => fmt.int(v),
  maliciousRate: (v) => p(v, 1),
  consentBlock: (v) => p(v, 0),
  consentDrop: (v) => p(v, 1),
  pfRecall: (v) => p(v, 0),
  pfFalse: (v) => p(v, 2),
  pfCost: (v) => fmt.rs2(v),
  textRecall: (v) => p(v, 0),
  textFalse: (v) => p(v, 1),
  preShare: (v) => p(v, 0),
  pfShare: (v) => p(v, 0),
  scamShare: (v) => p(v, 0),
};
const FORMATS = {
  int: (v) => fmt.int(v),
  d1: (v) => (isFinite(v) ? fmt.d1(v) : '∞'),
  rs: (v) => fmt.rs(v),
  pct1: (v) => fmt.pct(v, 1),
};
const GATE_NAME = { consent: 'live consent', pf: 'the public-figure check', text: 'the text check' };

export function initLab({ flow }) {
  const state = { ...BRIEF };
  const sliders = Object.keys(SLIDERS).map((k) => ({ k, el: $('#s-' + k), out: $(`[data-out="${k}"]`) }));

  const syncSliders = () => sliders.forEach(({ k, el, out }) => {
    if (!el) return;
    el.value = state[k];
    out.textContent = SLIDERS[k](state[k]);
    const pc = ((state[k] - el.min) / (el.max - el.min)) * 100;
    el.style.setProperty('--p', pc + '%');
  });

  const setW = (li, v, M) => {
    const w = M > 0 ? Math.max(v / M, v > 0 ? 0.012 : 0) * 100 : 0;
    $('i', li).style.width = w + '%';
    const b = $('b', li);
    tween(b, v, (x) => (x < 10 ? fmt.d1(x) : fmt.int(x)), 700);
  };

  function update() {
    const r = compute(state);
    const M = r.malicious;

    // bound numbers
    $$('[data-bind]').forEach((el) => {
      const v = r[el.dataset.bind];
      if (v === undefined) return;
      tween(el, v, FORMATS[el.dataset.fmt] || FORMATS.int, 700);
    });

    // worked formulas
    const fa = $('[data-formula="a"]'), fb = $('[data-formula="b"]'), fc = $('[data-formula="c"]');
    if (fa) fa.textContent = `${fmt.int(state.volume)} × ${p(state.maliciousRate, 2)} = ${fmt.int(M)}`;
    if (fb) fb.textContent = `${p(state.consentDrop, 1)} × ${fmt.int(r.genuine)} = ${fmt.int(r.consentLost)}  ·  ${p(state.pfFalse, 2)} × ${fmt.int(r.genuine)} = ${fmt.d1(r.pfWrong)} ≈ ${fmt.int(r.pfWrong)}`;
    if (fc) fc.textContent = `${fmt.int(state.volume)} × ${fmt.rs2(state.pfCost)} = ${fmt.rs(r.pfCostMonth)}`;

    // waterfall
    const wf = {
      start: M, consent: r.afterConsent, pf: r.afterPF, text: r.afterText,
    };
    $$('#waterfall li').forEach((li) => setW(li, wf[li.dataset.w], M));
    const note = $('#waterfallNote');
    if (note) {
      const pre = state.preShare < 1
        ? ` Only ${p(state.preShare, 0)} of attackers use a recording, so consent's ${p(state.consentBlock, 0)} bites on less of them.`
        : '';
      note.innerHTML = `<b>${fmt.d1(r.afterText)}</b> of ${fmt.int(M)} malicious clones get through all three checks (consent stops ${fmt.d1(r.stopped.consent)}, public-figure ${fmt.d1(r.stopped.pf)}, text ${fmt.d1(r.stopped.text)}).${pre} Independence between controls is assumed.`;
    }

    // trade-off table
    const set = (k, html) => { const el = $(`[data-k="${k}"]`); if (el) el.innerHTML = html; };
    set('stopC', `<b>${fmt.d1(r.stopped.consent)}</b> of ${fmt.int(M)}`);
    set('burC', `${fmt.int(r.consentLost)} users lost · ${fmt.int(r.consentUserHours)} user-hours`);
    set('stopP', `<b>${fmt.d1(r.pfTrue)}</b> alone · +${fmt.d1(r.stopped.pf)} after consent`);
    set('burP', `${fmt.int(r.pfWrong)} wrongly flagged`);
    set('rsP', fmt.rs(r.pfCostMonth));
    set('stopT', `<b>${fmt.d1(M * state.scamShare * state.textRecall)}</b> alone · +${fmt.d1(r.stopped.text)} after the others`);
    set('burT', `≈ ${fmt.int(r.textFP)} false flags per 10,000 scripts`);
    $('#textPrev').textContent = p(state.textPrevalence, 1);
    $('#textPrec').textContent = fmt.pct(r.textPrecision, 0);

    // badge
    const custom = Object.keys(BRIEF).some((k) => Math.abs(state[k] - BRIEF[k]) > 1e-9);
    const badge = $('#panelBadge');
    badge.dataset.state = custom ? 'custom' : 'brief';
    badge.textContent = custom ? 'Custom values · not the brief' : "Showing the brief's values";

    flow.setParams(state);
  }

  sliders.forEach(({ k, el }) => {
    if (!el) return;
    el.addEventListener('input', () => { state[k] = parseFloat(el.value); syncSliders(); update(); });
  });
  $('#resetBrief').addEventListener('click', () => { Object.assign(state, BRIEF); syncSliders(); update(); });

  // controls on/off + launch
  const zeroTally = () => $$('#flowTally [data-t]').forEach((e) => (e.textContent = '0'));
  $$('[data-controls]').forEach((b) => b.addEventListener('click', () => {
    $$('[data-controls]').forEach((x) => x.classList.toggle('is-on', x === b));
    flow.setControls(b.dataset.controls === 'on');
    flow.resetStats(); zeroTally();
    toast(b.dataset.controls === 'on' ? 'Safeguards on: gates are live.' : 'Safeguards off: this is the flow in Table 129.1.', 'info');
  }));
  $('#launchBad').addEventListener('click', () => {
    if (!flow.launchMalicious()) toast('Too many particles in flight — try again.', 'info');
  });

  // toast + tally
  const toastEl = $('#flowToast');
  let toastT;
  function toast(msg, kind) {
    toastEl.textContent = msg;
    toastEl.dataset.kind = kind || 'info';
    toastEl.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }
  let tallyQueued = false, lastStats = null;
  function handleEvent(e) {
    lastStats = e.stats;
    if (!tallyQueued) {
      tallyQueued = true;
      requestAnimationFrame(() => {
        tallyQueued = false;
        $$('#flowTally [data-t]').forEach((el) => (el.textContent = fmt.int(lastStats[el.dataset.t])));
      });
    }
    if (e.kind === 'bad') {
      if (e.type === 'block') toast(`Malicious clone stopped at ${GATE_NAME[e.gate]}.`, 'block');
      if (e.type === 'escape') {
        toast('A malicious clone reached the output.', 'escape');
        const esc = $('#flowTally .t-bad--esc');
        esc.classList.remove('hit'); void esc.offsetWidth; esc.classList.add('hit');
      }
    }
  }

  // Used by the AI assistant's "Apply to the simulator": brief values + the scenario's overrides.
  function apply(overrides = {}) {
    Object.assign(state, BRIEF);
    for (const [k, v] of Object.entries(overrides)) if (Object.hasOwn(BRIEF, k) && typeof v === 'number' && Number.isFinite(v)) state[k] = v;
    syncSliders(); update();
  }

  syncSliders();
  update();
  return { handleEvent, apply };
}
