import { initHero } from './hero.js';
import { initFlow } from './flow.js';
import { initPage } from './page.js';
import { initLab } from './lab.js';
import { initConsent } from './consent.js';
import { initStudio } from './studio.js';
import { initAsk } from './ask.js';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const lowPower = (navigator.hardwareConcurrency || 8) <= 2;

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch { return false; }
}

const gl = hasWebGL();
if (!gl) document.documentElement.classList.add('no-webgl');

let hero = null;
if (gl) {
  try { hero = initHero(document.getElementById('bg3d'), { reduced, lowPower }); }
  catch (err) { console.error('Hero scene failed:', err); document.documentElement.classList.add('no-webgl'); }
}

// Lab: the calculator works with or without WebGL; the 3D flow is progressive enhancement.
const labApi = { handleEvent: () => {} };
let flow = { setParams() {}, setControls() {}, launchMalicious: () => false, resetStats() {}, getStats: () => ({}) };
if (gl) {
  try { flow = initFlow(document.getElementById('flowStage'), { reduced, onEvent: (e) => labApi.handleEvent(e) }); }
  catch (err) { console.error('Flow scene failed:', err); document.documentElement.classList.add('no-webgl'); }
}

initPage({ hero, reduced });
const lab = initLab({ flow });
Object.assign(labApi, lab);
initConsent();
const studio = initStudio();
const ask = initAsk({ lab, hero, reduced });

window.__awaaz = { ready: true, webgl: gl, flow, ask, studio };
