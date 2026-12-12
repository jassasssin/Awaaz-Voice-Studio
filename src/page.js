// Page-level behaviour: nav, scroll spy, reveal, tilt, gauges, count-ups, policy sheet, waffle.
import { fmt } from './model.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ease = (t) => 1 - Math.pow(1 - t, 3);

export function tween(el, to, format, dur = 900) {
  const from = el._v ?? 0;
  el._v = to;
  if (!isFinite(to)) { el.textContent = format(to); return; }
  const t0 = performance.now();
  cancelAnimationFrame(el._raf);
  const step = (now) => {
    const k = Math.min((now - t0) / dur, 1);
    el.textContent = format(from + (to - from) * ease(k));
    if (k < 1) el._raf = requestAnimationFrame(step);
  };
  el._raf = requestAnimationFrame(step);
}

export function initPage({ hero, reduced }) {
  const root = document.documentElement;

  // ── nav ──
  const nav = $('#navLinks'), toggle = $('#navToggle');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); } });

  // ── progress bar ──
  const bar = $('#progressBar');
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${h > 0 ? Math.min(window.scrollY / h, 1) : 0})`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ── scroll spy + 3D hue ──
  const links = new Map($$('[data-spy]').map((a) => [a.dataset.spy, a]));
  const sections = $$('section[id]');
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const id = en.target.id;
      links.forEach((a, k) => a.classList.toggle('is-active', k === id));
      if (hero && en.target.dataset.hue) hero.setHue(en.target.dataset.hue);
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => spy.observe(s));

  // ── reveal + stagger ──
  $$('.stagger').forEach((g) => [...g.children].forEach((c, i) => c.style.setProperty('--i', i)));
  const countups = new WeakSet();
  const animateGauge = (g) => {
    const v = parseFloat(g.dataset.value), v2 = parseFloat(g.dataset.value2);
    const fg = $$('.g-fg', g);
    if (fg[0]) fg[0].style.strokeDashoffset = 264 * (1 - v / 100);
    if (fg[1] && !isNaN(v2)) fg[1].style.strokeDashoffset = 195 * (1 - v2 / 100);
  };
  const run = (el) => {
    el.classList.add('in');
    $$('.gauge', el).concat(el.classList.contains('gauge') ? [el] : []).forEach(animateGauge);
    $$('[data-countup]', el).forEach((c) => {
      if (countups.has(c)) return;
      countups.add(c);
      tween(c, parseFloat(c.dataset.countup), (v) => fmt.int(v), 1500);
    });
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('.reveal').forEach((el) => io.observe(el));
  if (new URLSearchParams(location.search).get('reveal') === 'all') $$('.reveal').forEach(run);
  if (reduced) $$('.reveal').forEach(run);

  // ── tilt ──
  const fine = window.matchMedia('(pointer: fine)').matches;
  if (fine && !reduced) {
    const bindTilt = (el, max) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.classList.add('is-hover');
        el.style.setProperty('--ry', ((x - 0.5) * 2 * max).toFixed(2) + 'deg');
        el.style.setProperty('--rx', ((0.5 - y) * 2 * max).toFixed(2) + 'deg');
        el.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        el.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      });
      el.addEventListener('pointerleave', () => {
        el.classList.remove('is-hover');
        el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg');
      });
    };
    $$('.tilt').forEach((el) => bindTilt(el, 6));
    const ps = $('#policyStage');
    if (ps) bindTilt(ps, 2.2);
  }

  // ── policy sheet: scale to fit + requirement highlighting ──
  const stage = $('#policyStage'), scaleEl = $('#policyScale');
  if (stage && scaleEl) {
    const fit = () => {
      const s = stage.clientWidth / 794;
      scaleEl.style.transform = `scale(${s})`;
      stage.style.height = Math.round(1122 * s) + 'px';
    };
    new ResizeObserver(fit).observe(stage);
    fit();
    const secs = $$('.pol-sec', stage);
    const light = (req, on) => secs.forEach((s) => {
      if ((s.dataset.req || '').split(' ').includes(req)) s.classList.toggle('is-hot', on);
    });
    $$('#reqList li').forEach((li) => {
      const req = li.dataset.req;
      li.tabIndex = 0;
      li.addEventListener('mouseenter', () => { li.classList.add('is-on'); light(req, true); });
      li.addEventListener('mouseleave', () => { li.classList.remove('is-on'); light(req, false); });
      li.addEventListener('focus', () => { li.classList.add('is-on'); light(req, true); });
      li.addEventListener('blur', () => { li.classList.remove('is-on'); light(req, false); });
      li.addEventListener('click', () => {
        const on = !li.classList.contains('is-on');
        $$('#reqList li').forEach((x) => x.classList.remove('is-on'));
        secs.forEach((s) => s.classList.remove('is-hot'));
        if (on) { li.classList.add('is-on'); light(req, true); }
      });
    });
  }

  // ── watermark waffle ──
  const waffle = $('#waffle');
  if (waffle) {
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const order = Array.from({ length: 100 }, (_, i) => i).sort(() => rnd() - 0.5);
    const rank = new Array(100);
    order.forEach((cell, r) => (rank[cell] = r));
    const dots = Array.from({ length: 100 }, (_, i) => {
      const d = document.createElement('i');
      d.style.setProperty('--n', i);
      waffle.appendChild(d);
      return d;
    });
    const CH = {
      mp3: { det: 96, cap: 'Compressed MP3 downloads: the watermark survives in 96 of 100 clips. Good for provenance and investigations.' },
      phone: { det: 71, cap: 'Played over a phone line: only 71 of 100 are detected. 29 scam calls leave no detectable trace, and none of them can be stopped mid-call by a watermark.' },
      other: { det: 0, cap: 'Audio made with another tool or an open-source model carries no Awaaz watermark: nothing to detect. No watermark does not mean the voice is real.' },
    };
    const setCh = (k) => {
      const c = CH[k];
      dots.forEach((d, i) => d.classList.toggle('miss', rank[i] >= c.det));
      $('#wmDet').textContent = c.det;
      $('#wmMiss').textContent = 100 - c.det;
      $('#wmCaption').textContent = c.cap;
      $$('#wmSeg button').forEach((b) => b.classList.toggle('is-on', b.dataset.ch === k));
    };
    $$('#wmSeg button').forEach((b) => b.addEventListener('click', () => setCh(b.dataset.ch)));
    setCh('mp3');
  }
}
