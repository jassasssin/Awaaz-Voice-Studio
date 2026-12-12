// The {{token}} map used by every template (site, report, policy, study guide) and the FAQ generator.
// Single source of truth: src/model.js. Kept free of imports from src/kb.js so the FAQ can be generated first.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BRIEF, compute, fmt } from './src/model.js';

const here = path.dirname(fileURLToPath(import.meta.url));
// number of knowledge-base passages, counted from the source text (importing kb.js would be circular with the FAQ file)
const KB_COUNT = (fs.readFileSync(path.join(here, 'src/kb.js'), 'utf8').match(/^\s+id: 'S\d+'/gm) || []).length;

export const r = compute(BRIEF);
const sens = compute({ ...BRIEF, preShare: 0.7 });
export const T = {
  volume: fmt.int(BRIEF.volume),
  malicious: fmt.int(r.malicious), maliciousNum: String(Math.round(r.malicious)),
  genuine: fmt.int(r.genuine),
  consentLost: fmt.int(r.consentLost), consentLostNum: String(Math.round(r.consentLost)), consentLostAll: fmt.int(r.consentLostAll),
  pfWrong: fmt.int(r.pfWrong), pfWrongD1: fmt.d1(r.pfWrong), pfWrongAll: fmt.int(r.pfWrongAll),
  pfCost: fmt.rs(r.pfCostMonth), pfCostNum: String(Math.round(r.pfCostMonth)), pfCostNumFmt: fmt.int(r.pfCostMonth), pfCostYear: fmt.rs(r.pfCostYear),
  userHours: fmt.int(r.consentUserHours),
  genuinePerBlocked: fmt.d1(r.genuinePerBlocked),
  consentBlocked: fmt.int(r.consentBlocked),
  afterConsent: fmt.d1(r.afterConsent), afterPF: fmt.d1(r.afterPF), afterText: fmt.d1(r.afterText),
  stopPF: fmt.d1(r.stopped.pf), stopText: fmt.d1(r.stopped.text),
  pfTrue: fmt.d1(r.pfTrue),
  pfPrecision: fmt.pct(r.pfPrecision, 1),
  reviewPerDay: fmt.int(r.reviewPerDay), reviewHours: fmt.int(r.reviewHours), pfFlags: fmt.int(r.pfFlags),
  textFP: fmt.int(r.textFP), textPrecision: fmt.pct(r.textPrecision, 0),
  wmMiss: fmt.pct(r.wmPhoneMiss, 0), wmMp3Miss: fmt.pct(r.wmMp3Miss, 0),
  takedownCut: fmt.pct(r.takedownCut, 0), takedownSpeedup: fmt.int(r.takedownSpeedup),
  sensStopped: fmt.int(sens.stopped.consent), sensAfterConsent: fmt.int(sens.afterConsent), sensAfter: fmt.int(sens.afterText),
  pfCostPerCatch: fmt.rs(r.pfCostPerCatch),
  totalAffected: fmt.int(r.totalGenuineAffected),
  stoppedAll: fmt.int(r.malicious - r.afterText),
  overallRatio: fmt.d1(r.totalGenuineAffected / (r.malicious - r.afterText)),
  affectedShare: fmt.pct(r.totalGenuineAffected / r.genuine, 1),
};
// extra figures for the viva study guide (worked examples are computed, never typed by hand)
const sc = (o) => compute({ ...BRIEF, ...o });
const P1 = sc({ volume: 30000 }), P2 = sc({ consentDrop: 0.04 }), P3 = sc({ preShare: 0.7 }), P4 = sc({ pfRecall: 0.95, pfFalse: 0.03 }),
      P5 = sc({ volume: 50000, pfCost: 0.5 }), P8 = sc({ consentDrop: 0.10 });
Object.assign(T, {
  kbCount: String(KB_COUNT), hoursNow: fmt.int(r.hoursNow), textTP: fmt.d1(r.textTP), reviewPerDayD1: fmt.d1(r.reviewPerDay), pfFlagsD1: fmt.d1(r.pfFlags),
  consentSaved: fmt.int(r.consentLost - P2.consentLost),
  pr1Mal: fmt.int(P1.malicious), pr1Genuine: fmt.int(P1.genuine), pr1Lost: fmt.int(P1.consentLost), pr1Wrong: fmt.d2(P1.pfWrong), pr1WrongInt: fmt.int(P1.pfWrong), pr1Cost: fmt.rs(P1.pfCostMonth),
  pr2Lost: fmt.int(P2.consentLost), pr2Saved: fmt.int(r.consentLost - P2.consentLost),
  pr3Blocked: fmt.d1(P3.malicious * 0.7 * BRIEF.consentBlock), pr3AfterConsent: fmt.d1(P3.afterConsent), pr3AfterPF: fmt.d1(P3.afterPF), pr3Final: fmt.d1(P3.afterText),
  pr4Wrong: fmt.int(P4.pfWrong), pr4True: fmt.d1(P4.pfTrue), pr4Flags: fmt.d1(P4.pfFlags), pr4Prec: fmt.pct(P4.pfPrecision, 1), pr4ExtraWrong: fmt.int(P4.pfWrong - r.pfWrong), pr4ExtraTrue: fmt.d1(P4.pfTrue - r.pfTrue),
  pr5Cost: fmt.rs(P5.pfCostMonth), pr5CostYear: fmt.rs(P5.pfCostYear), pr5Mal: fmt.int(P5.malicious),
  pr8Lost: fmt.int(P8.consentLost), pr8MoreLost: fmt.int(P8.consentLost - r.consentLost),
});
// what-if lookup table for the viva study guide: every row comes from compute(), nothing typed by hand
const wi = (label, o) => { const x = sc(o); return `<tr><td>${label}</td><td class="num">${fmt.int(x.malicious)}</td><td class="num">${fmt.int(x.consentLost)}</td><td class="num">${fmt.int(x.pfWrong)}</td><td class="num">${fmt.rs(x.pfCostMonth)}</td><td class="num">${fmt.d1(x.afterText)}</td></tr>`; };
T.whatIfTable = [
  wi('The brief (base case)', {}),
  wi('Volume grows to 30,000 a month', { volume: 30000 }),
  wi('Volume 50,000 and Rs 0.50 a check', { volume: 50000, pfCost: 0.5 }),
  wi('Attackers double (1% malicious)', { maliciousRate: 0.01 }),
  wi('Better consent screen: 4% drop-off', { consentDrop: 0.04 }),
  wi('Consent drop-off 10% (above the 8% tripwire)', { consentDrop: 0.10 }),
  wi('Only 70% of attackers use a recording', { preShare: 0.7 }),
  wi('Public-figure model: 95% recall, 3% false flags', { pfRecall: 0.95, pfFalse: 0.03 }),
].join('\n');
export const fill = (s) => s.replace(/\{\{(\w+)\}\}/g, (_, k) => {
  if (!(k in T)) throw new Error(`Unknown token {{${k}}}`);
  return T[k];
});

