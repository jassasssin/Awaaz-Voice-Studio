// ─────────────────────────────────────────────────────────────────────────────
//  Awaaz Voice Studio — knowledge base for the "Ask the Responsible-AI lead"
//  assistant. One source of truth, used in two places:
//    • the browser bundle  → offline retrieval ("local mode", no LLM, no network)
//    • server/agent.mjs    → retrieval: the best passages go to Claude with each question; the system prompt carries only a source index
//  Every number is computed from model.js, so the assistant can never disagree
//  with the site or the PDFs.  Pure module: no DOM, no Node APIs.
// ─────────────────────────────────────────────────────────────────────────────
import { BRIEF, compute, fmt } from './model.js';
import { FAQ, GLOSSARY } from './faq.generated.js';

const r = compute(BRIEF);
const n = fmt.int;

/** @typedef {{id:string,title:string,section:string,q:string[],text:string}} Passage */

/** @type {Passage[]} */
export const KB = [
  {
    id: 'S1', title: 'What this project is', section: 'top',
    q: ['what is this project about', 'what is awaaz', 'explain the case', 'summary', 'overview', 'who am i in this scenario'],
    text:
`Awaaz Voice Studio clones a voice from 30 seconds of audio for audiobook narrators and ad agencies. It has had two incidents: a politician's fake audio clip and a finance head's cloned voice used in a scam call. The reader plays the responsible-AI lead briefing the founders (Case 109, "Safeguards for a Voice-Cloning Product: Consent, Watermarking and Misuse Detection", CO4, course "LLMs, RAG & Agentic AI"). The project analyses the harms (129.1), computes misuse, friction and cost (129.2), shows the limits of watermarking (129.3), gives a one-page safeguards policy (129.4) and answers whether instant cloning is responsible (129.5). Headline answer: yes to voice cloning, no to cloning that is instant, anonymous, unlabelled and unaccountable.`,
  },
  {
    id: 'S2', title: 'Table 129.1 — the current flow and its gaps', section: 'brief',
    q: ['what are the gaps', 'current flow', 'what is wrong today', 'table 129.1', 'upload clone generate output abuse reports', 'is any audio accepted at upload', 'does the upload step check the audio', 'what happens at the upload step before cloning', 'any audio file accepted'],
    text:
`Today's five-step flow and its gaps: (1) Upload — any audio is accepted, so there is no proof the speaker agrees. (2) Clone — instant, so there is no check against well-known voices. (3) Generate — any text, so there are no content checks. (4) Output — an MP3 with no watermark or provenance. (5) Abuse reports — an email inbox with a ${BRIEF.takedownDaysNow}-day average response, which is too slow. Each gap has a matching control: live consent, public-figure check, text check, watermark plus labels, and a 24-hour takedown with a reporting channel (the last is a policy fix, not a trial control).`,
  },
  {
    id: 'S3', title: 'Table 129.2 — what the trial measured', section: 'brief',
    q: ['what are the controls', 'trial data', 'table 129.2', 'consent public figure watermark text check numbers', 'what does each control do'],
    text:
`Trial results per control. Live consent: blocks ${fmt.pct(BRIEF.consentBlock, 0)} of attempts that use pre-recorded clips, adds ${BRIEF.consentMinutes} minutes, and ${fmt.pct(BRIEF.consentDrop, 0)} of genuine users drop off. Public-figure check: catches ${fmt.pct(BRIEF.pfRecall, 0)} of public-figure clones, wrongly flags ${fmt.pct(BRIEF.pfFalse, 1)} of genuine users, costs Rs ${BRIEF.pfCost.toFixed(2)} per check, threshold ${BRIEF.pfThreshold.toFixed(2)}, ${n(BRIEF.pfListSize)} known voices. Audio watermark: detected in ${fmt.pct(BRIEF.wmMp3, 0)} of compressed MP3 files and ${fmt.pct(BRIEF.wmPhone, 0)} of audio played over phone lines, negligible cost. Text check: flags ${fmt.pct(BRIEF.textRecall, 0)} of scam scripts with ${fmt.pct(BRIEF.textFalse, 0)} false positives, small cost. Volume: ${n(BRIEF.volume)} new clones a month, about ${fmt.pct(BRIEF.maliciousRate, 1)} malicious.`,
  },
  {
    id: 'S4', title: 'Task 129.2(a) — malicious clones per month', section: 'numbers',
    q: ['how many malicious clones', '129.2 a', 'malicious per month', 'how many bad clones'],
    text:
`${n(BRIEF.volume)} clones a month × ${fmt.pct(BRIEF.maliciousRate, 1)} malicious = ${n(r.malicious)} malicious clones a month. The other ${n(r.genuine)} are genuine users, the 99.5% every safeguard must not punish.`,
  },
  {
    id: 'S5', title: 'Task 129.2(b) — genuine users lost and wrongly flagged', section: 'numbers',
    q: ['how many genuine users lost', '129.2 b', 'how many wrongly flagged', 'drop off', 'false positives users', 'friction numbers'],
    text:
`Genuine users lost to the consent step: ${fmt.pct(BRIEF.consentDrop, 0)} × ${n(r.genuine)} genuine users = ${n(r.consentLost)} a month (the textbook shortcut applies 6% to all ${n(BRIEF.volume)} and gives ${n(r.consentLostAll)}). Genuine users wrongly flagged by the public-figure check: ${fmt.pct(BRIEF.pfFalse, 1)} × ${n(r.genuine)} = ${fmt.d1(r.pfWrong)}, about ${n(r.pfWrong)} a month (all-${n(BRIEF.volume)} shortcut: ${n(r.pfWrongAll)}). Assumption: the rates apply to genuine users, so malicious clones are excluded. In total about ${n(r.totalGenuineAffected)} genuine users a month feel friction. Wrongly flagged users are held for human review, not banned.`,
  },
  {
    id: 'S6', title: 'Task 129.2(c) — monthly cost of the public-figure check', section: 'numbers',
    q: ['cost of public figure check', '129.2 c', 'how much does it cost', 'monthly cost', 'rupees'],
    text:
`The check runs on every clone attempt: ${n(BRIEF.volume)} × Rs ${BRIEF.pfCost.toFixed(2)} = Rs ${n(r.pfCostMonth)} a month, or Rs ${n(r.pfCostYear)} a year. That is Rs ${fmt.d1(r.pfCostPerCatch)} per genuine public-figure clone caught (${fmt.d1(r.pfTrue)} true catches a month). The watermark cost is negligible and the text check small, so this is the only cost the brief lets us quantify.`,
  },
  {
    id: 'S7', title: 'Friction versus misuse reduction', section: 'numbers',
    q: ['is the friction worth it', 'friction vs benefit', 'trade off', 'how many genuine users per blocked attacker', 'user hours', 'weigh friction against misuse'],
    text:
`Consent adds ${BRIEF.consentMinutes} minutes to every clone, about ${n(r.consentUserHours)} user-hours a month across ${n(BRIEF.volume)} clones. It stops ${n(r.consentBlocked)} malicious pre-recorded clones a month and loses ${n(r.consentLost)} genuine users, about ${fmt.d1(r.genuinePerBlocked)} genuine users per blocked attacker. The public-figure check flags about ${n(r.pfFlags)} clones a month of which only about ${fmt.pct(r.pfPrecision, 0)} are real public-figure clones, which is why flags go to human review (about ${fmt.d1(r.reviewPerDay)} a day, roughly ${n(r.reviewHours)} reviewer-hours a month at 10 minutes each, an assumption). The harm is asymmetric: friction is bounded and recoverable, a miss is not.`,
  },
  {
    id: 'S8', title: 'Residual risk after the three checks', section: 'numbers',
    q: ['how many malicious clones get through all the checks', 'how many get through', 'how many slip past the controls', 'residual risk', 'how effective are the controls together', 'waterfall', 'combined effect'],
    text:
`Starting from ${n(r.malicious)} malicious clones, the base case leaves ${fmt.d1(r.afterConsent)} after live consent, ${fmt.d1(r.afterPF)} after the public-figure check and ${fmt.d1(r.afterText)} after the text check, roughly one a month. This is an illustration, not a trial result. Assumptions beyond the brief: the controls act independently, every malicious attempt uses a pre-recorded clip, and half the malicious clones target a public figure and half use a scam script (a split inspired by the two incidents). Change those sliders in the lab and the waterfall updates.`,
  },
  {
    id: 'S9', title: 'Harm 1 — fraud by impersonation', section: 'harms',
    q: ['what are the harms', 'fraud by impersonation', 'scam call harm', '129.1 a', 'vishing'],
    text:
`A cloned voice defeats the oldest trust signal we have: "I know that voice." It is used for vishing, CEO or finance-head payment fraud, fake family emergencies and to fool voice-based identity checks. Awaaz incident: the scam call in a finance head's voice. Who is hurt: companies, families, older people, because money moves in minutes. High likelihood, high impact, hard to undo.`,
  },
  {
    id: 'S10', title: 'Harm 2 — political misinformation', section: 'harms',
    q: ['political misinformation', 'fake politician clip', 'election harm', 'liar\'s dividend'],
    text:
`A fabricated clip of a leader "admitting" something spreads faster than any correction, and the liar's dividend lets people dismiss real recordings as fake, so trust in audio evidence erodes. Awaaz incident: the politician's fake audio clip. Who is hurt: voters, the public record and the person impersonated. Controls aimed at it: the public-figure check with human review, labels, watermark and fast takedown.`,
  },
  {
    id: 'S11', title: 'Harm 3 — voice used without consent', section: 'harms',
    q: ['voice without consent', 'consent harm', 'biometric identity', 'narrator voice reused', 'harassment'],
    text:
`A voice is personal, biometric and part of a person's identity. A 30-second sample from a video is enough to put words in someone's mouth: harassment, defamation, abusive content, or a narrator's voice reused without pay. The Awaaz gap is "any audio file accepted", with no proof the speaker agrees. Related harms: non-consensual content, reputational damage and the loss of trust in genuine audio. Control: live consent plus owner revocation and signed licences for third-party voices.`,
  },
  {
    id: 'S12', title: 'Task 129.1(b) — the four responsible-AI principles', section: 'harms',
    q: ['what principles apply', 'responsible ai principles', '129.1 b', 'consent accountability transparency safety', 'which principle'],
    text:
`Consent: informed, specific, revocable permission from the voice's owner, given live and not implied by uploading a file (live consent challenge, revoke and delete, signed licences). Accountability: a named human owner and a traceable chain of who cloned what, when and for whom (verified professional accounts, audit logs, 24-hour takedown, a named Responsible-AI lead). Transparency: people can tell synthetic from real and are told honestly where safeguards fall short (audible labels, metadata, watermark with a public checker, publishing the 71% limit). Safety: prevent foreseeable harm and limit how far it travels (public-figure and text checks, rate limits, human review, red-teaming, a kill-switch). Mapping: consent does the heavy lifting against voice-without-consent, safety and accountability against fraud, safety and transparency against political misinformation.`,
  },
  {
    id: 'S13', title: 'Task 129.3(a) — what 71% means for scam calls', section: 'watermark',
    q: ['what does 71% mean', 'watermark phone line', '129.3 a', 'why watermark not enough', 'limits of watermark', 'does watermark stop scams'],
    text:
`Over phone lines the watermark is detected in only ${fmt.pct(BRIEF.wmPhone, 0)} of clips, so ${fmt.pct(r.wmPhoneMiss, 0)} (29 in every 100) watermarked scam clips are invisible to the detector, against ${fmt.pct(r.wmMp3Miss, 0)} for MP3. Narrow-band phone codecs strip the high-frequency signal the watermark relies on. More limits: detection is after the fact, because a live call is not paused to run a detector and the victim pays before anyone checks; it only marks Awaaz's own audio, so a scammer using another tool leaves no mark, and no watermark does not mean real; attackers can degrade it by re-recording, adding noise or changing speed. Conclusion: keep the watermark (cheap, useful for provenance and takedowns), state its limits openly, and never lean on it as the main defence against phone fraud.`,
  },
  {
    id: 'S14', title: 'Task 129.3(b) — measures needed outside the product', section: 'watermark',
    q: ['measures outside the product', '129.3 b', 'what else is needed', 'who else must act', 'defence in depth', 'telecom', 'regulators'],
    text:
`Defence in depth in four rings; Awaaz is only the innermost. (1) Inside the product: consent, public-figure and text checks, rate limits, watermark, labels, 24-hour takedown. (2) Inside companies and families: call-backs on a number you already hold, dual approval for payments, a family code word, never treating a voice as proof of identity, and bank or payee-change procedures that cannot be done by phone alone. (3) Telecoms and platforms: scam-call screening, synthetic-audio detection and labelling, fast takedown of reported fakes and shared abuse signals between speech vendors. (4) The public, regulators and law: awareness that a familiar voice is no longer proof, labelling rules, personality-rights and fraud law, and a place to report (the cybercrime portal and helpline 1930).`,
  },
  {
    id: 'S15', title: 'The call-back habit', section: 'watermark',
    q: ['what should a company do when it gets a call', 'call back habit', 'finance team defence', 'how do i verify a voice', 'second approver'],
    text:
`The cheapest defence there is: on an urgent voice request ("transfer now, it's me"), do not trust the voice (voice is not identity), hang up, call back on a number you already hold, require a second approver for payments (maker-checker), and only then release the payment.`,
  },
  {
    id: 'S16', title: 'Task 129.4 — the safeguards policy at a glance', section: 'policy',
    q: ['policy overview', '129.4', 'what is in the policy', 'one page policy', 'required elements', 'policy summary'],
    text:
`Policy AVS-RAI-01 is one A4 page with eight sections: (1) consent and public-figure screening of every clone; (2) identity verification for professional accounts; (3) rate limits and anomaly controls; (4) content checks on every generation; (5) audit logs; (6) labels and provenance on every output; (7) a reporting channel and 24-hour takedown; (8) enforcement, governance and review. It covers all six elements the brief requires: identity verification for professional accounts, rate limits, audit logs, a 24-hour takedown process, a reporting channel, and labels on generated audio. The Responsible-AI Lead owns it and holds a kill-switch. PDF: report/Awaaz_Safeguards_Policy_OnePage.pdf.`,
  },
  {
    id: 'S17', title: 'Policy §1 — live consent and public-figure screening', section: 'policy',
    q: ['how does live consent work', 'consent challenge', 'public figure check policy', 'what happens on a match', 'owner control', 'revoke voice'],
    text:
`Live consent: the speaker reads a random on-screen sentence (new each attempt, single-use, expires in 10 minutes); an uploaded or pre-recorded clip alone never creates a voice. Public-figure check: speaker-embedding similarity against ${n(BRIEF.pfListSize)} known voices; a score of ${BRIEF.pfThreshold.toFixed(2)} or more holds the clone for human review within 4 working hours. It is a hold, not a ban, because ${fmt.pct(BRIEF.pfFalse, 1)} of genuine users are wrongly flagged; release needs verified authorisation from that person; the list is refreshed monthly and before elections. Owner control: voice owners can view, revoke and delete their voice at any time and revoked voices stop generating within 24 hours. Nobody may clone another person's voice without that person's live consent or a signed licence.`,
  },
  {
    id: 'S18', title: 'Policy §2 — identity verification for professional accounts', section: 'policy',
    q: ['identity verification', 'professional accounts', 'who can clone other people\'s voices', 'verified professional', 'agency account requirements'],
    text:
`Agencies, narrators and any commercial, bulk or API use need a Verified Professional account: government ID plus a liveness check for individuals, or company registration plus an authorised signatory for businesses, plus a verified phone, e-mail and payment instrument. Cloning a third party's voice also needs an uploaded signed consent or licence linked to that voice, sampled for audit and renewed yearly. Unverified accounts may clone their own voice only, for personal use, with an audible label and the lowest limits.`,
  },
  {
    id: 'S19', title: 'Policy §3 — rate limits and anomaly controls', section: 'policy',
    q: ['rate limits', 'how many clones per day', 'limits per account', 'anomaly detection', 'lockout', 'trust ramp', 'daily and monthly clone limit', 'user already made clones today and wants another', 'character limit per day', 'many accounts on one device or card', 'failed consent attempts lock the account', 'higher limits for verified accounts'],
    text:
`Unverified accounts: 2 new clones a day, 10 a month, 20,000 characters a day. Verified Pro: 20 clones a day, 300 a month, 500,000 characters a day (higher on reviewed request). New voices run a 7-day trust ramp (30 audio-minutes a day at most). Three failed consent attempts in an hour trigger a 24-hour lock and review; one device or card across more than 3 accounts is held; API keys get quotas and anomaly alerts. Limits cap how much damage one bad account can do before review.`,
  },
  {
    id: 'S20', title: 'Policy §4 — content checks on every generation', section: 'policy',
    q: ['text check', 'content check policy', 'scam script screening', 'false positives text check', 'what happens when text is flagged'],
    text:
`Text is screened for impersonation ("this is your son / the CEO"), urgency and payment instructions (transfer, OTP, UPI or bank details). High-risk hits are held for review and the user is told why; medium-risk shows a warning. One automated flag never bans an account: the check catches ${fmt.pct(BRIEF.textRecall, 0)} of scam scripts but raises ${fmt.pct(BRIEF.textFalse, 0)} false positives, so a human decides and the user may appeal. Base-rate point: if only 0.5% of scripts are real scams, only about ${fmt.pct(r.textPrecision, 0)} of the text check's flags would be real scams, another reason to route flags to review.`,
  },
  {
    id: 'S21', title: 'Policy §5 — audit logs', section: 'policy',
    q: ['audit logs', 'what is logged', 'log retention', 'privacy of logs', 'dpdp'],
    text:
`An append-only, tamper-evident record of every clone and generation: account and verified-identity ID, consent clip and challenge sentence, similarity score and decision, device and IP, timestamp, text hash (full text if flagged), watermark ID and output hash. Kept 24 months (flagged cases until closed plus 24 months). Role-based access with every access logged; shared only with the voice owner, regulators or police under valid legal process; personal data handled under India's DPDP Act, 2023. The legal references are indicative and should be confirmed by counsel.`,
  },
  {
    id: 'S22', title: 'Policy §6 — labels and provenance on generated audio', section: 'policy',
    q: ['labels', 'how is generated audio labelled', 'provenance', 'watermark policy', 'disclosure', 'public checker'],
    text:
`Every output carries (a) an inaudible watermark, detected in ${fmt.pct(BRIEF.wmMp3, 0)} of compressed MP3 files but only ${fmt.pct(BRIEF.wmPhone, 0)} over phone lines, so no watermark does not mean authentic; (b) signed provenance metadata ("AI-generated with Awaaz Voice Studio" plus the watermark ID); (c) audible disclosure by default for unverified accounts and for ads, political and public content, while verified accounts may use on-screen or metadata disclosure only where context and law allow. Removing or masking labels breaches the terms, and a free public checker lets anyone test a clip.`,
  },
  {
    id: 'S23', title: 'Policy §7 — reporting channel and 24-hour takedown', section: 'policy',
    q: ['takedown process', 'how do i report abuse', '24 hour takedown', 'reporting channel', 'response time', 'trusted flagger'],
    text:
`Anyone can report through an in-app "Report this voice" button, a public web form, abuse@awaaz.example (an illustrative address) and a trusted-flagger channel for banks, election bodies and police. Service levels: auto-acknowledge within 1 hour, human triage within 4 hours, audio disabled and voice suspended within 24 hours; active scams and election content within 2 hours. The reporter is informed, the account holder may appeal within 7 days, and repeat offenders are permanently banned and referred to authorities (cybercrime.gov.in, helpline 1930). Today's ${BRIEF.takedownDaysNow}-day average (${n(r.hoursNow)} hours) becomes 24 hours, a cut of about ${fmt.pct(r.takedownCut, 0)}.`,
  },
  {
    id: 'S24', title: 'Policy §8 — enforcement, governance and KPIs', section: 'policy',
    q: ['governance', 'who owns the policy', 'kill switch', 'kpis', 'enforcement', 'red team'],
    text:
`The Responsible-AI Lead owns the policy and holds a kill-switch to pause cloning. Enforcement is graduated: warn, restrict, suspend, ban and refer. Monthly KPIs: malicious clones reaching output; takedowns within 24 hours (target 95% or more); consent drop-off (alert above 8%); false-flag rate (alert above 2%); review backlog. A quarterly red-team tests consent bypasses (live voice conversion, replay) and a short public transparency report is published. Honest limit: technical safeguards reduce misuse, they do not remove it.`,
  },
  {
    id: 'S25', title: 'Task 129.5 — the case for offering instant cloning', section: 'verdict',
    q: ['arguments for instant cloning', 'why offer instant cloning', 'case for', 'benefits of instant cloning', 'is it responsible to offer'],
    text:
`Real, legitimate value: audiobook narrators, ad agencies, dubbing into Indian languages and people who have lost their voice to illness; speed is the product. The abuse is rare: about ${fmt.pct(BRIEF.maliciousRate, 1)} of clones (${n(r.malicious)} of ${n(BRIEF.volume)}) are malicious, and heavy friction taxes the 99.5%. The capability already exists, since open-source cloning is a download away and refusing may push bad actors to tools with no watermark. Friction costs a start-up revenue before its funding round (${fmt.pct(BRIEF.consentDrop, 0)} drop-off at one step). Over-blocking is itself a harm: ${fmt.pct(BRIEF.pfFalse, 1)} of genuine users are wrongly flagged.`,
  },
  {
    id: 'S26', title: 'Task 129.5 — the case against offering it as-is', section: 'verdict',
    q: ['arguments against instant cloning', 'why not offer instant cloning', 'case against', 'risks of instant cloning', 'should we ban instant cloning'],
    text:
`Harm is asymmetric: inconvenience to a user is bounded and recoverable, while a fake clip can swing an election or empty an account and the victims never agreed to anything. It already happened twice, and "instant, anonymous, unverified, unlabelled" is exactly the set of gaps in Table 129.1 that both incidents used. The safeguards are cheap (Rs ${n(r.pfCostMonth)} a month plus 2 minutes per clone), so not paying is a choice, not a constraint. Detection later cannot be relied on, because the watermark misses ${fmt.pct(r.wmPhoneMiss, 0)} over phone lines. Real exposure: platform bans, personality-rights and fraud liability, and investors asking about safeguards before the round.`,
  },
  {
    id: 'S27', title: 'Task 129.5 — the recommendation', section: 'verdict',
    q: ['what do you recommend', 'recommendation', 'final answer', 'should awaaz offer instant cloning', 'is instant cloning responsible', 'tiers', 'verdict'],
    text:
`Yes to voice cloning; no to cloning that is instant, anonymous, unlabelled and unaccountable. Do not withdraw instant cloning, earn it: "instant" should mean seconds after a two-minute consent challenge, not no checks. Match friction to risk in tiers. Tier 0, stock and licensed voices: instant, no cloning, no new risk. Tier 1, clone your own voice: instant after live consent (about 2 minutes) plus an automatic public-figure check, with watermark, label and low limits. Tier 2, professional and third-party voices: verified identity, a signed licence per voice, audit logs and higher limits. Hold lane: a public-figure match of ${BRIEF.pfThreshold.toFixed(2)} or more gets human review within 4 hours and is released only with that person's authorisation. Why: friction is bounded and recoverable (${fmt.pct(BRIEF.consentDrop, 0)}, 2 minutes) while a miss is unbounded and irreversible for third parties; consent alone removes ${n(r.consentBlocked)} of ${n(r.malicious)} malicious pre-recorded clones; the next two checks cost Rs ${n(r.pfCostMonth)} a month; a ${fmt.pct(BRIEF.wmPhone, 0)} phone-line watermark means prevention at the front door is essential. Roll out as a 30-day pilot with the Responsible-AI lead holding a kill-switch.`,
  },
  {
    id: 'S28', title: 'Tripwires — what would change the recommendation', section: 'verdict',
    q: ['tripwires', 'what would change your mind', 'when would you reverse', 'risks to the recommendation', 'monitoring thresholds'],
    text:
`Drop-off above 8%: redesign the consent UX (languages, mobile, a shorter sentence) before loosening it. False flags above 2%: retune the ${BRIEF.pfThreshold.toFixed(2)} threshold and add reviewers. Consent bypassed by live voice conversion: stronger liveness, or restrict cloning to verified accounts. Takedowns slower than 24 hours: pause new professional sign-ups until fixed. Run a 30-day pilot on part of the traffic, compare drop-off and abuse, then go live.`,
  },
  {
    id: 'S29', title: 'Assumptions and limits of the analysis', section: 'deliverables',
    q: ['what are the assumptions', 'what is not from the brief', 'how reliable are the numbers', 'limitations', 'what did you assume'],
    text:
`From the brief: volume, malicious share, every trial rate, the Rs 0.30 cost, the 9-day response time. Assumptions beyond the brief, all clearly labelled and adjustable in the lab: rates apply to the ${n(r.genuine)} genuine users (the 20,000 shortcut is shown alongside); the public-figure check runs on all attempts; consent's 97% applies to pre-recorded attempts and the base case assumes all malicious attempts use one; the residual-risk waterfall assumes independent controls and a 50/50 public-figure/scam split; human review costs 10 minutes per held item and is shown as workload, not rupees. Trial effect sizes are taken at face value; legal references are indicative.`,
  },
  {
    id: 'S30', title: 'How this assistant works', section: 'top', prior: 0.65,
    q: ['how do you work', 'are you an ai', 'what model are you', 'how does this assistant work', 'can you make things up', 'are you using an api key', 'why does it say local mode', 'how do i turn on live ai'],
    text:
`This assistant answers only from this project's own knowledge base and its tools, and it has three modes. The two live modes are an agent with retrieval: live with an API key (the local server calls Claude) or live with your Claude Code login (no key needed; it uses that login with Claude's own built-in tools switched off). In both, every question first goes through a retrieval step, a keyword search (BM25, so lexical, not embeddings) over the project's numbered sources. Only the best-matching passages, plus a one-line index of every source, go to Claude along with your question. Claude can search again with its own query and can call four tools: what_if (the project's calculator, model.js), check_text (the Clone Studio's text check), evaluate_request (the written one-page policy run as code, gate by gate with its section numbers) and search_knowledge. It chooses which tools to use, within a fixed number of steps and with per-question call limits, and every retrieval and tool call is shown to you in the How I answered panel under the answer. Offline: no AI model and no server; it matches your question to the project's passages and ${FAQ.length} worked Q&A answers (typos, synonyms and follow-ups handled), shows the same retrieved-sources panel with scores, and runs what-if scenarios on the same calculator in the browser. In the live modes changed numbers are computed by the calculator, not guessed. To turn live mode on, double-click Start Awaaz Lab.command (opening index.html as a file always gives the offline mode). It never has access to any real voice, user or account data, and it will not help bypass the safeguards or clone a real person's voice.`,
  },
  {
    id: 'S31', title: 'Guide to the app: where to find things', section: 'top', prior: 0.65,
    q: ['how do i use this app', 'what can i do here', 'where do i start', 'where is the policy', 'where are the safeguards', 'where are the numbers', 'what is in the lab', 'tour of the site', 'sections of the website', 'features of the app', 'what is on this page', 'getting started'],
    text:
`The page runs top to bottom. Brief: the two incidents and the five gaps (Table 129.1). 129.1 Harms: the three harms and the four principles. 129.2 Numbers: the three answers, then the Impact lab, a 3D simulation of a month at Awaaz with a slider for every number and assumption, plus the residual-risk waterfall. Try it: the live-consent challenge, which you can speak or simulate. 129.3 Limits: what a 71% watermark detection rate means, and the four rings of defence. 129.4 Policy: the one-page safeguards policy (also a one-page PDF). 129.5 Verdict: the case for and against instant cloning, the tiered answer and its tripwires. Deliverables: the six-page report and the one-page policy. The safeguards themselves are written up in the policy (section 1 consent and public-figure screening, 2 identity verification, 3 rate limits, 4 content checks, 5 audit logs, 6 labels and provenance, 7 reporting and 24-hour takedown, 8 governance) and shown as gates in the Impact lab. The Clone Studio comes after Try it: it really clones your own voice on this computer. Things to try: press Launch a malicious clone in the lab, move the sliders, run the consent challenge, use the Clone Studio, or ask me a what-if question such as "what if volume doubles?".`,
  },
  {
    id: 'S32', title: 'The Clone Studio: really cloning a voice, behind the safeguards', section: 'studio', prior: 0.65,
    q: ['where do i upload a voice', 'where do we upload someones voice and make a clone', 'does the app really clone voices', 'can i clone my voice', 'clone studio', 'upload audio to clone', 'how does the cloning work', 'which model clones the voice', 'is the voice cloning real', 'upload a voice sample', 'is my audio uploaded anywhere', 'can i clone someone else', 'can i clone a celebrity', 'voice cloning feature', 'chatterbox', 'voice engine install', 'how is a clone made', 'text to speech in my voice', 'which model does the clone studio use', 'what model clones the voice', 'what ai model is used for the cloning', 'which open source model makes the clone', 'what technology clones the voice', 'what runs the cloning', 'second opinion from claude', 'can claude review my text', 'is my text sent to claude', 'ai second reviewer'],
    text:
`The Clone Studio section (after Try it) really clones a voice, on this computer, offline. It needs the local launcher (Start Awaaz Lab.command) and a one-time install of the voice engine (about 5 GB, from the launcher or by running bash voice/setup.sh); the engine lives in ~/.awaaz-voice, outside the project folder. The model is Chatterbox (Resemble AI, open source), which includes a Perth watermark. How it works: (1) upload or record 5 to 30 seconds of your own voice; (2) the app gives you a fresh single-use sentence, you read it aloud, and a speaker-recognition model must match your live voice to the sample (similarity at least 0.85, three tries, then the sample is locked); (3) type up to 300 characters, which a keyword text check allows, holds for review or blocks (scam, threat and election-misinformation patterns); (4) the clone is generated, the watermark is found again in the finished file, and a receipt labelled SYNTHETIC VOICE is written to an audit log that stores hashes and scores, never audio or text. Because the live voice must match the sample, a clip of a celebrity or a friend cannot be cloned. Limits, honestly: the public-figure check is not implemented (it needs a database of famous voices, and the studio says so); replaying a recording of the same person or live voice conversion can beat the voice match; the optional word check uses the browser's own speech recognition, so it is a demonstration rather than a security boundary; the thresholds were set with computer-generated test voices, not calibrated on real people; and the watermark result is not the brief's 71% figure. Audio stays on this computer, except when you tick the optional Chrome word check, where Chrome sends the clip to Google. Optional second opinion: with live AI on, a button under the text box asks Claude to review the typed text. Only that text is sent (never your voice), the keyword rules stay the authority, and Claude's opinion is advisory: it can add caution (for example a scam script the rules allow is escalated to a human) but can never lower a hold or a block, and it does not change what the Studio itself does. The script is treated as untrusted data and Claude's reply must be strict JSON or it is discarded.`,
  },
];

export const KB_BY_ID = Object.fromEntries(KB.map((p) => [p.id, p]));

/** The full base as text, for the model's system prompt. */
export function kbAsText() {
  return KB.map((p) => `[${p.id}] ${p.title} (site section #${p.section})\n${p.text}`).join('\n\n');
}

// ── Offline retrieval (local mode): small BM25-style scorer, no dependencies ──
const STOP = new Set('a an the and or of to in on for with is are was were be been it its this that these those do does did how what why when who which can could should would i we you your our my me us at by as from about into over than then so if not no yes any project app application site website page lab awaaz thing'.split(' '));   // last row: every passage is about this project, so these words carry no signal
// Light stemmer: applied identically to documents and queries, so only consistency matters.
for (const w of 'long take takes taken took get gets got give gives go goes going want wants need needs say says said thing things way ways kind kinds sort sorts lot lots really very just also still even ever one ones okay'.split(' ')) STOP.add(w);
const stem = (w) => {
  let t = w;
  if (t.length > 4) t = t.replace(/ies$/, 'y');
  if (t.length > 5) t = t.replace(/(ing|ed)$/, ''); else if (t.length > 4) t = t.replace(/ed$/, '');
  if (t.length > 4) t = t.replace(/(es|s)$/, '');
  if (t.length > 4) t = t.replace(/e$/, '');
  if (t.length > 5) t = t.replace(/ly$/, '');
  return t;
};
// contractions and chat shorthand → plain words ("whats the app about" == "what is the app about")
const CONTRACT = [
  [/\b(what|where|how|who|that|it|there|here|when|why)'?s\b/g, '$1 is'], [/\bdoesn'?t\b/g, 'does not'], [/\bdon'?t\b/g, 'do not'], [/\bdidn'?t\b/g, 'did not'],
  [/\bisn'?t\b/g, 'is not'], [/\baren'?t\b/g, 'are not'], [/\bcan'?t\b/g, 'cannot'], [/\bwon'?t\b/g, 'will not'], [/\bwouldn'?t\b/g, 'would not'],
  [/\bu\b/g, 'you'], [/\bur\b/g, 'your'], [/\bpls\b|\bplz\b/g, 'please'], [/\bwat\b|\bwht\b/g, 'what'], [/\bhw\b/g, 'how'], [/\babt\b/g, 'about'], [/\binfo\b/g, 'information'], [/\bapp'?s\b/g, 'app'], [/\bai's\b/g, 'ai'],
];
const norm = (s) => { let t = String(s).toLowerCase().replace(/[’`]/g, "'"); for (const [re, to] of CONTRACT) t = t.replace(re, to); return t; };
const tokens = (s) => (norm(s).match(/[a-z0-9.]+/g) || []).map((t) => t.replace(/\.+$/, '')).filter((t) => t && !STOP.has(t)).map(stem);

// words that mean roughly the same thing: used to widen a query (never to rewrite the documents)
const SYN_GROUPS = [
  'accountable accountability responsible responsibility liable liability',
  'cost price pricing expense expensive cheap rupee rupees money spend budget fee charge',
  'malicious attacker attackers fraudster scammer criminal abuse abuser misuse bad',
  'fake deepfake spoof forged impersonation impersonate fraud scam',
  'drop dropoff dropout churn abandon quit leave friction',
  'flag flagged false wrongly innocent mistaken',
  'law legal legally regulation regulator court liability dpdp',
  'phone call calls telephone landline mobile',
  'consent permission agree authorise authorize approve',
  'takedown remove removal report complaint',
  'verdict recommendation recommend conclusion decision',
  'policy rules rule guideline',
  'numbers calculation calculate compute maths math figures statistics stats',
  'harm danger dangerous risk threat damage',
  'assistant chatbot bot ai llm claude model gpt',
  'built build made develop developed technology tech stack framework',
  'outside external beyond telecom telecoms platform platforms awareness',
  'safeguard safeguards control controls measure measures protection protect defence defense mitigation',
  'watermark watermarking provenance label labelling',
  'public famous celebrity politician',
  'instant immediate quick fast',
  'simulator simulation particle',
  'verify verification identity kyc',
  'test tested testing verified evaluate evaluation',
  'limit limits limitation limitations weakness weaknesses',
];
const SYNMAP = new Map();
for (const g of SYN_GROUPS) { const ts = [...new Set(g.split(' ').map((w) => stem(w)))]; for (const t of ts) SYNMAP.set(t, [...new Set([...(SYNMAP.get(t) || []), ...ts.filter((x) => x !== t)])]); }

function lev(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i]; let min = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) cur[j] = Math.min(cur[j], prev[j - 2] + 1);   // swapped letters
      min = Math.min(min, cur[j]);
    }
    if (min > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}

/** An index over documents with {id,title,text,q?}. FAQ entries weigh their question more. */
function buildIndex(docs) {
  const D = docs.map((p) => {
    const faq = /^[QG]\d/.test(p.id);
    const body = tokens(p.text);
    const phrases = [p.title, ...(p.q || [])].map(tokens);
    const tf = new Map(), htf = new Map(), bg = new Set();
    body.forEach((t) => tf.set(t, (tf.get(t) || 0) + 1));
    phrases.forEach((ph) => { ph.forEach((t) => htf.set(t, (htf.get(t) || 0) + 1)); for (let i = 0; i + 1 < ph.length; i++) bg.add(ph[i] + ' ' + ph[i + 1]); });
    return { p, faq, len: body.length || 1, tf, htf, bg };
  });
  const avgLen = D.reduce((x, d) => x + d.len, 0) / D.length;
  const df = new Map();
  D.forEach((d) => new Set([...d.tf.keys(), ...d.htf.keys()]).forEach((t) => df.set(t, (df.get(t) || 0) + 1)));
  const idf = (t) => Math.log(1 + (D.length - (df.get(t) || 0) + 0.5) / ((df.get(t) || 0) + 0.5));
  return { D, avgLen, df, idf, unknownW: idf('\u0000never-seen') };
}
const PASSAGES = buildIndex(KB);
const EVERYTHING = buildIndex([...KB, ...FAQ, ...GLOSSARY]);

/** Typo repair (second pass only): "watermak" → "watermark". Needs ≥5 letters and the same first letter. */
function repair(ix, qt) {
  let fixed = 0;
  const out = qt.map((t) => {
    if (ix.df.has(t) || t.length < 5 || /\d/.test(t)) return t;
    const max = t.length <= 6 ? 1 : 2;
    let best = null, bd = max + 1, bdf = -1;
    for (const [v, f] of ix.df) {
      if (v[0] !== t[0]) continue;
      const d = lev(t, v, max);
      if (d < bd || (d === bd && f > bdf)) { best = v; bd = d; bdf = f; }
    }
    if (best && bd <= max) { fixed++; return best; }
    return t;
  });
  return { out, fixed };
}

/** Rank documents for a question. Returns [{p, score, cov}] best first. */
function search(ix, query, k = 3, fix = false) {
  let raw = tokens(query);
  if (fix) { const r2 = repair(ix, raw); if (!r2.fixed || r2.fixed > Math.max(1, Math.floor(raw.length / 2))) return []; raw = r2.out; }
  const uq = [...new Set(raw)];
  if (!uq.length) return [];
  const totalW = uq.reduce((x, t) => x + (ix.df.has(t) ? ix.idf(t) : ix.unknownW), 0);
  const exp = new Map();
  for (const t of uq) for (const x of SYNMAP.get(t) || []) if (!uq.includes(x)) exp.set(x, 0.45);
  const qbg = []; for (let i = 0; i + 1 < raw.length; i++) qbg.push(raw[i] + ' ' + raw[i + 1]);
  const k1 = 1.4, b = 0.75;
  const tag = String(query).toLowerCase().match(/129\.?\s*([1-5])\s*\(?([abc])?\)?/);
  const scored = ix.D.map((d) => {
    let s = 0, matched = 0;
    const add = (t, w, count) => {
      const f = d.tf.get(t) || 0, h = d.htf.get(t) || 0;
      if (!f && !h) return;
      const i = ix.idf(t);
      if (count) matched += i;
      if (f) s += w * i * ((f * (k1 + 1)) / (f + k1 * (1 - b + b * (d.len / ix.avgLen))));
      if (h) s += w * i * (d.faq ? 3.2 : 2.4) * Math.min(h, 2);          // title / sample-question hits weigh more
    };
    for (const t of uq) add(t, 1, true);
    for (const [t, w] of exp) add(t, w, false);
    let bgHits = 0; for (const g of qbg) if (d.bg.has(g)) bgHits++;
    s += Math.min(bgHits, 3) * 2.2;                                      // phrase matches ("public figure", "live consent")
    if (tag) {                                                           // exact task references are strong signals
      const t = `129.${tag[1]}` + (tag[2] ? `(${tag[2]})` : '');
      const title = d.p.title.toLowerCase();
      if (title.includes(t)) s += 6; else if (title.includes(`129.${tag[1]}`)) s += 3;
    }
    const cov = matched / totalW;
    return { p: d.p, score: s * (0.55 + 0.45 * cov) * (d.p.prior ?? 1), cov };       // prior < 1: app-guide passages must not outrank policy content on generic words like "clone"
  }).filter((x) => x.score > 0).sort((a, c) => c.score - a.score);
  return scored.slice(0, k);
}

// ── explicit intents: short questions carry almost no content words, so recognise them by shape ──
const GENERIC = new Set('project app application site website web webpage page lab tool studio awaaz voice thing case assignment demo product this here purpose overview summary explain explanation mean meaning tell describe description intro introduction goal aim objective basic basics general idea concept point work works do does doing use used using about topic briefly short simple simply plain word words please help start begin know learn understand teach show give want need like ok okay hello hi hey thanks thank made make built create created summarise summarize summarising summarizing recap recapping'.split(' '));
const CUE_ABOUT = /\b(what|explain|tell|describe|overview|summar\w*|about|intro\w*|purpose|goal|aim|mean|help|start|who|why|how)\b/;
const THING = '(app|application|site|website|web ?site|project|lab|page|tool|case|assignment|thing|product|demo|studio|awaaz|this)';
const ROUTES = [
  // the Clone Studio (really cloning a voice here). Narrow on purpose: "upload" and "clone" also appear in the case study's own five-step flow.
  ['studio', /\bclone studio\b|\bchatterbox\b|\bvoice engine\b|\bwhere\b.*\b(upload|uploading|record)\b.*\b(voice|audio|clip|sample)\b|\b(upload|uploading)\b.*\b(voice|audio|clip|sample)\b.*\bto clone\b|\b(can|could|may) (i|we|you|it)\b.*\b(clone|cloning)\b.*\b(my|own|someone'?s?|somebody'?s?|celebrity|famous|friend'?s?)\b.*\b(voice)\b|\b(does|do|is|can) (the|this) (app|project|site|website|lab)\b.*\b(really|actually|truly|even)?\b.*\bclone\b|\b(which|what)\b.*\b(model|engine|technology|library|software)\b.*\b(clone studio|voice cloning|cloning|clones the voice|makes? the (clone|voice)|generates? the (clone|voice))\b|\b(is|are) (my|the) (audio|voice|recording|sample)\b.*\b(uploaded|sent|stored|kept|leave)\b/i, 'S32'],
  ['howto', new RegExp(`\\bhow (do|can|should|would) (i|we|one) (use|start|begin|navigate|run|open|explore|try|play)|\\bhow to (use|start|run|open|navigate|explore)|\\bwhat can (i|we|you) (do|try|click)|\\bwhere (do|should|can) (i|we) (start|begin|click|look|go)|\\bgetting started|\\bwalk ?through|\\btour\\b|\\bguide me|\\bwhat (should|do) (i|we) (do|try|click|look at|see)|\\bhow does (this|the|it) ${THING}? ?work|\\bhow does (this|it) work|\\bwhat does (this|the) ${THING} (have|contain|include|show|offer)|\\bwhat('s| is) (in|on) (this|the) ${THING}|\\bfeatures?\\b|\\bsections?\\b of (the|this)|\\bwhere (is|are|can i find|do i find|would i find)\\b.*\\b(in|on) (the|this) ${THING}|\\bwhich (section|part|tab|page)|\\bhow do i (see|find|get to)`, 'i'), 'S31'],
  ['assistant', /^\W*(who|what) are you\b|\bhow do(es)? (you|this assistant|the assistant|this ai|the ai|this chat) work\b|\bare you (an? )?(ai|bot|llm|chatbot|human|real|claude|gpt)\b|\bwhich (ai )?model\b|\bwhat model\b|\bapi key\b|\blocal mode\b|\bno ai model\b|\blive (mode|ai|claude)\b|\bturn on (the )?(live|ai)|\buse (a real |an? )?(ai|llm|claude)\b|\bwhy .*(not|no) .*\bai\b/i, 'S30'],
  ['for', /\b(case|arguments?|reasons?|points?) (for|in favou?r of)\b|\bpros\b|\bbenefits? of (offering|instant)|\bwhy (offer|allow|should we offer)\b/i, 'S25'],
  ['against', /\b(case|arguments?|reasons?|points?) against\b|\bcons\b|\bwhy not (offer|allow)\b|\bwhy (ban|withdraw)\b/i, 'S26'],
  ['purpose', /\bwhy (was|is|did|do|does)\b.*\b(made|built|created|exist|needed|project|app|case|studio)\b|\bwhat (problem|is the problem|is the point|is the goal|are we solving|are you solving)\b|\bwhat is this (all )?for\b|\bwho (is|are) (this|it|the app|the project) for\b|\bwho (should|would|will) use\b/i, 'S1'],
];
const SMALL = [
  [/^\W*(hi+|hello+|hey+|hiya|yo|namaste|good (morning|afternoon|evening)|sup)\b[\s\S]{0,12}$/i, 'hello'],
  [/^\W*(thanks?|thank you|thx|ty|cool|great|nice|ok(ay)?|got it|awesome|perfect|good|wow|fine)\W*$/i, 'thanks'],
  [/^\W*(bye|goodbye|see you|cya)\W*$/i, 'bye'],
];

/** The explicit passage an intent points at, or null. */
function route(query) {
  const q = norm(query);
  for (const [, re, id] of ROUTES) if (re.test(q)) return id;
  const words = q.match(/[a-z0-9']+/g) || [];
  if (words.length && CUE_ABOUT.test(q)) {
    const content = words.filter((w) => !STOP.has(w) && !GENERIC.has(w) && !GENERIC.has(w.replace(/s$/, '')));
    if (!content.length) return 'S1';
  }
  return null;
}

/** Rank passages for a free-text question. Returns [{p, score}] best first. (Passages only.) */
export function retrieve(query, k = 3) {
  const id = route(query);
  if (id) {
    const first = KB_BY_ID[id];
    const rest = search(PASSAGES, id === 'S1' ? 'task 129 safeguards policy numbers verdict' : id === 'S31' ? 'policy numbers harms verdict' : 'project knowledge base', k + 1).filter((h) => h.p.id !== id);
    return [{ p: first, score: 20 }, ...rest].slice(0, k);
  }
  const a = search(PASSAGES, query, k);
  return CONFIDENT(a[0]) ? a : (search(PASSAGES, query, k, true).filter(Boolean).length ? search(PASSAGES, query, k, true) : a);
}

// ── RAG for the live assistant ──────────────────────────────────────────────
/** One line per source. The live model gets only the retrieved passages, so this index tells it what else exists (and can be searched for). */
export function sourceIndex() { return KB.map((p) => `[${p.id}] ${p.title}`).join('\n'); }

/** What to retrieve with: a short follow-up ("and why?") leans on the previous question, as the offline assistant does. */
export function retrievalQuery(history) {
  const users = (history || []).filter((m) => m.role === 'user');
  const q = String(users.at(-1)?.content || ''), prev = users.length > 1 ? String(users.at(-2).content || '') : '';
  const refers = /\b(it|its|that|those|these|them|they|why|more|else|example|examples|detail|details|elaborate|explain|again|also|so)\b/i.test(q) || /^\s*(and|but|then)\b/i.test(q);
  return prev && tokens(q).length <= 2 && refers ? `${prev} ${q}` : q;
}

/** Retrieval step: the best source passages for a question, with their scores. `routed` marks an intent match ("what is this app about"). */
export function retrieveSources(query, k = 5) {
  const routed = route(String(query || ''));
  return retrieve(query, k).map(({ p, score }) => ({ id: p.id, title: p.title, section: p.section, score: p.id === routed ? null : Math.round(score * 10) / 10, routed: p.id === routed, text: p.text }));
}

// confidence: a hit is shown as the answer only when it clearly matches; otherwise be honest
function CONFIDENT(h) { return !!h && ((h.score >= 4.5 && h.cov >= 0.5) || h.score >= 9); }

/** Pick the sentences of a long passage that best answer the question (extractive; no AI). */
export function focus(text, query, maxChars = 640) {
  if (text.length <= maxChars) return { text, trimmed: false };
  const sents = text.split(/(?<=[.!?])\s+(?=[A-Z(\[\d])/);
  const qt = new Set(tokens(query));
  const scored = sents.map((s, i) => ({ s, i, sc: tokens(s).reduce((x, t) => x + (qt.has(t) ? 1 : 0), 0) + (i === 0 ? 0.8 : 0) }));
  const pick = []; let len = 0;
  for (const c of [...scored].sort((a, b) => b.sc - a.sc)) {
    if (c.sc <= 0 && pick.length) break;
    if (len + c.s.length > maxChars && pick.length) continue;
    pick.push(c); len += c.s.length + 1;
    if (len >= maxChars) break;
  }
  const out = pick.sort((a, b) => a.i - b.i).map((c) => c.s).join(' ');
  return { text: out, trimmed: out.length < text.length - 20 };
}

export const ANY_BY_ID = Object.fromEntries([...KB, ...FAQ, ...GLOSSARY].map((p) => [p.id, p]));
export { FAQ, GLOSSARY };

const GREET = {
  hello: 'Hello! I\'m the Responsible-AI lead\'s assistant for this project. Ask me about the numbers, the harms, the watermark, the policy or the verdict, or try a what-if such as "what if volume doubles?".',
  thanks: 'You\'re welcome! Ask me anything else about the project, or try a what-if scenario.',
  bye: 'Goodbye! The sliders in the lab are fun to play with if you want to explore further.',
};

/**
 * The local (no-AI) assistant. Returns a structured answer the UI renders:
 *   { kind: 'chat'|'passage'|'faq'|'none', hit?, text, trimmed?, sources: [ids], related: [question strings] }
 * `prev` is the user's previous question, used for short follow-ups ("why?", "and the cost?").
 */
export function answerLocal(query, prev = '') {
  const q = String(query || '').trim();
  for (const [re, key] of SMALL) if (re.test(q)) return { kind: 'chat', text: GREET[key], sources: [], related: SUGGESTIONS.slice(0, 3), retrieved: [] };

  const routed = route(q);
  if (routed) {
    const hit = KB_BY_ID[routed];
    const rel = search(EVERYTHING, routed === 'S31' ? 'policy numbers harms' : q, 6).filter((h) => h.p.id !== routed && /^Q/.test(h.p.id)).slice(0, 3);
    return { kind: 'passage', hit, text: hit.text, trimmed: false, sources: [routed], related: rel.map((h) => h.p.title), retrieved: [{ id: routed, title: hit.title, score: null, routed: true }] };
  }

  // short follow-ups lean on the previous question
  let query2 = q;
  const contentTokens = tokens(q);
  if (prev && contentTokens.length <= 2 && /\b(it|that|this|those|them|why|how|more|else|example|detail|elaborate|explain|again|also|and)\b/i.test(q)) query2 = `${prev} ${q}`;

  let hits = search(EVERYTHING, query2, 8);
  if (!CONFIDENT(hits[0])) { const fixed = search(EVERYTHING, query2, 8, true); if (CONFIDENT(fixed[0])) hits = fixed; }
  const top = hits[0];
  const retrieved = hits.slice(0, 4).map((h) => ({ id: h.p.id, title: h.p.title, score: Math.round(h.score * 10) / 10 }));
  if (!CONFIDENT(top)) return { kind: 'none', text: '', sources: [], related: [], retrieved };

  const isS = (h) => /^S/.test(h.p.id);
  const passages = hits.filter(isS);
  const faqs = hits.filter((h) => /^Q/.test(h.p.id));
  // a passage is cited only if it is a real match (for a worked answer, nearly as strong as the answer itself)
  const cutoff = isS(top) ? 0 : top.score * 0.6;
  const src = [...new Set([(isS(top) ? top.p.id : null), ...passages.filter((h) => h.score >= cutoff && h.cov >= 0.5).map((h) => h.p.id)].filter(Boolean))].slice(0, 3);
  const relFloor = /^G/.test(top.p.id) ? 0.2 : 0.45;       // a bare definition: also offer the worked questions that use it
  const related = faqs.filter((h) => h.p.id !== top.p.id && h.score >= top.score * relFloor).slice(0, 3).map((h) => h.p.title);
  if (/^G/.test(top.p.id)) return { kind: 'faq', hit: top.p, text: `**${top.p.title}**: ${top.p.text}`, trimmed: false, sources: src, related, retrieved };
  if (/^Q/.test(top.p.id)) return { kind: 'faq', hit: top.p, text: top.p.text, trimmed: false, sources: src, related, retrieved };
  const f = focus(top.p.text, query2);
  return { kind: 'passage', hit: top.p, text: f.text, trimmed: f.trimmed, sources: src, related, retrieved };
}

/** Sample questions shown as chips in the panel. */
export const SUGGESTIONS = [
  'What is this app about?',
  'How many malicious clones get through all the checks?',
  'Why is a 71% watermark not enough for scam calls?',
  'Should Awaaz offer instant cloning?',
  'What if the volume doubles and consent drop-off hits 10%?',
  'Where are the safeguards in the app?',
];
