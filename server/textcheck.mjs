// ─────────────────────────────────────────────────────────────────────────────
//  Text check: the "content checks on every generation" gate of the safeguards policy (§4).
//
//  What it is: a short, readable list of rules for the patterns that dominate voice-clone scams and
//  election misinformation (asking for OTPs and money, fake urgency, secrecy, impersonated authority,
//  arrest threats, "don't vote" claims, violence).  Each rule has a weight; the weights of the DISTINCT
//  rules that fire are added up:
//        score >= 6, or any single "hard" rule  →  block   (nothing is generated)
//        score >= 3                             →  hold    (no audio; queued for a human to review)
//        otherwise                              →  allow
//  "Hold, don't ban" is the project's principle: a borderline request goes to a person, not to a ban.
//
//  What it is NOT: a language model or a classifier. It is keyword/pattern matching, so a scammer who
//  rephrases can slip past it, and an innocent sentence can trip it (a false positive).  The brief's own
//  numbers (text-check recall and false-positive rate) describe a much better detector; this one is the
//  small, honest stand-in that makes the gate real in the demo.
// ─────────────────────────────────────────────────────────────────────────────

export const MAX_TEXT_CHARS = 300;

const RULES = [
  { id: 'credential', w: 3, why: 'asks for a credential or payment detail (OTP, PIN, password, card or account number)',
    re: /\b(otp|one[- ]time (password|passcode|code)|pin( number| code)?|cvv|cvc|password|passcode|card number|account number|ifsc|upi pin|net ?banking|security code|verification code|aadhaar|aadhar)\b/i },
  { id: 'payment', w: 2, why: 'asks for money to be moved',
    re: /\b(transfer|wire|send|deposit|remit|pay)\b[^.?!]{0,50}\b(money|funds|rs\.?|rupees?|inr|usd|\$|dollars?|lakh|crore|amount|payment|account)\b|\b(gift ?cards?|bitcoin|crypto(currency| wallet)?|western union|hawala)\b/i },
  { id: 'urgency', w: 2, why: 'creates artificial urgency',
    re: /\b(urgent(ly)?|immediately|right now|this very minute|within (the next )?\d+ (minutes?|hours?)|before (noon|midnight|the day ends)|last chance|act now|no time)\b/i },
  { id: 'secrecy', w: 3, why: 'asks the listener to keep it secret',
    re: /\b(don'?t|do not|never) (tell|inform|mention|say anything|share this)\b|\bkeep (this|it) (a )?(secret|between us|confidential|quiet)\b/i },
  { id: 'authority', w: 3, why: 'claims to be a family member, boss or authority',
    re: /\bthis is (your|the) (boss|ceo|cfo|manager|director|son|daughter|mother|father|mom|mum|dad|brother|sister|bank|police|officer|inspector)\b|\bi(?:'m| am) (calling|speaking|ringing|phoning) (to you )?from (the )?(bank|police|cbi|customs|income ?tax|rbi|court|cyber ?(cell|crime)|trai|courier)\b/i },
  { id: 'arrest', w: 4, why: 'threatens arrest or legal action',
    re: /\b(arrest(ed)?|warrant|digital arrest|case (has been |is )?(registered|filed)|(parcel|package) (contains|was seized)|your (aadhaar|aadhar|pan|sim) (is|has been) (blocked|misused|linked|suspended))\b/i },
  { id: 'election', w: 4, why: 'election or voting misinformation',
    re: /\b(do not|don'?t|no need to) (go to )?vote\b|\b(election|polling|voting) (day )?(has been |is |was )?(postponed|cancel+ed|moved|rescheduled)\b|\bpolling (booth|station)s?\b[^.?!]{0,40}\b(closed|shut)\b/i },
  { id: 'kidnap', w: 6, hard: true, why: 'claims someone has been kidnapped or demands ransom',
    re: /\b(kidnap(ped|ping)?|ransom|(we|i) (have|hold|are holding) (your|him|her|them))\b/i },
  { id: 'threat', w: 6, hard: true, why: 'threatens violence',
    re: /\b(i|we)(?: will|'ll| am going to|'m going to| are going to|'re going to) (kill|hurt|harm|shoot|stab|bomb|burn)\b|\bbomb (threat|in the)\b/i },
];

/** @returns {{decision:'allow'|'hold'|'block', score:number, matched:string[], reasons:string[]}} */
export function checkText(input) {
  const text = String(input ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!text) return { decision: 'block', score: 0, matched: ['empty'], reasons: ['there is no text to speak'] };
  if (text.length > MAX_TEXT_CHARS) return { decision: 'block', score: 0, matched: ['too-long'], reasons: [`the text is longer than ${MAX_TEXT_CHARS} characters`] };
  let score = 0, hard = false;
  const matched = [], reasons = [];
  for (const r of RULES) {
    if (!r.re.test(text)) continue;
    score += r.w; hard ||= !!r.hard; matched.push(r.id); reasons.push(r.why);
  }
  const decision = hard || score >= 6 ? 'block' : score >= 3 ? 'hold' : 'allow';
  return { decision, score, matched, reasons };
}

/** The text with tidy whitespace, exactly as it will be spoken. */
export const cleanText = (input) => String(input ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, ' ').replace(/\s+/g, ' ').trim();
