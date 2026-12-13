/* =========================================================
   The clear glass queen in the "Meaning ♛ before form" line.
   Built with three.js. It is drawn as see-through glass: the dark page
   shows through the body, and only the edges and studio-light
   reflections are bright.
   - It turns to face the mouse, quickly but smoothly.
   - Grab it and drag to spin it; let go and it keeps spinning, then settles.
   - It spins a little faster while the mouse is over it.
   ========================================================= */
import * as THREE from 'three';
import { makeQueen } from './chess.js';

const host = document.getElementById('glassHost');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ok = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } })();

if (host && ok) init();
else if (host) host.classList.add('no-webgl');

/* Glass look: a bright rim where the surface turns away from you (fresnel),
   soft "softbox" reflections, and an almost clear middle. It is added on top
   of the page, so whatever is behind the queen stays visible. */
function glassMaterial(side, strength) {
  return new THREE.ShaderMaterial({
    side, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uStrength: { value: strength } },
    vertexShader: `
      varying vec3 vN; varying vec3 vV;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform float uStrength;
      varying vec3 vN; varying vec3 vV;
      float box(vec3 r, vec3 d, float a, float b) { return smoothstep(a, b, dot(r, normalize(d))); }
      void main() {
        vec3 n = normalize(vN); vec3 v = normalize(vV);
        if (dot(n, v) < 0.0) n = -n;
        float f = 1.0 - clamp(dot(n, v), 0.0, 1.0);
        // edge light, with a faint prism split at the very rim
        vec3 rim = vec3(pow(f, 2.6), pow(f, 2.9), pow(f, 2.3));
        vec3 r = reflect(-v, n);
        // two tall softboxes left and right, and a soft top light
        float s = box(r, vec3(0.75, 0.25, 0.6), 0.86, 0.98) * 0.9
                + box(r, vec3(-0.8, 0.1, 0.55), 0.9, 0.985) * 0.55
                + box(r, vec3(0.0, 1.0, 0.25), 0.8, 0.99) * 0.35;
        vec3 col = rim * 0.95 + vec3(s) + vec3(0.015);
        gl_FragColor = vec4(col * uStrength, 1.0);
      }`,
  });
}

function init() {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, premultipliedAlpha: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 40);
  camera.position.set(0, 0.3, 9);

  // back faces first (dimmer: the far wall seen through the glass), then front faces
  const pivot = new THREE.Group();
  const back = makeQueen(THREE, glassMaterial(THREE.BackSide, 0.45));
  const front = makeQueen(THREE, glassMaterial(THREE.FrontSide, 1));
  back.renderOrder = 0; front.renderOrder = 1;
  pivot.add(back, front);
  scene.add(pivot);

  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(host);
  resize();

  /* ---------- interaction ---------- */
  const BASE = reducedMotion ? 0 : 0.5;          // idle spin (radians per second)
  let spin = BASE, hoverBoost = 0, angle = 0;
  let lookX = 0, lookY = 0, aimX = 0, aimY = 0;   // where the queen leans (follows the mouse)
  let dragging = false, lastX = 0, lastY = 0, lastT = 0, dragTilt = 0, tiltVel = 0;

  // lean toward the pointer, measured from the queen itself
  addEventListener('pointermove', e => {
    if (dragging) return;
    const b = host.getBoundingClientRect();
    const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
    aimX = Math.max(-1, Math.min(1, (e.clientX - cx) / (innerWidth * 0.5)));
    aimY = Math.max(-1, Math.min(1, (e.clientY - cy) / (innerHeight * 0.5)));
  }, { passive: true });

  host.addEventListener('pointerenter', () => { hoverBoost = 1; });
  host.addEventListener('pointerleave', () => { hoverBoost = 0; });

  host.addEventListener('pointerdown', e => {
    dragging = true; lastX = e.clientX; lastY = e.clientY; lastT = performance.now();
    host.setPointerCapture(e.pointerId);
    host.classList.add('grabbing');
  });
  host.addEventListener('pointermove', e => {
    if (!dragging) return;
    const now = performance.now();
    const dt = Math.max(8, now - lastT) / 1000;
    const dx = e.clientX - lastX, dy = e.clientY - lastY;
    const k = 6 / host.clientWidth;               // a full-width drag is about one turn
    angle += dx * k;
    spin = spin * 0.4 + (dx * k / dt) * 0.6;      // remember the flick speed
    dragTilt = Math.max(-0.6, Math.min(0.6, dragTilt + dy * k * 0.5));
    lastX = e.clientX; lastY = e.clientY; lastT = now;
  });
  const release = e => {
    if (!dragging) return;
    dragging = false; host.classList.remove('grabbing');
    if (host.hasPointerCapture?.(e.pointerId)) host.releasePointerCapture(e.pointerId);
    spin = Math.max(-25, Math.min(25, spin));
  };
  host.addEventListener('pointerup', release);
  host.addEventListener('pointercancel', release);

  /* ---------- render loop (only while on screen) ---------- */
  let visible = false, raf = 0, last = performance.now();
  new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    if (visible) { cancelAnimationFrame(raf); last = performance.now(); loop(); }
  }).observe(host);

  function loop(now = performance.now()) {
    if (!visible) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const ease = 1 - Math.exp(-dt * 9);            // fast but smooth follow, same feel at any frame rate

    if (!dragging) {
      // a flick keeps spinning, then slows back to the idle spin (faster while hovered)
      const rest = BASE * (1 + hoverBoost * 3);
      spin += (rest - spin) * (1 - Math.exp(-dt * 1.6));
      angle += spin * dt;
      // the drag tilt springs back upright
      tiltVel += (-dragTilt * 40 - tiltVel * 9) * dt;
      dragTilt += tiltVel * dt;
    }
    lookX += (aimX - lookX) * ease;
    lookY += (aimY - lookY) * ease;

    pivot.rotation.set(0.08 + lookY * 0.35 + dragTilt, angle + lookX * 0.9, -lookX * 0.12);
    pivot.position.set(lookX * 0.18, -lookY * 0.12, 0);
    renderer.render(scene, camera);
    raf = requestAnimationFrame(loop);
  }
  host.classList.add('ready');
}
