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
        // neutral grey glass: a soft edge light and a faint smoky body
        float rim = pow(f, 2.4) * 0.75;
        vec3 r = reflect(-v, n);
        // one tall softbox on the right, a weaker one on the left, a soft top light
        float s = box(r, vec3(0.75, 0.2, 0.6), 0.9, 0.99) * 0.55
                + box(r, vec3(-0.8, 0.1, 0.55), 0.93, 0.99) * 0.3
                + box(r, vec3(0.0, 1.0, 0.3), 0.85, 0.99) * 0.2;
        float body = 0.07 + 0.08 * f;
        vec3 col = vec3(0.82, 0.82, 0.8) * (rim + s + body);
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
  camera.position.set(0, 0.05, 7.6);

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

  /* ---------- interaction ----------
     Everything moves toward a target and is eased every frame, so the
     queen never jumps, whatever the mouse or the frame rate does. */
  const BASE = reducedMotion ? 0 : 0.45;          // idle spin (radians per second)
  let spin = BASE, hover = 0, hoverT = 0;
  let angleT = 0, angle = 0;                      // target and shown turn
  let lookX = 0, lookY = 0, aimX = 0, aimY = 0;   // lean toward the mouse
  let tilt = 0, tiltT = 0;
  let dragging = false, lastX = 0, lastY = 0, lastT = 0, vel = 0;

  addEventListener('pointermove', e => {
    const b = host.getBoundingClientRect();
    const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
    aimX = Math.max(-1, Math.min(1, (e.clientX - cx) / (innerWidth * 0.5)));
    aimY = Math.max(-1, Math.min(1, (e.clientY - cy) / (innerHeight * 0.5)));
  }, { passive: true });

  host.addEventListener('pointerenter', () => { hoverT = 1; });
  host.addEventListener('pointerleave', () => { hoverT = 0; });

  host.addEventListener('pointerdown', e => {
    dragging = true; vel = 0; lastX = e.clientX; lastY = e.clientY; lastT = performance.now();
    host.setPointerCapture(e.pointerId);
    host.classList.add('grabbing');
  });
  host.addEventListener('pointermove', e => {
    if (!dragging) return;
    const now = performance.now();
    const dt = Math.max(1, now - lastT) / 1000;
    const k = 5 / Math.max(240, host.clientWidth * 2.5);   // drag distance → turn
    const dA = (e.clientX - lastX) * k;
    angleT += dA;
    vel += (dA / dt - vel) * 0.3;                           // smoothed flick speed
    tiltT = Math.max(-0.45, Math.min(0.45, tiltT + (e.clientY - lastY) * k * 0.6));
    lastX = e.clientX; lastY = e.clientY; lastT = now;
  });
  const release = e => {
    if (!dragging) return;
    dragging = false; host.classList.remove('grabbing');
    if (host.hasPointerCapture?.(e.pointerId)) host.releasePointerCapture(e.pointerId);
    // a stale move (held still before letting go) means no flick
    spin = performance.now() - lastT > 80 ? BASE : Math.max(-12, Math.min(12, vel));
  };
  host.addEventListener('pointerup', release);
  host.addEventListener('pointercancel', release);

  /* ---------- render loop (only while on screen) ---------- */
  let visible = false, raf = 0, last = performance.now();
  new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    if (visible) { cancelAnimationFrame(raf); last = performance.now(); loop(); }
  }).observe(host);

  const damp = (dt, rate) => 1 - Math.exp(-dt * rate);   // frame-rate independent easing

  function loop(now = performance.now()) {
    if (!visible) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;

    hover += (hoverT - hover) * damp(dt, 3);
    if (!dragging) {
      // a flick keeps spinning, then glides back to the idle spin
      const rest = BASE * (1 + hover * 1.5);
      spin += (rest - spin) * damp(dt, 1.2);
      angleT += spin * dt;
      tiltT += (0 - tiltT) * damp(dt, 3);                 // springs back upright
    }
    angle += (angleT - angle) * damp(dt, dragging ? 14 : 20);
    tilt += (tiltT - tilt) * damp(dt, 8);
    lookX += (aimX - lookX) * damp(dt, 5);
    lookY += (aimY - lookY) * damp(dt, 5);

    pivot.rotation.set(0.06 + lookY * 0.2 + tilt, angle + lookX * 0.45, -lookX * 0.06);
    renderer.render(scene, camera);
    raf = requestAnimationFrame(loop);
  }
  host.classList.add('ready');
}
