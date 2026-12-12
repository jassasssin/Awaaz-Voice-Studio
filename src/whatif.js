// ─────────────────────────────────────────────────────────────────────────────
//  The project's what-if calculator, shared by:
//    • server/agent.mjs / cli-agent.mjs → the `what_if` tool Claude calls
//    • src/ask.js                       → LOCAL mode (no AI): parseScenario() reads a
//                                          plain-English "what if…" and runs the same maths
//  Pure module: no DOM, no Node APIs.  Every number comes from model.js.
// ─────────────────────────────────────────────────────────────────────────────
import { BRIEF, compute } from './model.js';

// name → [min, max, description]. Ranges mirror the sliders in the lab, so
// "Apply to simulator" always lands on a valid slider position.
export const PARAMS = {
  volume:        [5000, 100000, 'New voice clones per month (brief: 20000)'],
  maliciousRate: [0.001, 0.05,  'Share of clones that are malicious, as a fraction (brief: 0.005 = 0.5%)'],
  consentBlock:  [0.5, 1,       'Share of pre-recorded attempts live consent blocks (brief: 0.97)'],
  consentDrop:   [0, 0.2,       'Share of genuine users who drop off at consent (brief: 0.06)'],
  pfRecall:      [0.5, 1,       'Share of public-figure clones the check catches (brief: 0.88)'],
  pfFalse:       [0, 0.06,      'Share of genuine users wrongly flagged by the public-figure check (brief: 0.015)'],
  pfCost:        [0.05, 1,      'Rupees per public-figure check (brief: 0.30)'],
  textRecall:    [0.4, 1,       'Share of scam scripts the text check flags (brief: 0.79)'],
  textFalse:     [0, 0.1,       'Text-check false-positive rate (brief: 0.02)'],
  preShare:      [0.3, 1,       'ASSUMPTION: share of malicious attempts that use a pre-recorded clip (default 1)'],
  pfShare:       [0, 1,         'ASSUMPTION: share of malicious clones that target a public figure (default 0.5)'],
  scamShare:     [0, 1,         'ASSUMPTION: share of malicious clones that carry a scam script (default 0.5)'],
};

/** Validate input: unknown keys / non-numbers are rejected, out-of-range values are clamped and reported. */
export function sanitizeWhatIf(input) {
  const out = {}, clamped = [], ignored = [];
  if (input === null || typeof input !== 'object' || Array.isArray(input)) return { error: 'input must be an object of numeric parameters' };
  for (const [k, v] of Object.entries(input)) {
    if (!Object.hasOwn(PARAMS, k)) { ignored.push(k); continue; }      // own keys only: not constructor / __proto__ / toString
    const spec = PARAMS[k];
    if (typeof v !== 'number' || !Number.isFinite(v)) return { error: `${k} must be a finite number` };
    const c = Math.min(spec[1], Math.max(spec[0], v));
    if (c !== v) clamped.push(`${k}: ${v} → ${c}`);
    out[k] = c;
  }
  return { overrides: out, clamped, ignored };
}

const round = (x, d = 0) => (Number.isFinite(x) ? Math.round(x * 10 ** d) / 10 ** d : null);
const slim = (r) => ({
  malicious_per_month: round(r.malicious), genuine_users: round(r.genuine),
  genuine_lost_at_consent: round(r.consentLost), genuine_wrongly_flagged_public_figure: round(r.pfWrong, 1),
  public_figure_check_cost_rs_per_month: round(r.pfCostMonth), public_figure_check_cost_rs_per_year: round(r.pfCostYear),
  consent_user_hours_per_month: round(r.consentUserHours),
  genuine_users_lost_per_malicious_clone_blocked: round(r.genuinePerBlocked, 1),
  malicious_remaining_after_consent: round(r.afterConsent, 2), malicious_remaining_after_public_figure_check: round(r.afterPF, 2),
  malicious_remaining_after_text_check: round(r.afterText, 2),
  human_reviews_per_day: round(r.reviewPerDay, 1), review_hours_per_month_assumption_10min_each: round(r.reviewHours),
  public_figure_flags_that_are_real_pct: round(r.pfPrecision * 100, 1),
});

/** Execute the calculator. Returns {content (for a model), ui (for the page)} or {error}. */
export function runWhatIf(input) {
  const s = sanitizeWhatIf(input);
  if (s.error) return { error: s.error };
  const params = { ...BRIEF, ...s.overrides };
  const scenario = slim(compute(params));
  const base = slim(compute(BRIEF));
  const content = {
    scenario_parameters_changed_from_brief: s.overrides,
    ...(s.clamped.length ? { note_values_clamped_to_supported_range: s.clamped } : {}),
    ...(s.ignored.length ? { note_unknown_parameters_ignored: s.ignored } : {}),
    scenario, base_case_for_comparison: base,
  };
  return { content, ui: { overrides: s.overrides, scenario, base } };
}

// ── plain-English "what if …" → parameters (used by local mode) ──────────────
const BRIEF_VOLUME = BRIEF.volume, BRIEF_RATE = BRIEF.maliciousRate, BRIEF_COST = BRIEF.pfCost;
const toNum = (s) => parseFloat(String(s).replace(/,/g, ''));
const has = (re, s) => re.test(s);

/** Score how well the words around a "%"-number describe each parameter. */
function scorePercent(w) {
  const s = {};
  const text = has(/\b(text|script|scripts|wording|message)\b/, w), pf = has(/public.?figure|celebrit|politician|famous|\bpf\b/, w);
  const drop = has(/drop|dropout|drop-?off|abandon|churn|walk(s)? away|leave|leaving|quit|give(s)? up|friction/, w);
  const consent = has(/consent|challenge|live sentence|read(ing)? a sentence/, w);
  const fals = has(/false|wrongly|wrong flag|innocent|mistaken/, w);
  const rec = has(/recall|catch|catches|caught|detect|detects|detected|identif|sensitiv|accura|find|finds|spot|flags? (it|them|the)|flagged correctly/, w);
  const mal = has(/malicious|attack|fraud|abus|misuse|bad (clone|actor|user)|scammer|criminal/, w);
  const scam = has(/scam/, w);
  const pre = has(/pre-?recorded|recording|recorded|replay|voice (changer|conversion)|live convert/, w);
  s.consentDrop = (drop ? 3 : 0) + (consent && drop ? 1 : 0) - (text || pf ? 1 : 0);
  s.consentBlock = (consent && has(/block|stop|prevent|reject|beat|defeat/, w) && !drop ? 3 : 0) + (pre && consent && !drop ? 1 : 0);
  s.maliciousRate = (mal && !text && !pf && !pre ? 2.5 : 0) + (mal && has(/share|rate|proportion|fraction|of (all |the )?clones|of (all )?(attempts|uploads)/, w) ? 1 : 0);
  s.pfFalse = (fals && !text ? 3 : 0) + (fals && (pf || has(/flag/, w)) && !text ? 1 : 0);
  s.pfRecall = (rec && (pf || !text) && !fals && !consent ? (pf ? 3.5 : 2.6) : 0);
  s.textRecall = (text && rec && !fals ? 3.5 : 0);
  s.textFalse = (text && fals ? 3.5 : 0);
  s.preShare = (pre && has(/use|using|only|share|attempt|proportion|%|percent|rely|try|tries/, w) && !consent ? 3 : 0) + (pre && has(/only|just/, w) ? 0.5 : 0);
  s.pfShare = (pf && has(/target|aim|go(es)? after|share|impersonat|of (the )?(malicious|attacks?|attackers)/, w) && !rec && !fals ? 3 : 0);
  s.scamShare = (scam && has(/script|share|of (the )?(malicious|attacks?|attackers)|use|carry|carries/, w) && !rec ? 3 : 0);
  return s;
}

/**
 * Read a natural-language scenario ("what if volume doubles to 40,000 and consent drop-off is 10%").
 * Returns {overrides, parts:[{key, value}]} or null when no recognised parameter is found.
 */
export function parseScenario(q) {
  const lower = String(q || '').toLowerCase().replace(/[’']/g, "'");
  const found = {};                                               // first mention of a key wins
  const set = (key, v) => { if (!(key in found) && Number.isFinite(v)) found[key] = Math.round(v * 1e6) / 1e6; };

  // numbers with optional unit / currency prefix
  const re = /(rs\.?\s*|₹\s*|inr\s*)?(\d{1,3}(?:,\d{2,3})+|\d+(?:\.\d+)?)\s*(%|percent\b|per cent\b|k\b|thousand\b|lakhs?\b|million\b|rupees?\b|rs\b)?/g;
  const ms = [...lower.matchAll(re)];
  const CONJ = /\b(?:and|but|while|plus|whereas)\b|[,;]/;
  for (let i = 0; i < ms.length; i++) {
    const m = ms[i];
    const [, pre, num, unit] = m;
    const start = m.index, end = start + m[0].length;
    // narrow context = this number's own clause; wide context = fallback for short sentences
    const prevEnd = i > 0 ? ms[i - 1].index + ms[i - 1][0].length : 0, nextStart = i + 1 < ms.length ? ms[i + 1].index : lower.length;
    const left = lower.slice(Math.max(prevEnd, start - 60), start).split(CONJ).pop();
    const right = lower.slice(end, Math.min(nextStart, end + 48)).split(CONJ)[0];
    const narrow = `${left} ${m[0]} ${right}`;
    const wide = lower.slice(Math.max(0, start - 50), end + 42);
    const win = narrow;
    const v = toNum(num);
    if (!Number.isFinite(v)) continue;
    if (/^(%|percent|per cent)$/.test(unit || '')) {
      let best = null;
      for (const w of [narrow, wide]) {
        const sc = scorePercent(w);
        let bs = 2.4; best = null;
        for (const [k, x] of Object.entries(sc)) if (x > bs && !(k in found)) { bs = x; best = k; }
        if (best) break;
      }
      // volume growth ("volume grows by 50%")
      if (!best && has(/volume|clones|traffic|users|sign-?ups?|demand|requests|business/, win) && has(/grow|grows|rise|rises|increase|increases|jump|surge|more|up by|goes up/, win)) { set('volume', BRIEF_VOLUME * (1 + v / 100)); continue; }
      if (!best && has(/volume|clones|traffic|users|demand|requests/, win) && has(/fall|drop|shrink|decrease|decline|less|down by|goes down/, win)) { set('volume', BRIEF_VOLUME * (1 - v / 100)); continue; }
      if (best) set(best, v / 100);
    } else if (pre || /^(rupees?|rs)$/.test(unit || '')) {
      if (has(/check|per|cost|price|charge|vendor|fee|each|api/, win)) set('pfCost', v);
    } else if (unit) {
      const mult = /^k$|thousand/.test(unit) ? 1e3 : /lakh/.test(unit) ? 1e5 : /million/.test(unit) ? 1e6 : 1;
      if (mult > 1 && v * mult >= 1000) set('volume', v * mult);
    } else if (v >= 1000 && !/\b(19|20)\d\d\b/.test(num) ) {
      if (has(/clone|volume|user|month|request|sign|upload|traffic|attempt|customer|demand/, win)) set('volume', v);
    } else if (v >= 1000 && has(/clone|volume|per month|a month|users|requests/, win)) set('volume', v);
  }

  // words: double / triple / half  →  multiply the thing they are talking about
  const mult = /\b(doubles?|doubled|twice as (many|much)|2x|two times)\b/.exec(lower) ? 2
    : /\b(triples?|tripled|3x|three times)\b/.exec(lower) ? 3
    : /\b(halves|halve|halved|half as (many|much)|cut in half)\b/.exec(lower) ? 0.5
    : /\b(quadruples?|4x|four times)\b/.exec(lower) ? 4 : null;
  if (mult) {
    const at = lower.search(/\b(doubles?|doubled|twice|2x|two times|triples?|tripled|3x|three times|halves|halve|halved|half as|cut in half|quadruples?|4x|four times)\b/);
    const win = lower.slice(Math.max(0, at - 45), at + 55);
    const attackers = has(/attack|malicious|fraud|abus|misuse|scammer|bad (actor|clone|user)|criminal/, win);
    const cost = has(/price|cost|per check|check cost|vendor|fee|charge/, win) && !attackers;
    const vol = has(/volume|clones|traffic|users|sign-?ups?|requests|demand|business|growth|grow|customers|uploads|attempts/, win);
    if (attackers) set('maliciousRate', BRIEF_RATE * mult);
    else if (cost) set('pfCost', BRIEF_COST * mult);
    else if (vol || !Object.keys(found).length) set('volume', BRIEF_VOLUME * mult);
  }

  const parts = Object.entries(found).map(([key, value]) => ({ key, value }));
  if (!parts.length) return null;
  const s = sanitizeWhatIf(found);
  return { overrides: s.overrides, parts, clamped: s.clamped };
}

/** True when the wording asks for a hypothetical (so a stray number does not trigger the calculator). */
export const HYPOTHETICAL = /\bwhat if\b|\bwhat happens (if|when)\b|\bsuppose\b|\bassum(e|ing)\b|\bscenario\b|\bif (the |our |we |it |there |only |attackers? |consent |volume |cost |false |public )|\bdoubles?\b|\btriples?\b|\bhalves?\b|\bwere to\b|\brises? to\b|\bfalls? to\b|\bdrops? to\b|\bgoes (up|down) to\b|\bgrows? to\b|\binstead of\b|\bhow (many|much) .* (if|when|at)\b|\bwhat would\b|\bwhat will\b|\bset (it |them )?to\b/i;

/** Plain-language commentary on a what-if result: deterministic, no AI. */
export function explainWhatIf(ui, fmtLib) {
  const { overrides: o, scenario: s, base: b } = ui;
  const n = (x) => fmtLib.int(Number(x)), d1 = (x) => fmtLib.d1(Number(x)), rs = (x) => 'Rs ' + fmtLib.int(Number(x));
  const ch = (label, a, c, f) => (Math.abs(a - c) < 1e-9 ? null : `${label} **${f(c)}** (was ${f(a)})`);
  const lines = [
    ch('malicious clones a month', b.malicious_per_month, s.malicious_per_month, n),
    ch('genuine users lost at consent', b.genuine_lost_at_consent, s.genuine_lost_at_consent, n),
    ch('genuine users wrongly flagged', b.genuine_wrongly_flagged_public_figure, s.genuine_wrongly_flagged_public_figure, n),
    ch('public-figure check cost a month', b.public_figure_check_cost_rs_per_month, s.public_figure_check_cost_rs_per_month, rs),
    ch('malicious clones left after all three checks', b.malicious_remaining_after_text_check, s.malicious_remaining_after_text_check, d1),
  ].filter(Boolean);
  const notes = [];
  if (o.consentDrop !== undefined && o.consentDrop > 0.08) notes.push('Consent drop-off above **8%** is the policy\'s tripwire: redesign the consent step (languages, mobile, a shorter sentence) before loosening it [S28].');
  if (o.pfFalse !== undefined && o.pfFalse > 0.02) notes.push('False flags above **2%** is the policy\'s tripwire: retune the 0.80 threshold and add reviewers [S28].');
  if (o.preShare !== undefined && o.preShare < 1) notes.push('Lower pre-recorded share is an **assumption** of mine (the brief\'s 97% is for pre-recorded clips only), so more attackers get past consent [S29].');
  return { lines, notes };
}
