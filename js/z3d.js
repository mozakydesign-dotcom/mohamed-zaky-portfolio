/* =========================================================
   The glass Z — a 3D version of the Z from the ZAKY wordmark.
   Built with three.js. Words drift behind it so the glass bends them.
   ========================================================= */
import * as THREE from 'three';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';

const host = document.getElementById('zCanvas');
const section = document.getElementById('signature');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// "Z" outline from Noto Serif Display SemiBold, normalised to 1 unit high.
const Z_PATH = [["M",0.3789,-0.5],["L",-0.3887,-0.5],["L",-0.3887,-0.486],["L",0.152,0.486],["L",-0.1268,0.486],["Q",-0.2038,0.486,-0.2507,0.4671],["Q",-0.2976,0.4482,-0.3193,0.4055],["Q",-0.341,0.3627,-0.3452,0.2899],["L",-0.348,0.2283],["L",-0.3634,0.2283],["L",-0.3536,0.5],["L",0.3606,0.5],["L",0.3606,0.486],["L",-0.18,-0.486],["L",0.152,-0.486],["Q",0.2262,-0.486,0.2724,-0.4671],["Q",0.3186,-0.4482,0.3417,-0.4048],["Q",0.3648,-0.3613,0.3704,-0.2899],["L",0.3746,-0.2283],["L",0.3887,-0.2283],["L",0.3789,-0.5],["Z"]];

function webglOK() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}

if (host && section && webglOK()) init();
else if (section) section.classList.add('no-webgl');

function makeShape() {
  const s = new THREE.Shape();
  for (const c of Z_PATH) {
    if (c[0] === 'M') s.moveTo(c[1], c[2]);
    else if (c[0] === 'L') s.lineTo(c[1], c[2]);
    else if (c[0] === 'Q') s.quadraticCurveTo(c[1], c[2], c[3], c[4]);
    else if (c[0] === 'C') s.bezierCurveTo(c[1], c[2], c[3], c[4], c[5], c[6]);
  }
  return s;
}

/* A row of words painted on a canvas, used as a scrolling texture behind the glass */
function wordRow(text, italic, opacity) {
  const c = document.createElement('canvas');
  const font = italic ? 'italic 400 170px "Noto Serif Display", Georgia, serif' : '300 170px "Inter Tight", Arial, sans-serif';
  const unit = text + '  ';
  let g = c.getContext('2d');
  g.font = font;
  const uw = Math.ceil(g.measureText(unit).width);
  const copies = Math.max(1, Math.floor(4096 / uw));
  c.width = uw * copies; c.height = 256;            // exact multiple → seamless loop
  g = c.getContext('2d');
  g.fillStyle = '#0D0D0C'; g.fillRect(0, 0, c.width, c.height);
  g.fillStyle = `rgba(239,236,229,${opacity})`;
  g.textBaseline = 'middle';
  g.font = font;
  for (let k = 0; k < copies; k++) g.fillText(unit, k * uw, c.height / 2 + 8);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

function init() {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  renderer.setClearColor(0x0D0D0C, 1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0, 6);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  /* words behind the glass */
  const rows = [
    { text: 'Brand identity · Strategy · Packaging · Logotypes ·', italic: false, op: 0.6, speed: 0.010 },
    { text: 'Built to be remembered — Built to be remembered —', italic: true, op: 0.5, speed: -0.007 },
    { text: 'Art direction · Social systems · Creative direction ·', italic: false, op: 0.6, speed: 0.012 },
  ];
  const rowMeshes = rows.map((r, i) => {
    const tex = wordRow(r.text, r.italic, r.op);
    tex.repeat.set(1, 1);
    const mat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(16, 1), mat);
    mesh.position.set(0, (1 - i) * 1.05, -2.2);
    scene.add(mesh);
    return { mesh, tex, speed: r.speed };
  });
  // repaint once the web fonts are ready so the rows use them
  document.fonts && document.fonts.ready.then(() => rowMeshes.forEach((rm, i) => {
    const t = wordRow(rows[i].text, rows[i].italic, rows[i].op);
    t.offset.x = rm.tex.offset.x;
    rm.mesh.material.map = t; rm.mesh.material.needsUpdate = true; rm.tex.dispose(); rm.tex = t;
  }));

  /* the glass Z */
  const geo = new THREE.ExtrudeGeometry(makeShape(), {
    depth: 0.2, bevelEnabled: true, bevelThickness: 0.045, bevelSize: 0.022, bevelSegments: 8, curveSegments: 32,
  });
  geo.center();
  geo.computeVertexNormals();
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0xffffff, metalness: 0, roughness: 0.03,
    transmission: 1, thickness: 0.9, ior: 1.5, dispersion: 4,
    clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.4,
    specularIntensity: 1, attenuationColor: new THREE.Color(0xf4efe6), attenuationDistance: 4,
  });
  const z = new THREE.Mesh(geo, glass);
  const pivot = new THREE.Group();
  pivot.add(z);
  scene.add(pivot);

  /* sizing */
  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const s = w < 700 ? 1.45 : 1.95;            // Z height in world units
    pivot.scale.setScalar(s);
  }
  addEventListener('resize', resize);
  resize();

  /* pointer + scroll */
  let mx = 0, my = 0, tx = 0, ty = 0;
  addEventListener('pointermove', e => { mx = (e.clientX / innerWidth) * 2 - 1; my = (e.clientY / innerHeight) * 2 - 1; });

  let visible = false;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) loop(); }, { rootMargin: '100px' }).observe(section);

  const clock = new THREE.Clock();
  let raf = 0;
  function loop() {
    cancelAnimationFrame(raf);
    if (!visible) return;
    const t = clock.getElapsedTime();
    const r = section.getBoundingClientRect();
    const prog = (innerHeight - r.top) / (innerHeight + r.height); // 0 → 1 while passing through
    tx += (mx - tx) * 0.05; ty += (my - ty) * 0.05;
    const spin = reducedMotion ? 0 : t * 0.35;
    pivot.rotation.y = spin + tx * 0.6 + (prog - 0.5) * 2.2;
    pivot.rotation.x = ty * 0.35 + Math.sin(t * 0.6) * 0.06;
    pivot.position.y = 0.12 + (reducedMotion ? 0 : Math.sin(t * 0.8) * 0.05);
    if (!reducedMotion) rowMeshes.forEach(rm => { rm.tex.offset.x += rm.speed * 0.5; });
    renderer.render(scene, camera);
    raf = requestAnimationFrame(loop);
  }
  section.classList.add('webgl-ready');
}
