/* =========================================================
   A small glass asterisk (✳) that sits inside the "Strategy ✳ Craft" line.
   Built with three.js. It spins, follows the mouse, and spins faster on hover.
   ========================================================= */
import * as THREE from 'three';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';

const host = document.getElementById('glassHost');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ok = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } })();

if (host && ok) init();
else if (host) host.classList.add('no-webgl');

function init() {
  const BG = 0x0D0D0C;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setClearColor(BG, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 30);
  camera.position.set(0, 0, 7);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  // a soft glow behind the glass so it has light to bend
  const gc = document.createElement('canvas'); gc.width = gc.height = 512;
  const gx = gc.getContext('2d');
  const grad = gx.createRadialGradient(256, 256, 10, 256, 256, 256);
  grad.addColorStop(0, 'rgba(239,236,229,0.35)'); grad.addColorStop(0.4, 'rgba(239,236,229,0.08)'); grad.addColorStop(1, 'rgba(13,13,12,0)');
  gx.fillStyle = grad; gx.fillRect(0, 0, 512, 512);
  const glowTex = new THREE.CanvasTexture(gc); glowTex.colorSpace = THREE.SRGBColorSpace;
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.6), new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, toneMapped: false, depthWrite: false }));
  glow.position.z = -2.5;
  scene.add(glow);

  const glass = new THREE.MeshPhysicalMaterial({
    color: 0xffffff, metalness: 0, roughness: 0.04,
    transmission: 1, thickness: 0.5, ior: 1.45, dispersion: 6,
    clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.6,
  });
  const star = new THREE.Group();
  const arm = new THREE.CapsuleGeometry(0.2, 1.9, 12, 32);
  for (let k = 0; k < 4; k++) {
    const m = new THREE.Mesh(arm, glass);
    m.rotation.z = (k * Math.PI) / 4;
    m.scale.z = 0.75;
    star.add(m);
  }
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.26, 32, 32), glass);
  star.add(core);
  scene.add(star);

  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(host);
  resize();

  let mx = 0, my = 0, tx = 0, ty = 0, speed = 0.6, target = 0.6, angle = 0;
  addEventListener('pointermove', e => { mx = (e.clientX / innerWidth) * 2 - 1; my = (e.clientY / innerHeight) * 2 - 1; });
  host.addEventListener('pointerenter', () => { target = 6; });
  host.addEventListener('pointerleave', () => { target = 0.6; });

  let visible = false, raf = 0;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) { cancelAnimationFrame(raf); last = performance.now(); loop(); } }).observe(host);

  let last = performance.now();
  function loop(now = performance.now()) {
    if (!visible) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    speed += (target - speed) * 0.06;
    if (!reducedMotion) angle += speed * dt;
    tx += (mx - tx) * 0.05; ty += (my - ty) * 0.05;
    star.rotation.set(ty * 0.45 + Math.sin(angle * 0.7) * 0.25, tx * 0.6 + Math.cos(angle * 0.5) * 0.35, angle);
    renderer.render(scene, camera);
    raf = requestAnimationFrame(loop);
  }
  host.classList.add('ready');
}
