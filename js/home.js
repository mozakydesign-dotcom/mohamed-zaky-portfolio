/* Home page: splash, hero, work tiles, index, collections, project wall. */
const imgs = PROJECTS.map(p => p.cover);
const projectHref = slug => `project.html?p=${encodeURIComponent(slug)}`;
const N = PROJECTS.length;
$('#spCount').textContent = pad(N);
$('#workCount').textContent = `${pad(N)} projects`;
$('#indexCount').textContent = pad(N);

/* =============== WELCOME (first visit) ===============
   The hero itself is the welcome screen: project images float around the
   ZAKY wordmark and follow the mouse. "Enter" sends them away and the page opens. */
const floaters = $('#floaters');
const ROLES = ['Brand identity designer', 'Strategy, identity & art direction', 'Based in Egypt — working worldwide'];
const SPOTS = [ // left %, top %, width vw, depth
  [7, 20, 12, 1.2], [79, 15, 11, 0.8], [17, 64, 10, 0.9], [69, 62, 13, 1.3], [44, 10, 8, 0.6], [89, 46, 8, 1.0], [2, 44, 7, 0.7],
];
floaters.innerHTML = SPOTS.map((s, i) => `<span class="fl" style="left:${s[0]}%;top:${s[1]}%;--w:${s[2]}vw;--i:${i}" data-d="${s[3]}"><img src="${imgs[i % imgs.length]}" alt=""></span>`).join('');
const fls = $$('.fl', floaters);

let fx = 0, fy = 0, ftx = 0, fty = 0, welcomeOn = false, roleTimer = 0, shuffleTimer = 0;
addEventListener('pointermove', e => { ftx = e.clientX / innerWidth - 0.5; fty = e.clientY / innerHeight - 0.5; });
function floatTick(t) {
  if (!welcomeOn) return;
  fx += (ftx - fx) * 0.07; fy += (fty - fy) * 0.07;
  fls.forEach((f, i) => {
    const d = +f.dataset.d;
    const bob = Math.sin(t / 900 + i) * 6;
    f.style.transform = `translate(${fx * -60 * d}px, ${fy * -40 * d + bob}px) rotate(${(i % 2 ? 1 : -1) * 3 + fx * 6 * d}deg)`;
  });
  requestAnimationFrame(floatTick);
}
const welcomeLine = $('#welcomeLine');
function cycleRole() {
  let i = 0, k = 0;
  clearInterval(roleTimer);
  roleTimer = setInterval(() => {
    i = (i + 1) % ROLES.length;
    welcomeLine.classList.add('swap');
    setTimeout(() => { welcomeLine.textContent = ROLES[i]; welcomeLine.classList.toggle('swap', false); }, 350);
  }, 2600);
  clearInterval(shuffleTimer);
  shuffleTimer = setInterval(() => { // images quietly swap
    const f = fls[k++ % fls.length]; const im = $('img', f);
    f.classList.add('flip');
    setTimeout(() => { im.src = imgs[(imgs.indexOf(im.getAttribute('src')) + 1) % imgs.length]; f.classList.toggle('flip', false); }, 300);
  }, 1400);
}
function openWelcome() {
  welcomeOn = true;
  scrollTo(0, 0); lenis && lenis.scrollTo(0, { immediate: true });
  document.body.classList.add('welcome-on');
  document.body.classList.toggle('entered', false);
  document.documentElement.classList.add('intro-lock');
  lenis && lenis.stop();
  cycleRole();
  requestAnimationFrame(floatTick);
}
function enterSite() {
  if (!welcomeOn) return;
  clearInterval(roleTimer); clearInterval(shuffleTimer);
  document.body.classList.add('entered');
  document.documentElement.classList.toggle('intro-lock', false);
  lenis && lenis.start();
  setTimeout(() => { document.body.classList.toggle('welcome-on', false); welcomeOn = false; }, 1200);
  store.set('mzEntered', '1');
}
$('#enterBtn').addEventListener('click', enterSite);
addEventListener('keydown', e => { if (welcomeOn && e.key === 'Enter') enterSite(); });
$('#replayIntro').addEventListener('click', openWelcome);
document.body.classList.add('ready');
if (!(store.get('mzEntered') || reduced || location.hash)) openWelcome();

/* =============== HERO STRIP =============== */
$('#heroStrip').innerHTML = PROJECTS.slice(0, 4).map(p => `
  <a class="hs-item" href="${projectHref(p.slug)}" data-cursor="View">
    <img src="${p.cover}" alt="${p.name}" loading="eager"><span>${p.name}</span>
  </a>`).join('');

/* =============== ABOUT: words light up while scrolling =============== */
const aboutBig = $('#aboutBig');
aboutBig.innerHTML = aboutBig.textContent.split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ');
const aboutWords = $$('.w', aboutBig);

/* =============== WORK =============== */
$('#tiles').innerHTML = PROJECTS.map((p, i) => `
  <a class="tile t${i % 4}" href="${projectHref(p.slug)}" data-cursor="View">
    <div class="tile-media"><img src="${p.cover}" alt="${p.name} — ${p.category}" loading="lazy"></div>
    <div class="tile-cap"><b>${p.name}</b><span>${p.category}</span><span>${p.year}</span></div>
  </a>`).join('');

/* =============== INDEX =============== */
$('#indexList').innerHTML = PROJECTS.map((p, i) => `
  <li><a href="${projectHref(p.slug)}" data-cursor="Open">
    <span class="ix-thumb"><img src="${p.cover}" alt="" loading="lazy"></span>
    <span class="ix-name">${p.name}</span>
    <span class="ix-cat">${p.category}</span>
    <span class="ix-year">${p.year}</span>
  </a></li>`).join('');

/* =============== COLLECTIONS: images drop in on hover =============== */
const colList = $('#colList'), colDrop = $('#colDrop');
colList.innerHTML = COLLECTIONS.map((c, i) => `
  <li><a href="${/^https?:/.test(c.link) ? c.link : projectHref(c.link)}" data-i="${i}" data-cursor="Open">
    <span class="col-num">${pad(i + 1)}</span><span class="col-name">${c.name}</span><span class="col-note">${c.note}</span><span class="col-count">(${pad(c.images.length)})</span>
  </a></li>`).join('');
let dropTimers = [];
function dropImages(c, anchor) {
  dropTimers.forEach(clearTimeout); dropTimers = [];
  colDrop.innerHTML = '';
  const r = anchor.getBoundingClientRect();
  const host = colDrop.parentElement.getBoundingClientRect();
  c.images.forEach((src, k) => {
    const el = document.createElement('img');
    el.src = src; el.alt = '';
    el.className = 'drop';
    el.style.left = (r.left - host.left + r.width * 0.55 + k * 70) + 'px';
    el.style.top = (r.top - host.top - 60) + 'px';
    el.style.setProperty('--rot', ((k - 1) * 9 + (Math.random() * 6 - 3)).toFixed(1) + 'deg');
    colDrop.appendChild(el);
    dropTimers.push(setTimeout(() => el.classList.add('in'), 30 + k * 90));
  });
}
if (finePointer) {
  $$('a', colList).forEach(a => a.addEventListener('mouseenter', () => dropImages(COLLECTIONS[+a.dataset.i], a)));
  colList.addEventListener('mouseleave', () => { $$('.drop', colDrop).forEach(d => d.classList.remove('in')); });
}

/* =============== PROJECT WALL =============== */
const wallRows = $$('.wall-row').map((row, ri) => {
  const track = $('.wall-track', row);
  const order = PROJECTS.map((p, i) => PROJECTS[(i + ri * 2) % N]);
  const html = order.map(p => `<a class="wall-item" href="${projectHref(p.slug)}" data-cursor="${p.name}"><img src="${p.cover}" alt="${p.name}" loading="lazy"></a>`).join('');
  track.innerHTML = html.repeat(4);
  const state = { row, track, dir: +row.dataset.dir, x: 0, hover: false };
  row.addEventListener('mouseenter', () => { state.hover = true; });
  row.addEventListener('mouseleave', () => { state.hover = false; });
  return state;
});

/* =============== MAIN LOOP: scroll-linked motion =============== */
let lastScroll = 0, vel = 0;
function loop() {
  const y = scrollY_();
  const dy = y - lastScroll; lastScroll = y;
  vel += (dy - vel) * 0.1;

  // hero wordmark spreads a little as you leave it
  const t = Math.min(1, y / innerHeight);
  $('.wordmark').style.setProperty('--spread', t.toFixed(3));

  // about words light up
  const r = aboutBig.getBoundingClientRect();
  const prog = Math.min(1, Math.max(0, (innerHeight * 0.8 - r.top) / (r.height + innerHeight * 0.35)));
  const lit = Math.round(prog * aboutWords.length);
  aboutWords.forEach((w, i) => w.classList.toggle('on', i < lit));

  if (!reduced) {
    // project wall rows
    wallRows.forEach(w => {
      const quarter = w.track.scrollWidth / 4;
      const speed = w.hover ? 0.25 : 0.9 + Math.abs(vel) * 0.4;
      w.x += w.dir * speed;
      if (w.x <= -quarter) w.x += quarter;
      if (w.x > 0) w.x -= quarter;
      w.track.style.transform = `translate3d(${w.x}px,0,0)`;
    });
  }
  requestAnimationFrame(loop);
}
wallRows.forEach(w => { if (w.dir > 0) w.x = -w.track.scrollWidth / 4; });
requestAnimationFrame(loop);

/* =============== Open a project with the image-expand transition =============== */
document.addEventListener('click', e => {
  const a = e.target.closest('a.tile, a.hs-item, .index-list a, a.wall-item');
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey || reduced) return;
  const img = $('img', a);
  if (!img) return;
  e.preventDefault();
  expandTo(a.href, img);
});

observeReveals();
