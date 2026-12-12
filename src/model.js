// ─────────────────────────────────────────────────────────────────────────────
//  Awaaz Voice Studio — calculation model (pure functions, no DOM).
//  Every default below is taken straight from the case brief (Tables 129.1/129.2
//  and the "Volume" line). Items marked ASSUMPTION are NOT in the brief; they are
//  exposed as sliders so the reader can see how sensitive the conclusions are.
// ─────────────────────────────────────────────────────────────────────────────

export const BRIEF = Object.freeze({
  // Volume (brief)
  volume: 20000,            // new voice clones per month
  maliciousRate: 0.005,     // ~0.5 % estimated malicious

  // Control 1 – live consent (brief)
  consentBlock: 0.97,       // blocks 97 % of attempts that use pre-recorded clips
  consentDrop: 0.06,        // 6 % of genuine users drop off
  consentMinutes: 2,        // adds 2 minutes

  // Control 2 – public-figure check (brief)
  pfRecall: 0.88,           // catches 88 % of public-figure clones
  pfFalse: 0.015,           // wrongly flags 1.5 % of genuine users
  pfCost: 0.30,             // Rs 0.30 per check
  pfThreshold: 0.80,        // cosine-similarity threshold
  pfListSize: 5000,         // known voices

  // Control 3 – audio watermark (brief)
  wmMp3: 0.96,              // detected in 96 % of compressed MP3 files
  wmPhone: 0.71,            // detected in 71 % of audio played over phone lines

  // Control 4 – text check (brief)
  textRecall: 0.79,         // flags 79 % of scam scripts
  textFalse: 0.02,          // 2 % false positives

  // Abuse reports (brief: 9 days average today) → policy target 24 h
  takedownDaysNow: 9,
  takedownHoursTarget: 24,

  // ── ASSUMPTIONS (not in the brief) ────────────────────────────────────────
  preShare: 1.0,            // share of malicious attempts that rely on a pre-recorded clip
  pfShare: 0.5,             // share of malicious clones that target a public figure
  scamShare: 0.5,           // share of malicious clones whose script is a scam / impersonation
  reviewMinutes: 10,        // human-review minutes per held item
  textPrevalence: 0.005,    // share of generated scripts that are real scams (base-rate demo)
});

const sum = (a) => a.reduce((x, y) => x + y, 0);

/** Core answers for Tasks 129.2(a)(b)(c) + friction / benefit derivations. */
export function compute(p = BRIEF) {
  const V = p.volume;
  const malicious = V * p.maliciousRate;                 // 129.2(a)
  const genuine = V - malicious;

  const consentLost = genuine * p.consentDrop;           // 129.2(b) – on genuine users
  const consentLostAll = V * p.consentDrop;              //   textbook variant: on all 20,000
  const pfWrong = genuine * p.pfFalse;                   // 129.2(b)
  const pfWrongAll = V * p.pfFalse;
  const pfCostMonth = V * p.pfCost;                      // 129.2(c)
  const pfCostYear = pfCostMonth * 12;

  // Friction (user time) and friction-per-harm-avoided
  const consentUserHours = (V * p.consentMinutes) / 60;
  const consentBlocked = malicious * p.preShare * p.consentBlock;
  const genuinePerBlocked = consentBlocked > 0 ? consentLost / consentBlocked : Infinity;

  // Layered residual risk for the malicious population (independence assumed)
  const afterConsent = malicious * (1 - p.preShare * p.consentBlock);
  const afterPF = afterConsent * (1 - p.pfShare * p.pfRecall);
  const afterText = afterPF * (1 - p.scamShare * p.textRecall);
  const stopped = {
    consent: malicious - afterConsent,
    pf: afterConsent - afterPF,
    text: afterPF - afterText,
  };

  // Public-figure check quality (base-rate view)
  const pfTrue = malicious * p.pfShare * p.pfRecall;
  const pfFlags = pfTrue + pfWrong;
  const pfPrecision = pfFlags > 0 ? pfTrue / pfFlags : 0;
  const pfCostPerCatch = pfTrue > 0 ? pfCostMonth / pfTrue : Infinity;
  const reviewPerDay = pfFlags / 30;
  const reviewHours = (pfFlags * p.reviewMinutes) / 60;

  // Text-check base-rate demo (per 10,000 generations)
  const textTP = 10000 * p.textPrevalence * p.textRecall;
  const textFP = 10000 * (1 - p.textPrevalence) * p.textFalse;
  const textPrecision = textTP / (textTP + textFP);

  // Watermark
  const wmPhoneMiss = 1 - p.wmPhone;
  const wmMp3Miss = 1 - p.wmMp3;

  // Takedown speed-up
  const hoursNow = p.takedownDaysNow * 24;
  const takedownSpeedup = hoursNow / p.takedownHoursTarget;
  const takedownCut = 1 - p.takedownHoursTarget / hoursNow;

  return {
    malicious, genuine,
    consentLost, consentLostAll, pfWrong, pfWrongAll, pfCostMonth, pfCostYear,
    consentUserHours, consentBlocked, genuinePerBlocked,
    afterConsent, afterPF, afterText, stopped,
    pfTrue, pfFlags, pfPrecision, pfCostPerCatch, reviewPerDay, reviewHours,
    textTP, textFP, textPrecision,
    wmPhoneMiss, wmMp3Miss,
    hoursNow, takedownSpeedup, takedownCut,
    totalGenuineAffected: consentLost + pfWrong,
  };
}

// ── Formatting helpers (Indian digit grouping, matching the brief's "Rs.") ──
const nf0 = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });
const nf1 = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 1, minimumFractionDigits: 1 });
const nf2 = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 });
export const fmt = {
  int: (n) => nf0.format(Math.round(n)),
  d1: (n) => nf1.format(n),
  d2: (n) => nf2.format(n),
  pct: (n, d = 0) => (n * 100).toFixed(d) + '%',
  rs: (n) => 'Rs ' + nf0.format(Math.round(n)),
  rs2: (n) => 'Rs ' + nf2.format(n),
};

export const _internal = { sum };
