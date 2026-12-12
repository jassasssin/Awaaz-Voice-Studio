// ─────────────────────────────────────────────────────────────────────────────
//  Fixed full-page 3D backdrop: a living "voice orb" (noise-displaced shader
//  sphere), a 128-bar sound ring, an orbiting particle halo and drifting wire
//  solids. Reacts to the mouse, scroll position and the active section's hue.
// ─────────────────────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const ORB_VERT = /* glsl */ `
${NOISE}
uniform float uTime; uniform float uAmp; uniform float uLevel;
varying vec3 vNormal; varying vec3 vView; varying float vDisp; varying vec3 vPos;
void main(){
  vec3 dir = normalize(position);
  float n  = snoise(dir*1.5 + vec3(0.0, uTime*0.30, uTime*0.18));
  float n2 = snoise(dir*3.6 - vec3(uTime*0.45, 0.0, uTime*0.2));
  float d  = (n*0.30 + n2*0.07) * uAmp * (0.7 + uLevel*0.9);
  vec3 np = position + normal * d;
  vDisp = d; vPos = np;
  vec4 mv = modelViewMatrix * vec4(np, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vView = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}`;

const ORB_FRAG = /* glsl */ `
uniform vec3 uA; uniform vec3 uB; uniform vec3 uC; uniform float uAlpha; uniform float uTime;
varying vec3 vNormal; varying vec3 vView; varying float vDisp; varying vec3 vPos;
void main(){
  vec3 N = normalize(vNormal); vec3 V = normalize(vView);
  float fres = pow(1.0 - max(dot(N, V), 0.0), 2.4);
  float k = clamp(vDisp*2.6 + 0.5, 0.0, 1.0);
  vec3 base = mix(uA, uB, k);
  base = mix(base, uC, smoothstep(0.62, 1.0, k));
  float bands = 0.5 + 0.5*sin(vPos.y*9.0 + uTime*1.4 + vDisp*18.0);
  vec3 col = base*(0.2 + 0.38*bands) + uC*fres*0.7 + uA*0.05;
  gl_FragColor = vec4(col, (0.5 + fres*0.4) * uAlpha);
}`;

export function initHero(canvas, { reduced = false, lowPower = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !lowPower, alpha: true, powerPreference: 'high-performance' });
  const DPR = Math.min(window.devicePixelRatio || 1, lowPower ? 1 : 1.6);
  renderer.setPixelRatio(DPR);
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 120);
  camera.position.set(0, 0, 9.5);

  // ── palette (lerped toward the active section's hue) ──
  const PALETTES = {
    hero:  ['#22d3ee', '#8b5cf6', '#f0abfc'],
    brief: ['#6366f1', '#8b5cf6', '#22d3ee'],
    harm:  ['#fb7185', '#a855f7', '#fbbf24'],
    lab:   ['#22d3ee', '#3b82f6', '#a78bfa'],
    wm:    ['#34d399', '#22d3ee', '#fbbf24'],
    policy:['#60a5fa', '#818cf8', '#22d3ee'],
    verdict:['#34d399', '#22d3ee', '#f0abfc'],
  };
  const col = (hex) => new THREE.Color(hex);
  const cur = PALETTES.hero.map(col);
  const tgt = PALETTES.hero.map(col);

  // ── voice orb ──
  const orbGroup = new THREE.Group();
  scene.add(orbGroup);
  const orbUniforms = {
    uTime: { value: 0 }, uAmp: { value: 1 }, uLevel: { value: 0 }, uAlpha: { value: 1 },
    uA: { value: cur[0] }, uB: { value: cur[1] }, uC: { value: cur[2] },
  };
  const orb = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.7, lowPower ? 24 : 40),
    new THREE.ShaderMaterial({ vertexShader: ORB_VERT, fragmentShader: ORB_FRAG, uniforms: orbUniforms, transparent: true })
  );
  orbGroup.add(orb);

  const wire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(2.12, 3),
    new THREE.MeshBasicMaterial({ color: cur[2], wireframe: true, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  orbGroup.add(wire);

  // ── sound ring (128 bars) ──
  const BARS = 128;
  const barGeo = new THREE.BoxGeometry(0.035, 1, 0.035);
  barGeo.translate(0, 0.5, 0);
  const barMat = new THREE.MeshBasicMaterial({ vertexColors: false, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
  const bars = new THREE.InstancedMesh(barGeo, barMat, BARS);
  bars.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(BARS * 3), 3);
  const ring = new THREE.Group();
  ring.add(bars);
  ring.rotation.x = Math.PI / 2.6;
  ring.rotation.z = -0.25;
  orbGroup.add(ring);
  const dummy = new THREE.Object3D();
  const tmpC = new THREE.Color();

  // thin orbit rings
  const orbitMat = (c, o) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false });
  const r1 = new THREE.Mesh(new THREE.TorusGeometry(3.05, 0.006, 8, 220), orbitMat(cur[0], 0.5));
  const r2 = new THREE.Mesh(new THREE.TorusGeometry(3.5, 0.004, 8, 220), orbitMat(cur[1], 0.4));
  r1.rotation.x = Math.PI / 2.6; r1.rotation.z = -0.25;
  r2.rotation.x = Math.PI / 2.1; r2.rotation.y = 0.5;
  orbGroup.add(r1, r2);

  // ── particle halo ──
  const PCOUNT = lowPower ? 1400 : 3200;
  const pPos = new Float32Array(PCOUNT * 3);
  const pCol = new Float32Array(PCOUNT * 3);
  for (let i = 0; i < PCOUNT; i++) {
    const r = 3.2 + Math.pow(Math.random(), 0.7) * 16;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    pPos[i * 3] = r * Math.sin(ph) * Math.cos(th);
    pPos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th) * 0.75;
    pPos[i * 3 + 2] = r * Math.cos(ph) - 4;
    tmpC.setHSL(0.5 + Math.random() * 0.25, 0.8, 0.6 + Math.random() * 0.25);
    pCol.set([tmpC.r, tmpC.g, tmpC.b], i * 3);
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
  const pts = new THREE.Points(pGeo, new THREE.PointsMaterial({ size: 0.028, vertexColors: true, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true }));
  scene.add(pts);

  // ── drifting wire solids ──
  const solids = [];
  const geos = [new THREE.IcosahedronGeometry(0.5, 0), new THREE.OctahedronGeometry(0.55, 0), new THREE.TorusKnotGeometry(0.35, 0.1, 80, 10), new THREE.TetrahedronGeometry(0.6, 0), new THREE.TorusGeometry(0.45, 0.07, 8, 28), new THREE.DodecahedronGeometry(0.45, 0)];
  geos.forEach((g, i) => {
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: cur[i % 3], wireframe: true, transparent: true, opacity: 0.26, blending: THREE.AdditiveBlending, depthWrite: false }));
    // keep the drifting solids at the far left / right edges so they never cross the copy
    const side = i % 2 === 0 ? -1 : 1;
    m.userData = { side, x: 8.2 + (i % 3) * 0.7, y: (i - 2.5) * 1.5, ph: i * 1.7, z: -3 - (i % 3) * 1.3, spin: new THREE.Vector3(Math.random(), Math.random(), Math.random()).multiplyScalar(0.5) };
    scene.add(m);
    solids.push(m);
  });

  // ── post-processing ──
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.55, 0.55, 0.32);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  // ── state ──
  const mouse = { x: 0, y: 0, sx: 0, sy: 0, speed: 0 };
  let scrollP = 0, aspect = 1, running = true, t = 0, lastT = performance.now();
  let active = 'hero';
  let skipTick = 0;

  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    aspect = w / h;
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    bloom.resolution.set(w * 0.5, h * 0.5);
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);
  resize();

  window.addEventListener('pointermove', (e) => {
    const nx = (e.clientX / window.innerWidth) * 2 - 1, ny = (e.clientY / window.innerHeight) * 2 - 1;
    mouse.speed = Math.min(1, mouse.speed + Math.hypot(nx - mouse.x, ny - mouse.y) * 3);
    mouse.x = nx; mouse.y = ny;
  }, { passive: true });
  window.addEventListener('scroll', () => { scrollP = window.scrollY / window.innerHeight; }, { passive: true });
  scrollP = window.scrollY / window.innerHeight;

  document.addEventListener('visibilitychange', () => { running = !document.hidden; lastT = performance.now(); });

  const speedScale = reduced ? 0.25 : 1;

  function frame() {
    requestAnimationFrame(frame);
    const now = performance.now();
    if (!running) { lastT = now; return; }
    if (scrollP > 1.4 && (skipTick++ & 1)) return; // 30 fps once the orb is only a backdrop
    const dt = Math.min(0.05, Math.max(0, (now - lastT) / 1000)) * speedScale;
    lastT = now;
    t += dt;
    mouse.speed *= 0.94;
    mouse.sx += (mouse.x - mouse.sx) * 0.05;
    mouse.sy += (mouse.y - mouse.sy) * 0.05;

    // palette easing
    for (let i = 0; i < 3; i++) cur[i].lerp(tgt[i], 0.04);

    // "speech-like" envelope for the orb + ring
    const env = 0.5 + 0.5 * Math.sin(t * 2.1) * Math.sin(t * 0.63 + 1.3);
    const level = Math.min(1, 0.25 + env * 0.55 + mouse.speed * 0.5);
    orbUniforms.uTime.value = t;
    orbUniforms.uLevel.value += (level - orbUniforms.uLevel.value) * 0.1;

    // scroll choreography: orb glides right & shrinks, then stays as a dim beacon
    const sp = Math.min(scrollP, 2.5);
    const wide = aspect > 1.15;
    const heroX = wide ? 3.5 : 0;
    const heroY = wide ? 0.1 : 2.1;
    const farX = wide ? 7.6 : 2.8;
    const k = Math.min(sp, 1);
    const targetX = THREE.MathUtils.lerp(heroX, farX, k);
    const targetY = THREE.MathUtils.lerp(heroY, wide ? -0.4 : 3.6, k);
    const targetS = THREE.MathUtils.lerp(wide ? 0.92 : 0.78, wide ? 0.78 : 0.5, k);
    orbGroup.position.x += (targetX + mouse.sx * 0.35 - orbGroup.position.x) * 0.06;
    orbGroup.position.y += (targetY - mouse.sy * 0.25 - orbGroup.position.y) * 0.06;
    const s = orbGroup.scale.x + (targetS - orbGroup.scale.x) * 0.06;
    orbGroup.scale.setScalar(s);
    orbGroup.rotation.y = t * 0.12 + mouse.sx * 0.5;
    orbGroup.rotation.x = Math.sin(t * 0.2) * 0.08 + mouse.sy * 0.3;

    const dim = THREE.MathUtils.lerp(1, wide ? 0.6 : 0.14, Math.min(sp / 1.2, 1));
    orbUniforms.uAlpha.value = dim;
    wire.material.opacity = 0.14 * dim;
    barMat.opacity = 0.8 * Math.max(dim, 0.15);
    r1.material.opacity = 0.45 * dim; r2.material.opacity = 0.35 * dim;
    wire.rotation.y = -t * 0.18; wire.rotation.x = t * 0.1;
    r1.rotation.z = -0.25 + t * 0.05; r2.rotation.y = 0.5 + t * 0.07;

    // palette → uniforms
    orbUniforms.uA.value.copy(cur[0]); orbUniforms.uB.value.copy(cur[1]); orbUniforms.uC.value.copy(cur[2]);
    wire.material.color.copy(cur[2]); r1.material.color.copy(cur[0]); r2.material.color.copy(cur[1]);

    // sound ring
    for (let i = 0; i < BARS; i++) {
      const a = (i / BARS) * Math.PI * 2;
      const wave = Math.abs(Math.sin(t * 1.9 + i * 0.33) * Math.sin(t * 0.8 + i * 0.12)) * (0.4 + 0.6 * Math.abs(Math.sin(a * 3 + t)));
      const h = 0.06 + wave * (0.35 + level * 0.9);
      dummy.position.set(Math.cos(a) * 2.55, 0, Math.sin(a) * 2.55);
      dummy.rotation.set(Math.PI / 2 * 0, 0, 0);
      dummy.lookAt(dummy.position.x * 2, 0, dummy.position.z * 2);
      dummy.rotateX(Math.PI / 2);
      dummy.scale.set(1, h, 1);
      dummy.updateMatrix();
      bars.setMatrixAt(i, dummy.matrix);
      tmpC.copy(cur[0]).lerp(cur[2], 0.5 + 0.5 * Math.sin(a * 2 + t * 0.6));
      bars.setColorAt(i, tmpC);
    }
    bars.instanceMatrix.needsUpdate = true;
    bars.instanceColor.needsUpdate = true;
    ring.rotation.y = t * 0.2;

    // halo + solids
    pts.rotation.y = t * 0.02 + mouse.sx * 0.08;
    pts.rotation.x = mouse.sy * 0.05;
    pts.position.z = -sp * 0.8;
    pts.material.opacity = 0.85 - Math.min(sp, 2) * 0.12;
    solids.forEach((m, i) => {
      const u = m.userData;
      m.position.set(u.side * u.x + Math.sin(t * 0.25 + u.ph) * 0.5, u.y + Math.sin(t * 0.35 + u.ph) * 0.9 - scrollP * 0.5, u.z);
      m.rotation.x += u.spin.x * dt; m.rotation.y += u.spin.y * dt; m.rotation.z += u.spin.z * dt;
      m.material.color.copy(cur[i % 3]);
    });

    // camera drift
    camera.position.x += ((mouse.sx * 0.5) - camera.position.x) * 0.03;
    camera.position.y += ((-mouse.sy * 0.3) - camera.position.y) * 0.03;
    camera.lookAt(0, 0, 0);

    bloom.strength = THREE.MathUtils.lerp(0.55, 0.28, Math.min(sp / 1.2, 1));
    composer.render();
  }
  requestAnimationFrame(frame);

  return {
    setHue(name) {
      if (!PALETTES[name] || name === active) return;
      active = name;
      PALETTES[name].forEach((h, i) => tgt[i].set(h));
    },
    pulse() { mouse.speed = 1; },
  };
}
