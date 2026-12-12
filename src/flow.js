// ─────────────────────────────────────────────────────────────────────────────
//  "Month simulator": 3D particle pipeline. Every particle is a voice-clone
//  attempt travelling Upload → Live consent → Public-figure check → Text check →
//  Watermark + label → Output. Outcomes are drawn from the same probabilities the
//  calculator uses, so what you see is the maths made visible.
//    cyan = genuine clone   rose octahedron = malicious clone   amber = friction
// ─────────────────────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const rand = Math.random;
const C = {
  good: new THREE.Color('#67e8f9'),
  marked: new THREE.Color('#bbf7d0'),
  bad: new THREE.Color('#fb7185'),
  amber: new THREE.Color('#fbbf24'),
};

export function initFlow(stage, { reduced = false, onEvent = () => {} } = {}) {
  const canvas = stage.querySelector('canvas');
  const labelsEl = stage.querySelector('.flow-labels');

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const world = new THREE.Group();
  scene.add(world);
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);

  const controls = new OrbitControls(camera, canvas);
  controls.enableZoom = false;
  controls.enablePan = false;
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.rotateSpeed = 0.6;
  controls.minPolarAngle = 0.95;
  controls.maxPolarAngle = 1.7;
  controls.minAzimuthAngle = -0.8;
  controls.maxAzimuthAngle = 0.8;
  controls.target.set(0, 0.3, 0);
  if (window.matchMedia('(pointer: coarse)').matches) {
    controls.enabled = false;           // let touch users scroll the page
    canvas.style.touchAction = 'pan-y';
  }

  // ── parameters (kept in sync with the calculator) ──
  const P = {
    maliciousRate: 0.005, consentBlock: 0.97, consentDrop: 0.06, pfRecall: 0.88, pfFalse: 0.015,
    textRecall: 0.79, textFalse: 0.02, preShare: 1, pfShare: 0.5, scamShare: 0.5,
  };
  let controlsOn = true;
  let spawnRate = 30; // particles / second
  const pct = (x) => Math.round(x * 100) + '%';
  const pct1 = (x) => (x * 100).toFixed(1).replace(/\.0$/, '') + '%';

  // ── the pipeline curve ──
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-9.2, -0.9, 0.6), new THREE.Vector3(-6.2, 0.5, -0.6), new THREE.Vector3(-3.1, -0.3, 0.7),
    new THREE.Vector3(0, 0.7, -0.35), new THREE.Vector3(3.1, -0.4, 0.55), new THREE.Vector3(6.2, 0.55, -0.5),
    new THREE.Vector3(9.2, -0.35, 0.35),
  ], false, 'catmullrom', 0.5);
  const FR = 400;
  const frames = curve.computeFrenetFrames(FR, false);

  const tube = new THREE.Mesh(
    new THREE.TubeGeometry(curve, 140, 1.0, 14, false),
    new THREE.MeshBasicMaterial({ color: 0x818cf8, wireframe: true, transparent: true, opacity: 0.085, depthWrite: false })
  );
  const tubeShell = new THREE.Mesh(
    new THREE.TubeGeometry(curve, 60, 0.98, 20, false),
    new THREE.MeshBasicMaterial({ color: 0x6366f1, transparent: true, opacity: 0.045, side: THREE.BackSide, depthWrite: false })
  );
  world.add(tube, tubeShell);

  // floor grid for depth
  const grid = new THREE.GridHelper(36, 36, 0x4f46e5, 0x312e81);
  grid.position.y = -3.2;
  grid.material.transparent = true;
  grid.material.opacity = 0.28;
  world.add(grid);

  // ── gates ──
  const GATES = [
    { key: 'consent', t: 0.235, color: '#22d3ee', title: 'Live consent', sub: () => `blocks ${pct(P.consentBlock)} · ${pct1(P.consentDrop)} drop off` },
    { key: 'pf', t: 0.455, color: '#a78bfa', title: 'Public-figure check', sub: () => `catches ${pct(P.pfRecall)} · ${pct1(P.pfFalse)} false flags` },
    { key: 'text', t: 0.675, color: '#f0abfc', title: 'Text check', sub: () => `flags ${pct(P.textRecall)} · ${pct(P.textFalse)} false +` },
    { key: 'wm', t: 0.875, color: '#34d399', title: 'Watermark + label', sub: () => 'every output marked' },
  ];
  const upAxis = new THREE.Vector3(0, 0, 1);
  GATES.forEach((g, i) => {
    g.i = i;
    g.flash = 0;
    g.pos = curve.getPoint(g.t);
    const tan = curve.getTangent(g.t).normalize();
    const grp = new THREE.Group();
    grp.position.copy(g.pos);
    grp.quaternion.setFromUnitVectors(upAxis, tan);
    const col = new THREE.Color(g.color);
    const m = (o) => new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    g.torus = new THREE.Mesh(new THREE.TorusGeometry(1.38, 0.06, 14, 72), m(0.95));
    g.disc = new THREE.Mesh(new THREE.CircleGeometry(1.34, 48), m(0.07));
    g.halo = new THREE.Mesh(new THREE.RingGeometry(1.62, 1.68, 72), m(0.4));
    g.spin = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.022, 8, 80, Math.PI * 1.15), m(0.7));
    g.spin2 = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.014, 8, 80, Math.PI * 0.7), m(0.45));
    grp.add(g.torus, g.disc, g.halo, g.spin, g.spin2);
    g.group = grp;
    world.add(grp);

    const el = document.createElement('div');
    el.className = 'flow-label';
    el.style.setProperty('--gc', g.color);
    el.innerHTML = `<i>${i + 1}</i><b>${g.title}</b><span></span>`;
    labelsEl.appendChild(el);
    g.el = el;
    g.subEl = el.querySelector('span');
  });

  // start / output / review bin
  const startPos = curve.getPoint(0);
  const endPos = curve.getPoint(1);
  const endTan = curve.getTangent(1).normalize();
  const startRing = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.04, 10, 56), new THREE.MeshBasicMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending }));
  startRing.position.copy(startPos);
  startRing.quaternion.setFromUnitVectors(upAxis, curve.getTangent(0).normalize());
  world.add(startRing);

  const outNode = new THREE.Group();
  outNode.position.copy(endPos).addScaledVector(endTan, 0.9);
  const outCore = new THREE.Mesh(new THREE.IcosahedronGeometry(0.55, 1), new THREE.MeshBasicMaterial({ color: 0x34d399, wireframe: true, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending }));
  const outGlow = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 20), new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.25, blending: THREE.AdditiveBlending, depthWrite: false }));
  const outShock = new THREE.Mesh(new THREE.RingGeometry(0.6, 0.66, 56), new THREE.MeshBasicMaterial({ color: 0xfb7185, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false }));
  outNode.add(outCore, outGlow, outShock);
  world.add(outNode);

  const binPos = curve.getPoint(0.565).add(new THREE.Vector3(0, 4.5, -0.6));
  const bin = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.1, 1.3), new THREE.MeshBasicMaterial({ color: 0xfbbf24, wireframe: true, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending }));
  bin.position.copy(binPos);
  const binGlow = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.0, 1.2), new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.05, blending: THREE.AdditiveBlending, depthWrite: false }));
  binGlow.position.copy(binPos);
  world.add(bin, binGlow);
  let binFlash = 0, outFlash = 0, shock = 0;

  const mkLabel = (cls, html, pos) => {
    const el = document.createElement('div');
    el.className = 'flow-label flow-label--node ' + cls;
    el.innerHTML = html;
    labelsEl.appendChild(el);
    return { el, pos };
  };
  const nodeLabels = [
    mkLabel('', '<b>Upload a sample</b><span>30 s of audio</span>', startPos.clone().add(new THREE.Vector3(0, 1.9, 0))),
    mkLabel('', '<b>Output</b><span>MP3 · phone · web</span>', outNode.position.clone().add(new THREE.Vector3(0, 1.5, 0))),
    mkLabel('flow-label--amber', '<b>Human review</b><span>held, not banned</span>', binPos.clone().add(new THREE.Vector3(0, 1.0, 0))),
  ];

  // ── particles ──
  const POOL_GOOD = 520, POOL_BAD = 36;
  const gGeo = new THREE.SphereGeometry(0.075, 10, 8);
  const gHaloGeo = new THREE.SphereGeometry(0.17, 8, 6);
  const bGeo = new THREE.OctahedronGeometry(0.17, 0);
  const bHaloGeo = new THREE.SphereGeometry(0.34, 8, 6);
  const solid = new THREE.MeshBasicMaterial({});
  const haloMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false });
  const goodMesh = new THREE.InstancedMesh(gGeo, solid, POOL_GOOD);
  const goodHalo = new THREE.InstancedMesh(gHaloGeo, haloMat, POOL_GOOD);
  const badMesh = new THREE.InstancedMesh(bGeo, solid, POOL_BAD);
  const badHalo = new THREE.InstancedMesh(bHaloGeo, haloMat, POOL_BAD);
  [goodMesh, goodHalo, badMesh, badHalo].forEach((m) => {
    m.frustumCulled = false;
    for (let i = 0; i < m.count; i++) m.setColorAt(i, C.good);
    world.add(m);
  });

  const mkPool = (n, kind, mesh, halo) => Array.from({ length: n }, (_, i) => ({
    kind, idx: i, mesh, halo, active: false, t: 0, speed: 0, rad: 0, ang: 0, spin: 0, fate: null, state: 'run',
    timer: 0, pos: new THREE.Vector3(), from: new THREE.Vector3(), vy: 0, scale: 1, manual: false, color: C.good, marked: false,
  }));
  const goods = mkPool(POOL_GOOD, 'good', goodMesh, goodHalo);
  const bads = mkPool(POOL_BAD, 'bad', badMesh, badHalo);
  const dummy = new THREE.Object3D();
  const ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
  for (let i = 0; i < POOL_GOOD; i++) { goodMesh.setMatrixAt(i, ZERO); goodHalo.setMatrixAt(i, ZERO); }
  for (let i = 0; i < POOL_BAD; i++) { badMesh.setMatrixAt(i, ZERO); badHalo.setMatrixAt(i, ZERO); }

  // ── sparks ──
  const SP = 480;
  const sPos = new Float32Array(SP * 3), sCol = new Float32Array(SP * 3), sBase = new Float32Array(SP * 3), sVel = new Float32Array(SP * 3), sLife = new Float32Array(SP);
  let sHead = 0;
  const sGeo = new THREE.BufferGeometry();
  sGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
  sGeo.setAttribute('color', new THREE.BufferAttribute(sCol, 3));
  const sparks = new THREE.Points(sGeo, new THREE.PointsMaterial({ size: 0.13, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  sparks.frustumCulled = false;
  world.add(sparks);
  const tv = new THREE.Vector3();
  function burst(pos, color, n = 26, power = 1) {
    for (let k = 0; k < n; k++) {
      const j = sHead++ % SP;
      sPos[j * 3] = pos.x; sPos[j * 3 + 1] = pos.y; sPos[j * 3 + 2] = pos.z;
      tv.set(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize().multiplyScalar((1.2 + rand() * 2.6) * power);
      sVel[j * 3] = tv.x; sVel[j * 3 + 1] = tv.y; sVel[j * 3 + 2] = tv.z;
      sBase[j * 3] = color.r; sBase[j * 3 + 1] = color.g; sBase[j * 3 + 2] = color.b;
      sLife[j] = 1;
    }
  }

  // ── fate: drawn once at spawn from the calculator's probabilities ──
  function decideFate(kind) {
    if (!controlsOn) return { type: kind === 'bad' ? 'escape' : 'pass' };
    if (kind === 'good') {
      if (rand() < P.consentDrop) return { type: 'drop', gate: 0 };
      if (rand() < P.pfFalse) return { type: 'flag', gate: 1 };
      if (rand() < P.textFalse) return { type: 'flag', gate: 2 };
      return { type: 'pass' };
    }
    const pre = rand() < P.preShare, pf = rand() < P.pfShare, scam = rand() < P.scamShare;
    if (pre && rand() < P.consentBlock) return { type: 'block', gate: 0 };
    if (pf && rand() < P.pfRecall) return { type: 'block', gate: 1 };
    if (scam && rand() < P.textRecall) return { type: 'block', gate: 2 };
    return { type: 'escape' };
  }

  const stats = { goodOut: 0, goodDrop: 0, goodFlag: 0, badBlock: 0, badEscape: 0 };
  const emit = (e) => onEvent({ ...e, stats: { ...stats } });

  function spawn(kind, manual = false) {
    const pool = kind === 'good' ? goods : bads;
    const p = pool.find((q) => !q.active);
    if (!p) return false;
    p.active = true; p.t = 0; p.state = 'run'; p.manual = manual; p.marked = false;
    p.speed = (reduced ? 0.05 : 0.088) + rand() * 0.02;
    p.rad = Math.sqrt(rand()) * 0.72;
    p.ang = rand() * Math.PI * 2;
    p.spin = (rand() < 0.5 ? -1 : 1) * (0.8 + rand() * 1.8);
    p.fate = decideFate(kind);
    p.scale = manual ? 1.9 : 1;
    p.color = kind === 'good' ? C.good : C.bad;
    p.timer = 0;
    setColor(p, p.color);
    return true;
  }
  let colorDirty = false;
  function setColor(p, c) {
    p.color = c;
    p.mesh.setColorAt(p.idx, c);
    p.halo.setColorAt(p.idx, c);
    colorDirty = true;
  }
  function kill(p) {
    p.active = false;
    p.mesh.setMatrixAt(p.idx, ZERO);
    p.halo.setMatrixAt(p.idx, ZERO);
  }

  const nrm = new THREE.Vector3(), bnm = new THREE.Vector3();
  function placeOnCurve(p, time) {
    const u = Math.min(Math.max(p.t, 0), 1);
    const fi = Math.round(u * FR);
    curve.getPoint(u, p.pos);
    let rEff = p.rad;
    for (const g of GATES) { const d = (u - g.t) / 0.02; rEff *= 1 - 0.5 * Math.exp(-d * d); }
    const a = p.ang + time * p.spin;
    nrm.copy(frames.normals[fi]); bnm.copy(frames.binormals[fi]);
    p.pos.addScaledVector(nrm, Math.cos(a) * rEff).addScaledVector(bnm, Math.sin(a) * rEff);
  }

  const q0 = new THREE.Vector3(), q1 = new THREE.Vector3();
  function handleGate(p, g) {
    g.flash = Math.max(g.flash, 0.55);
    if (!p.fate || p.fate.gate !== g.i) return;
    const f = p.fate;
    if (f.type === 'drop') {
      p.state = 'fall'; p.timer = 0; p.vy = 0.2; setColor(p, C.amber);
      stats.goodDrop++; emit({ type: 'drop', kind: 'good', gate: g.key });
    } else if (f.type === 'flag') {
      p.state = 'divert'; p.timer = 0; p.from.copy(p.pos); setColor(p, C.amber);
      stats.goodFlag++; emit({ type: 'flag', kind: 'good', gate: g.key });
    } else if (f.type === 'block') {
      burst(p.pos, C.bad, 34, 1.2);
      g.flash = 1.4;
      stats.badBlock++;
      emit({ type: 'block', kind: 'bad', gate: g.key, manual: p.manual });
      kill(p);
    }
  }

  // ── resize ──
  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    const aspect = w / h;
    camera.aspect = aspect;
    const dist = Math.max(14.5, (aspect < 1 ? 25 : 31) / aspect);
    camera.position.set(0, dist * 0.2, dist);
    camera.updateProjectionMatrix();
    controls.update();
  }
  new ResizeObserver(resize).observe(stage);
  resize();

  // ── visibility gating ──
  let visible = true, tabVisible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.02 }).observe(stage);
  document.addEventListener('visibilitychange', () => { tabVisible = !document.hidden; last = performance.now(); });

  // ── label projection ──
  const proj = new THREE.Vector3();
  function placeLabel(el, worldPos, lift = 2.15) {
    proj.copy(worldPos); proj.y += lift;
    world.localToWorld(proj);
    proj.project(camera);
    const w = stage.clientWidth, h = stage.clientHeight;
    const x = (proj.x * 0.5 + 0.5) * w, y = (-proj.y * 0.5 + 0.5) * h;
    el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -100%)`;
    el.style.opacity = proj.z < 1 ? '' : '0';
  }

  // ── main loop ──
  let last = performance.now(), time = 0, spawnAcc = 0, hudTick = 0;
  function frame() {
    requestAnimationFrame(frame);
    const now = performance.now();
    if (!visible || !tabVisible) { last = now; return; }
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    time += dt;

    // gentle idle sway (only when the user is not dragging)
    world.rotation.y = reduced ? 0 : Math.sin(time * 0.18) * 0.16;

    // spawn
    spawnAcc += dt * spawnRate;
    while (spawnAcc >= 1) {
      spawnAcc -= 1;
      spawn(rand() < P.maliciousRate ? 'bad' : 'good');
    }

    const all = goods.concat(bads);
    for (const p of all) {
      if (!p.active) continue;
      if (p.state === 'run') {
        const prev = p.t;
        p.t += p.speed * dt;
        for (const g of GATES) if (prev < g.t && p.t >= g.t) { handleGate(p, g); if (!p.active) break; }
        if (!p.active) continue;
        if (p.state === 'run') {
          if (p.t >= 1) {
            p.state = 'done'; p.timer = 0; p.from.copy(p.pos);
            if (p.kind === 'good') { stats.goodOut++; outFlash = Math.max(outFlash, 0.5); emit({ type: 'deliver', kind: 'good' }); }
            else { stats.badEscape++; shock = 1; outFlash = 1.4; emit({ type: 'escape', kind: 'bad', manual: p.manual }); }
          } else {
            if (p.kind === 'good' && !p.marked && p.t > GATES[3].t) { p.marked = true; setColor(p, C.marked); }
            placeOnCurve(p, time);
          }
        }
      }
      if (p.state === 'fall') {
        p.timer += dt; p.vy += 7 * dt;
        p.pos.y -= p.vy * dt; p.pos.x += 0.25 * dt;
        p.scale = Math.max(0, 1 - p.timer / 1.3);
        if (p.timer > 1.3) { kill(p); continue; }
      } else if (p.state === 'divert') {
        p.timer += dt;
        const k = Math.min(p.timer / 1.5, 1);
        const e = k * k * (3 - 2 * k);
        q0.copy(p.from).lerp(binPos, e);
        q0.y += Math.sin(e * Math.PI) * 1.6;
        p.pos.copy(q0);
        p.scale = 1 - 0.55 * e;
        if (k >= 1) { binFlash = 1; kill(p); continue; }
      } else if (p.state === 'done') {
        p.timer += dt;
        const k = Math.min(p.timer / 0.7, 1);
        q1.copy(outNode.position);
        p.pos.copy(p.from).lerp(q1, k);
        p.scale = (p.manual ? 1.9 : 1) * (1 - k);
        if (k >= 1) { kill(p); continue; }
      }
      // write matrices
      const s = p.scale * (p.kind === 'bad' ? 1 + 0.15 * Math.sin(time * 9 + p.idx) : 1);
      dummy.position.copy(p.pos);
      dummy.scale.setScalar(s);
      if (p.kind === 'bad') dummy.rotation.set(time * 2 + p.idx, time * 1.6, 0); else dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      p.mesh.setMatrixAt(p.idx, dummy.matrix);
      dummy.scale.setScalar(s * (p.manual ? 1.3 : 1));
      dummy.updateMatrix();
      p.halo.setMatrixAt(p.idx, dummy.matrix);
    }
    goodMesh.instanceMatrix.needsUpdate = goodHalo.instanceMatrix.needsUpdate = true;
    badMesh.instanceMatrix.needsUpdate = badHalo.instanceMatrix.needsUpdate = true;
    if (colorDirty) {
      for (const m of [goodMesh, goodHalo, badMesh, badHalo]) m.instanceColor.needsUpdate = true;
      colorDirty = false;
    }

    // sparks
    for (let j = 0; j < SP; j++) {
      if (sLife[j] <= 0) { sCol[j * 3] = sCol[j * 3 + 1] = sCol[j * 3 + 2] = 0; continue; }
      sLife[j] -= dt * 1.25;
      sVel[j * 3] *= 0.96; sVel[j * 3 + 1] *= 0.96; sVel[j * 3 + 2] *= 0.96;
      sPos[j * 3] += sVel[j * 3] * dt; sPos[j * 3 + 1] += sVel[j * 3 + 1] * dt; sPos[j * 3 + 2] += sVel[j * 3 + 2] * dt;
      const l = Math.max(sLife[j], 0);
      sCol[j * 3] = sBase[j * 3] * l; sCol[j * 3 + 1] = sBase[j * 3 + 1] * l; sCol[j * 3 + 2] = sBase[j * 3 + 2] * l;
    }
    sGeo.attributes.position.needsUpdate = true;
    sGeo.attributes.color.needsUpdate = true;

    // gates animation
    for (const g of GATES) {
      g.flash *= 0.9;
      const on = controlsOn ? 1 : 0.18;
      g.torus.material.opacity = (0.6 + g.flash * 0.7) * on + 0.05;
      g.disc.material.opacity = (0.06 + g.flash * 0.45) * on;
      g.halo.material.opacity = (0.3 + g.flash * 0.5) * on;
      const sc = 1 + g.flash * 0.12;
      g.torus.scale.setScalar(sc);
      g.spin.rotation.z += dt * (0.8 + g.i * 0.15);
      g.spin2.rotation.z -= dt * (0.6 + g.i * 0.1);
      g.spin.material.opacity = 0.7 * on; g.spin2.material.opacity = 0.45 * on;
      g.el.classList.toggle('is-off', !controlsOn);
    }
    startRing.rotation.z += dt * 0.6;
    outCore.rotation.y += dt * 0.8; outCore.rotation.x += dt * 0.5;
    outFlash *= 0.92; binFlash *= 0.92; shock *= 0.95;
    outGlow.material.opacity = 0.2 + outFlash * 0.5;
    outGlow.scale.setScalar(1 + outFlash * 0.45);
    outGlow.material.color.set(shock > 0.1 ? 0xfb7185 : 0x34d399);
    outCore.material.color.set(shock > 0.1 ? 0xfb7185 : 0x34d399);
    outShock.material.opacity = shock * 0.9;
    outShock.scale.setScalar(1 + (1 - shock) * 5);
    outShock.lookAt(camera.position);
    bin.material.opacity = 0.45 + binFlash * 0.5;
    binGlow.material.opacity = 0.04 + binFlash * 0.25;
    bin.rotation.y = Math.sin(time * 0.6) * 0.12;

    controls.update();
    for (const g of GATES) placeLabel(g.el, g.pos, g.i % 2 === 0 ? 2.05 : 3.35);
    for (const n of nodeLabels) placeLabel(n.el, n.pos, 0);
    renderer.render(scene, camera);

    hudTick += dt;
  }
  requestAnimationFrame(frame);

  function refreshLabels() { GATES.forEach((g) => { g.subEl.textContent = controlsOn ? g.sub() : 'switched off'; }); }
  refreshLabels();

  return {
    setParams(np) { Object.assign(P, np); refreshLabels(); },
    setControls(on) { controlsOn = on; refreshLabels(); },
    setSpeed(s) { spawnRate = 30 * s; },
    launchMalicious() { return spawn('bad', true); },
    resetStats() { Object.keys(stats).forEach((k) => (stats[k] = 0)); },
    getStats: () => ({ ...stats }),
    debug: () => ({ time, spawnAcc, visible, tabVisible, active: goods.filter((p) => p.active).length, sample: goods.filter((p) => p.active).slice(0, 3).map((p) => ({ t: p.t, state: p.state, x: p.pos.x, fate: p.fate && p.fate.type })) }),
  };
}
