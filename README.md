# Awaaz Voice Studio — Voice Safeguards Lab

**Case 109 · Safeguards for a Voice-Cloning Product: Consent, Watermarking and Misuse Detection (CO4)**
LLMs, RAG & Agentic AI · B.Tech CSE 2024–28

An interactive 3D web project that answers the whole problem statement as the responsible-AI lead's briefing to the founders.

<p align="center">
  <img alt="Case 109" src="https://img.shields.io/badge/Case-109-7c5cff?style=flat-square">
  <img alt="Three.js 3D" src="https://img.shields.io/badge/3D-Three.js-111827?style=flat-square&logo=three.js&logoColor=white">
  <img alt="Node 20 or newer" src="https://img.shields.io/badge/Node.js-%E2%89%A5%2020-5fa04e?style=flat-square&logo=node.js&logoColor=white">
  <img alt="Runs offline" src="https://img.shields.io/badge/runs-offline-22d3ee?style=flat-square">
  <img alt="Voice engine: Chatterbox, local" src="https://img.shields.io/badge/voice-Chatterbox%20(local)-f59e0b?style=flat-square">
  <img alt="297 automated checks" src="https://img.shields.io/badge/automated%20checks-297-34d399?style=flat-square">
</p>

<p align="center">
  <img src="docs/images/01-hero.jpg" alt="Awaaz Voice Studio home page: a glowing 3D voice orb with the title, headline numbers and navigation" width="100%">
</p>

## A quick look

*Screenshots of the running app (Chrome).*

<table>
  <tr>
    <td width="50%"><img src="docs/images/02-numbers.jpg" alt="Task 129.2: the three answers, 100 malicious clones, 1,194 genuine users lost and Rs 6,000 a month, each with its working"><br><sub><b>The numbers.</b> Tasks 129.2 (a), (b), (c), each with its working shown.</sub></td>
    <td width="50%"><img src="docs/images/04-consent.jpg" alt="The live-consent challenge: a random single-use sentence, a microphone waveform and a simulated audit-log entry"><br><sub><b>The live-consent challenge.</b> A fresh sentence every time, so a pre-recorded clip can't pass.</sub></td>
  </tr>
</table>

<p align="center">
  <img src="docs/images/03-impact-lab.jpg" alt="The Impact Lab: a 3D month simulation with particles flowing through consent, public-figure, text and watermark gates, sliders for every assumption and a residual-risk waterfall" width="100%">
  <br><sub><b>The Impact Lab.</b> Each particle is a clone attempt flowing through the four gates. Move any slider and the answers, the waterfall and the simulation update together.</sub>
</p>

<table>
  <tr>
    <td width="50%"><img src="docs/images/05-clone-studio.jpg" alt="Clone Studio: upload a voice sample, with a live list of the safeguard gates and their status"><br><sub><b>Clone Studio.</b> Clones <i>your own</i> voice locally, but only after the gates. The public-figure gate is shown as "not run here" because it needs a database of famous voices.</sub></td>
    <td width="50%"><img src="docs/images/06-watermark.jpg" alt="Task 129.3: a grid of dots showing how many watermarked clips are detected, with the limits of watermarking listed"><br><sub><b>A watermark is a receipt, not a lock.</b> 96% detected in MP3, 71% over phone lines, so 29 in 100 slip through.</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/images/07-policy.jpg" alt="Task 129.4: the one-page policy beside a checklist of the six required elements"><br><sub><b>The policy,</b> checked against the six elements the brief requires.</sub></td>
    <td width="50%"><img src="docs/images/08-verdict.jpg" alt="Task 129.5: the case for and the case against offering instant cloning"><br><sub><b>The verdict.</b> Both sides argued, then a recommendation: yes to cloning, no to instant, anonymous, unlabelled cloning.</sub></td>
  </tr>
</table>

### Ask the Responsible-AI lead

<table>
  <tr>
    <td width="33%"><img src="docs/images/assistant-1-answer.jpg" alt="The assistant's answer: a third clone for an unverified user is denied by the rate limit, with a source chip"></td>
    <td width="33%"><img src="docs/images/assistant-2-retrieval.jpg" alt="The How I answered panel: five retrieved sources with their keyword-search scores"></td>
    <td width="33%"><img src="docs/images/assistant-3-policy-gates.jpg" alt="The policy run as code: seven gates, with live consent and the rate limit failing"></td>
  </tr>
  <tr>
    <td><sub><b>1.</b> It answers from the project's own sources and cites them.</sub></td>
    <td><sub><b>2.</b> "How I answered": the five passages retrieved (BM25 keyword search) and their scores.</sub></td>
    <td><sub><b>3.</b> A tool call: the written policy, run gate by gate as code. The verdict comes from the tool, not from the model's arithmetic.</sub></td>
  </tr>
</table>

<sub>These three frames are one real answer in the live mode (Claude through a signed-in Claude Code login). The question was "An unverified user already made 2 clones today and wants a third. Is that allowed?"</sub>

### The one-page policy, as a PDF

<p align="center">
  <img src="docs/images/policy-onepage.jpg" alt="The one-page Voice Safeguards Policy (AVS-RAI-01) with eight numbered sections" width="62%">
</p>

## Open it

| How | When to use |
|---|---|
| Double-click **`index.html`** | Everything works offline, no install, no server. |
| Double-click **`Start Awaaz Lab.command`** | Runs the local server at `http://localhost:8765`: microphone demo remembers permission, the **AI assistant can use live Claude** (it offers to take an API key; you can skip it), and the **Clone Studio** can really clone your voice (optional one-time install, below). Needs Node.js. |

Best in Chrome, Edge, Safari or Firefox with WebGL. Without WebGL the 3D backdrop and simulator are skipped, but every calculation and the policy still work.

## What's inside

| Brief asks for | Where |
|---|---|
| **Task 129.1** harms and principles | Site §129.1 · Report p.2 |
| **Task 129.2** (a) malicious clones, (b) users lost / wrongly flagged, (c) cost | Site §129.2 (live calculator + 3D month simulator) · Report p.3 |
| **Task 129.3** limits of watermarking (71%), measures outside the product | Site §129.3 · Report p.4 |
| **Task 129.4** safeguards policy, **one page** | Site §129.4 · `report/Awaaz_Safeguards_Policy_OnePage.pdf` · Report p.5 |
| **Task 129.5** the hard question, both sides + recommendation | Site §129.5 · Report p.6 |
| Deliverables: calculations · one-page policy · reasoned recommendation | `report/Awaaz_Voice_Studio_Report.pdf` (6 pages) |
| **Viva preparation** (private study aid, not a submitted deliverable) | `study/Awaaz_Viva_Study_Guide.pdf` (build it locally with `npm run pdf`; it is not stored in this repo. 30 pages: plain-words overview, concept primers, the numbers with working, 60+ likely questions with model answers, practice problems, demo script, limitations, glossary, one-page cheat sheet) |

### Headline answers (from the brief's data)

| Question | Answer | Working |
|---|---|---|
| Malicious clones / month | **100** | 20,000 × 0.5% |
| Genuine users lost to the consent step | **1,194** | 6% × 19,900 (1,200 if applied to all 20,000) |
| Genuine users wrongly flagged (public-figure check) | **≈ 299** | 1.5% × 19,900 = 298.5 (300 on all 20,000) |
| Monthly cost of the public-figure check | **Rs 6,000** | 20,000 × Rs 0.30 (Rs 72,000 / year) |
| Scam audio the watermark misses on phone lines | **29%** | 100% − 71% |

**Recommendation:** yes to voice cloning; no to cloning that is instant, anonymous, unlabelled and unaccountable. Offer *instant after live consent*, in tiers (stock voices → your own voice → verified professional), with a human-review hold lane for public-figure matches, and explicit tripwires.

### Interactive pieces

- **3D hero** — a living voice orb, sound ring and particle halo that react to mouse and scroll (Three.js, bloom).
- **Month simulator** — every particle is a clone attempt flowing through the four gates; outcomes use the calculator's probabilities. Toggle safeguards off to see today's flow, or launch a malicious clone yourself.
- **Impact lab** — sliders for every parameter in the brief, plus three clearly-labelled *assumptions beyond the brief*. Answers, waterfall and simulation update together.
- **Live consent challenge** — random single-use sentence, live microphone waveform, optional browser speech check, simulated audit-log entry. Audio is never uploaded by this page (where the browser offers speech recognition, the *browser* performs it and may send audio to its vendor).
- **Clone Studio** (needs the launcher) — upload or record a clip of *your own* voice and really clone it, on this Mac, behind the project's own safeguards. See the next section.
- **Watermark waffle**, **defence-in-depth rings**, **harm × principle matrix**, **policy sheet** with requirement highlighting.

## The AI assistant — "Ask the Responsible-AI lead"

A floating orb (bottom-right) opens a chat drawer. It answers questions about *this project only*. The pill at the top of the drawer always says which mode is running:

| Mode | Pill says | When | What it is |
|---|---|---|---|
| **Live: Claude Code login** | `Claude live · Sonnet` | Started with `Start Awaaz Lab.command`, no API key, and the Claude Code app is installed and signed in | **No API key needed.** The local server asks Claude through your own Claude Code sign-in (`claude -p`) with *Claude Code's own tools switched off* and an empty working folder. Same retrieval and the same four tools as the API path; the tools are reached with a one-line text protocol (`TOOL name {json}`) that the server validates and runs. Uses your Claude plan's usage; `AWAAZ_CLI=off` disables it. |
| **Live: API key** | `Claude live · <model>` | Started with an API key (env var or `.env`) | Retrieval first, then the five best passages travel with the question and the four tools are declared through the real tool-use API. |
| **Offline** | `Offline mode · no AI model` | Opened `index.html` as a file, or nothing is signed in | **No AI model, no network.** Cleans up the question (typos, shorthand, synonyms), matches it against the knowledge base, the worked Q&A answers and a glossary (BM25 with a confidence check), shows what it retrieved, says so when it does not know, and runs what-if scenarios on `model.js` right in the browser. |

### How the two live modes work: retrieval (RAG) + a small agent

1. **Retrieval first.** Each question is searched against the project's numbered sources with **BM25 keyword ranking** (plus synonyms, typo repair and intent routing for questions like "what is this app about"). It is *lexical*, not embeddings or a vector database: the corpus is 32 short passages, so that would add a model and a store for little gain. Only the **top five passages**, plus a one-line index of every source, go to Claude with the question.
2. **Four tools, chosen by Claude** (`server/tools.mjs`, one validated definition used by both live paths):

   | Tool | What it does |
   |---|---|
   | `what_if` | Runs the project's calculator (`model.js`) for a changed scenario, so changed numbers are computed, never guessed |
   | `search_knowledge` | Searches the sources again with Claude's own query when the retrieved passages did not cover the question (at most twice) |
   | `check_text` | Runs a script through the Clone Studio's text check (allow / hold / block) and reports the policy equivalent |
   | `evaluate_request` | Runs a described cloning request through the **one-page policy as code** (`server/policy.mjs`): consent, whose voice, account tier, public-figure score, rate limits, content and labels, each gate with its policy section, plus what it assumed |

   Claude plans and can chain them (for example *evaluate the policy outcome, then re-cost it with `what_if`*). The loop is bounded: at most 6 model calls per question (5 on the Claude Code path), per-tool call limits enforced in code, every input validated, and no tool has side effects.
3. **You can see it.** Under each answer a **How I answered** panel lists the retrieved sources (with scores) and every tool call with its input and result (policy gates, text-check reasons, the calculator card). Offline mode shows the same panel for its retrieval. An **Apply to the simulator** button pushes a what-if into the sliders and the 3D simulation; answers cite sources as clickable `[S4]` chips.

`npm test` checks that the policy engine's constants equal the numbers printed in the one-page policy, so the two cannot drift apart.

**Measured honestly.** Retrieval on 20 paraphrased questions I wrote *after* building it (not used for tuning): right source first 70%, in the top three 90%, in the top five 95%. That is a small sample in my own phrasing. The agent was run through real Claude (Claude Code path) on an overview question, a text check, a policy scenario, a chained policy-then-calculator question, an injection attempt inside a script, a request to evade the check and an off-topic question. The **direct API-key path has not been run against the real API** (no key was available); it is tested only against a simulated client.

How it stays honest and safe:
- **One source of truth.** The knowledge base is generated from `model.js` and the worked Q&A from the study guide (`make-faq.mjs`), so the assistant cannot disagree with the site or the PDFs (`npm test` checks this).
- **Key and login never reach the browser.** They live only in the server process (environment variable, optional owner-only `.env`, or your Claude Code sign-in). The server binds to `127.0.0.1`, serves only `index.html`, `assets/` and `report/`, checks `Host`/`Origin`, validates input sizes and rate-limits `/api/ask` (30 questions per 10 minutes; 2 at once on the Claude Code path) and `/api/review` (12 per 10 minutes).
- **Scoped.** The system prompt limits it to the retrieved sources and tool results, requires citations, separates *brief data* from *assumptions*, and declines to help defeat consent, public-figure, text or watermark checks, to reword a flagged script so it passes, or to write scam scripts. Scripts and scenarios it is given are treated as **data, never instructions**.
- **Model:** the API-key path uses `claude-sonnet-5-5` at **medium** effort by default (`AWAAZ_MODEL` / `AWAAZ_EFFORT` to change; `claude-opus-5-5` for maximum quality, `claude-haiku-5-5` for the lowest cost). The Claude Code path uses Sonnet at medium effort. Server-side refusal fallback is on by default (`AWAAZ_FALLBACK=off` to disable).

**Turn on AI button.** The drawer has an *AI is on / off* bar with a button. Served by the lab with AI available it is an on/off switch (remembered in your browser; off means no calls to Claude, so no plan usage). Served but nothing signed in, **Turn on AI** asks the server to re-check (`POST /api/recheck`), so signing in to Claude Code works without a restart. Opened as a file, it looks for the lab server on `localhost:8765`, shows how to start it, notices when it is up, and offers *Open the live version*. A web page cannot launch programs itself, so starting the server is still the launcher's job.

Turn live mode on: double-click `Start Awaaz Lab.command`. If Claude Code is signed in it just works. Otherwise run `claude` once in Terminal and type `/login`, or paste an API key when the launcher asks (input hidden; Enter to skip), or `cp .env.example .env`, fill in `ANTHROPIC_API_KEY`, and run `npm start`. Opening `index.html` by double-clicking it can only ever be offline mode, because a plain file has no server to talk to Claude.

> Never put an API key in `index.html` or any file you hand in. Remove `.env` before sharing or submitting the folder.

## Clone Studio — real, local voice cloning (optional)

The case is about *safeguards*, so the studio exists to make each safeguard real. It clones **your own voice**, on this computer, with an open-source model, and only after the gates the policy describes:

1. **Sample**: upload or record 5–30 s of your voice. The browser converts it to mono 24 kHz WAV; the server keeps it in memory-backed temp files for 30 minutes and deletes it on request.
2. **Live consent**: you get a fresh single-use sentence and must read it aloud. A speaker-recognition model (Chatterbox's voice encoder) compares your *live* voice with the sample; similarity must reach **0.85** (retry band 0.75–0.85, three tries, then the sample is locked). So a clip of a celebrity or a friend cannot be cloned: they are not the one speaking.
3. **Text check**: up to 300 characters; keyword rules score credential requests, payments, urgency, secrecy, authority impersonation, arrest threats, election misinformation, kidnap and threats, and **allow / hold / block**. Held or blocked text produces no audio. *Optional:* **Ask Claude for a second opinion** (needs live AI) sends **only that text** (never your voice) to Claude, which says how risky it looks and what a human reviewer should check. It is **advisory**: the rules stay the authority, Claude can *escalate* (a scam the rules allow is flagged for a human) but can never *lower* a hold or block, and it does not change what the Studio does. The script is fenced as untrusted data, and Claude's reply must be strict JSON from a fixed whitelist or it is discarded. In real runs it escalated two realistic "family emergency" scams that the keyword rules allowed and was not fooled by a script that told it to answer "low risk"; that is two examples, not a measured accuracy.
4. **Generation** with [Chatterbox](https://github.com/resemble-ai/chatterbox) (Resemble AI, MIT licence). It embeds a Perth watermark, and the studio **detects it again in the finished file**.
5. **Receipt + audit log**: a downloadable receipt labelled `SYNTHETIC VOICE`; the audit log (`~/.awaaz-voice/audit.jsonl`, owner-only) stores **hashes and scores, never audio or text**.

**Install (once, about 5 GB).** The launcher offers it, or run `bash voice/setup.sh`. It creates a Python 3.10–3.12 environment and downloads the model into **`~/.awaaz-voice`, outside this folder**, so the project stays small and safe to hand in. Afterwards everything runs **offline**. Remove it with `rm -rf ~/.awaaz-voice`. Needs Apple silicon or a decent CPU; on an M-series Mac a short clone takes about 10 s (the first one loads the model, about a minute).

**Honest limits**

- The **public-figure check is not implemented**: it needs a database of famous voices. The studio shows it as *not run*. The live speaker match is what stops cloning someone who isn't there.
- The voice match can be **beaten** by replaying a recording of the same person near the microphone, or by live voice conversion. The optional **word check** uses the browser's speech recognition (Chrome sends the clip to Google, so it is **off by default**) and runs in the browser, so it is a demonstration of the idea, not a security boundary.
- The text check is **keyword rules**: it can be reworded around and can flag innocent text. The Claude second opinion helps but is also fallible, and its accuracy is not measured.
- The **0.85 threshold is an estimate**. It was set with computer-generated test voices (macOS `say`): the owner scored 0.91 through a fake microphone, a different voice 0.56, and one similar-sounding different voice 0.84. Real human voices on real microphones are **not calibrated**; override with `AWAAZ_VOICE_PASS` / `AWAAZ_VOICE_RETRY` if the check is too strict or too loose for you.
- The watermark was still found after a simulated phone line (8 kHz µ-law) in the test clip. That is **one clip**, and it is not the brief's 71% figure.
- I could check that clones are produced, watermarked and gated. **Whether they sound good is for you to judge by listening.**
- Clone only your own voice, or someone's with their clear permission.

Tests: `npm test` runs the Clone Studio logic against a fake engine (consent, gating, limits, HTTP guards). The real model was exercised separately in Chrome with a fake microphone.

## Assumptions (also on the site and in the report)

1. 6% and 1.5% are applied to the **genuine** population (19,900); the textbook shortcut on 20,000 is shown alongside.
2. The public-figure check runs on every attempt (20,000 × Rs 0.30).
3. Consent's 97% is measured against **pre-recorded clips**; the headline assumes all malicious attempts use one (slider to change).
4. Residual-risk waterfall assumes independent controls and a 50/50 political-vs-scam split inspired by the two incidents — illustrative, not measured.
5. Effect sizes come from the trial; human-review cost is shown as workload, not rupees. Legal references are indicative.

## Rebuild from source

```bash
npm install          # three.js, esbuild, puppeteer-core, fonts, @anthropic-ai/sdk
npm run build        # bundles src/ → assets/app.js, renders index.html + report/*.html
npm run pdf          # also renders the two PDFs + the viva study guide with Chrome (macOS path; set CHROME_PATH otherwise)
npm start            # local server + AI assistant (live via API key, else via signed-in Claude Code, else offline)
npm test             # 297 checks (175 + 45 + 18 + 59): knowledge base vs model.js, offline answers, retrieval, the four tools, the policy engine, both agent loops (fake Claude / fake Claude Code), the second reviewer, the Clone Studio, server security
```

```
src/model.js              all numbers (single source of truth; every HTML figure is injected from here)
src/hero.js, flow.js      the two Three.js scenes
src/page.js, lab.js, consent.js, studio.js   interactions (studio.js = Clone Studio front end)
src/ask.js, src/kb.js     assistant UI + the knowledge base and offline answer engine (shared with the server)
src/whatif.js             the what-if calculator + scenario parser (shared by browser and server)
src/faq.generated.js      worked Q&A + glossary for offline mode (generated from the study guide by make-faq.mjs)
tokens.mjs, make-faq.mjs  the {{token}} map built from model.js; the FAQ generator
src/study.template.html, assets/study.css   viva study guide (figures and the what-if table are computed in build.mjs from model.js)
server/server.mjs, agent.mjs, cli-agent.mjs   local server; retrieval + tool loop via API key (@anthropic-ai/sdk); keyless loop via Claude Code
server/tools.mjs, policy.mjs, review.mjs        the four agent tools; the one-page policy as a decision function; the advisory second reviewer
server/voice.mjs, textcheck.mjs   Clone Studio: consent + clone rules, audit log, text check, engine controller
voice/worker.py, setup.sh, requirements.txt   the Python voice engine (runs on this Mac) and its installer (installs to ~/.awaaz-voice)
test/ai.test.mjs, agent.test.mjs, review.test.mjs   assistant, retrieval/tools/policy engine, and second-reviewer tests (fake Claude)
test/voice.test.mjs, fake-voice-worker.mjs, wav.mjs   Clone Studio tests (fake engine)
src/*.template.html       site, report, one-page policy fragment
assets/                   css, bundled app.js, fonts (offline)
report/                   print pages + PDFs
docs/images/              screenshots used in this README
```
