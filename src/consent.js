// Live-consent challenge demo: random single-use sentence, live microphone waveform,
// optional browser speech recognition to check the words, and a simulated audit-log entry.
const $ = (s, r = document) => r.querySelector(s);

const ADJ = ['silver', 'quiet', 'crimson', 'gentle', 'distant', 'golden', 'hollow', 'bright', 'velvet', 'ancient', 'swift', 'amber'];
const NOUN = ['lantern', 'compass', 'orchard', 'harbour', 'violin', 'meadow', 'bridge', 'window', 'mountain', 'garden', 'clock', 'river'];
const VERB = ['drifts', 'glows', 'waits', 'rises', 'wanders', 'sparkles', 'echoes', 'settles'];
const PREP = ['above', 'beside', 'beyond', 'under', 'across', 'behind'];
export const NUM = { seven: '7', twelve: '12', forty: '40', nine: '9', three: '3', sixty: '60', fifteen: '15', eighty: '80' };
const PLUR = ['rivers', 'hills', 'clouds', 'boats', 'doors', 'trees', 'stars', 'fields'];
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const LIMIT = 15;

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, '');

export function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

export function initConsent() {
  const elSentence = $('#cSentence'), elStatus = $('#cStatus'), elLog = $('#cLog'), elTimer = $('#cTimer'), elRing = $('#cRing');
  const btnStart = $('#cStart'), btnNew = $('#cNew'), btnSim = $('#cSim');
  const canvas = $('#cWave'), ctx = canvas.getContext('2d');
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

  let target = [], words = [], issued = new Date(), id = '', running = false;
  let stream, actx, analyser, data, rec, timerId, t0, matched = [], score = 0, level = 0, idleT = 0;

  const newSentence = () => {
    const num = pick(Object.keys(NUM));
    const text = `The ${pick(ADJ)} ${pick(NOUN)} ${pick(VERB)} ${pick(PREP)} ${num} ${pick(ADJ)} ${pick(PLUR)}.`;
    target = text.replace('.', '').split(' ');
    elSentence.innerHTML = target.map((w, i) => `<span class="w" data-i="${i}">${w}</span>`).join(' ') + '.';
    words = [...elSentence.querySelectorAll('.w')];
    matched = []; score = 0; issued = new Date();
    id = 'c_' + Math.random().toString(16).slice(2, 8);
    log('pending');
  };

  function log(result, extra = {}) {
    const row = (k, v, cls = 's') => `  <span class="k">"${k}"</span>: <span class="${cls}">${v}</span>`;
    const lines = [
      row('event', '"consent_challenge"'),
      row('challenge_id', `"${id}"`),
      row('sentence', `"${esc(target.join(' '))}."`),
      row('issued_at', `"${issued.toISOString()}"`),
      row('expires_in_s', '600', 'g'), row('single_use', 'true', 'g'),
      row('word_match', extra.score === undefined ? 'null' : `${Math.round(extra.score * 100)}`, 'g'),
      row('result', `"${result}"`, result === 'verified' ? 'g' : result === 'failed' ? 'r' : 's'),
      row('next_step', `"${esc(extra.next || 'awaiting speaker')}"`),
    ];
    elLog.innerHTML = '{\n' + lines.join(',\n') + '\n}';
  }

  function status(msg, cls = '') { elStatus.textContent = msg; elStatus.className = 'consent__status ' + cls; }

  // ── word matching (in-order, tolerant of 1 typo and digits for number words) ──
  function evaluate(transcript) {
    const heard = transcript.split(/\s+/).map(norm).filter(Boolean);
    let ptr = 0;
    matched = target.map((w) => {
      const tw = norm(w);
      for (let i = ptr; i < heard.length; i++) {
        const h = heard[i];
        if (h === tw || h === NUM[tw] || (tw.length > 3 && lev(h, tw) <= 1)) { ptr = i + 1; return true; }
      }
      return false;
    });
    words.forEach((el, i) => el.classList.toggle('ok', matched[i]));
    score = matched.filter(Boolean).length / target.length;
    return score;
  }

  // ── waveform ──
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) { canvas.width = w * dpr; canvas.height = h * dpr; }
  }
  function draw() {
    requestAnimationFrame(draw);
    resize();
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);
    const bars = 96, bw = W / bars;
    idleT += 0.03;
    let rms = 0;
    if (analyser) {
      analyser.getByteTimeDomainData(data);
      let s = 0;
      for (let i = 0; i < data.length; i++) { const v = (data[i] - 128) / 128; s += v * v; }
      rms = Math.sqrt(s / data.length);
    }
    level += (rms - level) * 0.25;
    const g = ctx.createLinearGradient(0, 0, W, 0);
    g.addColorStop(0, '#22d3ee'); g.addColorStop(0.5, '#818cf8'); g.addColorStop(1, '#f0abfc');
    ctx.fillStyle = g;
    for (let i = 0; i < bars; i++) {
      const idle = 0.06 + 0.05 * Math.sin(idleT + i * 0.25) * Math.sin(idleT * 0.7 + i * 0.07);
      let live = 0;
      if (analyser) {
        const idx = Math.floor((i / bars) * data.length);
        live = Math.abs((data[idx] - 128) / 128) * 2.4 + level * 1.3 * Math.abs(Math.sin(i * 0.4 + idleT * 3));
      }
      const h = Math.min(0.95, idle + live) * H;
      ctx.globalAlpha = running ? 0.95 : 0.55;
      ctx.beginPath();
      const x = i * bw + bw * 0.2, w = bw * 0.6, y = (H - h) / 2, r = Math.min(w / 2, h / 2);
      ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  requestAnimationFrame(draw);

  // ── lifecycle ──
  function cleanup() {
    running = false;
    clearInterval(timerId);
    try { rec && rec.stop(); } catch { /* noop */ }
    rec = null;
    if (stream) stream.getTracks().forEach((t) => t.stop());
    if (actx) actx.close().catch(() => {});
    stream = actx = analyser = null;
    btnStart.textContent = 'Start the challenge';
    elRing.style.setProperty('--p', 0);
    elTimer.textContent = LIMIT;
  }

  function finish(kind) {
    const sc = score;
    cleanup();
    if (kind === 'verified') {
      status(`Consent verified — you read ${Math.round(sc * 100)}% of the sentence correctly, live. A voice clone could now be created.`, 'ok');
      log('verified', { score: sc, next_step: 'run public-figure check → create clone' });
    } else if (kind === 'unverified') {
      status("Time's up. This browser can't check the words, so a real system would verify them server-side. Try 'Simulate a pass' to see the success path.", '');
      log('unverified', { score: undefined, next_step: 'server-side speech check (not available in this demo)' });
    } else {
      status(`Not matched (${Math.round(sc * 100)}%). A pre-recorded clip would have failed the same way — try again, reading clearly.`, 'bad');
      log('failed', { score: sc, next_step: 'new sentence issued; lock after 3 failures in 1 h' });
    }
  }

  async function start() {
    if (running) { finish(score >= 0.8 ? 'verified' : 'failed'); return; }
    if (!navigator.mediaDevices?.getUserMedia) {
      status("Microphone access isn't available here (try Chrome or Safari over localhost / file). You can still use 'Simulate a pass'.", 'bad');
      return;
    }
    status('Requesting microphone…');
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      status("Microphone blocked or unavailable. Allow it in your browser, or use 'Simulate a pass'.", 'bad');
      return;
    }
    actx = new (window.AudioContext || window.webkitAudioContext)();
    const src = actx.createMediaStreamSource(stream);
    analyser = actx.createAnalyser();
    analyser.fftSize = 1024;
    data = new Uint8Array(analyser.fftSize);
    src.connect(analyser);
    running = true;
    matched = []; score = 0;
    words.forEach((w) => w.classList.remove('ok'));
    btnStart.textContent = 'Stop';
    t0 = performance.now();
    log('listening');

    let srUsable = false;
    if (SR) {
      try {
        rec = new SR();
        rec.lang = 'en-IN'; rec.continuous = true; rec.interimResults = true;
        rec.onresult = (e) => {
          let tr = '';
          for (let i = 0; i < e.results.length; i++) tr += e.results[i][0].transcript + ' ';
          if (evaluate(tr) >= 0.8) finish('verified');
        };
        rec.onerror = (e) => {
          if (['not-allowed', 'service-not-allowed', 'network', 'audio-capture'].includes(e.error)) { srUsable = false; rec = null; }
        };
        rec.start();
        srUsable = true;
        status('Listening… read the sentence aloud.');
      } catch { srUsable = false; }
    }
    if (!srUsable) status('Listening to your microphone level… (this browser cannot check the words, so the waveform is the only live feedback).');

    timerId = setInterval(() => {
      const left = Math.max(0, LIMIT - (performance.now() - t0) / 1000);
      elTimer.textContent = Math.ceil(left);
      elRing.style.setProperty('--p', ((LIMIT - left) / LIMIT) * 100);
      if (left <= 0) finish(SR && rec ? (score >= 0.8 ? 'verified' : 'failed') : 'unverified');
    }, 100);
  }

  btnStart.addEventListener('click', start);
  btnNew.addEventListener('click', () => { cleanup(); newSentence(); status('New sentence issued. The old one is now invalid.'); });
  btnSim.addEventListener('click', () => {
    cleanup();
    let i = 0;
    status('Simulating a speaker reading the sentence…');
    const tick = setInterval(() => {
      if (i < words.length) { words[i].classList.add('ok'); matched[i] = true; i++; score = i / words.length; }
      else { clearInterval(tick); finish('verified'); }
    }, 190);
  });

  newSentence();
}
