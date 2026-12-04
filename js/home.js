/* Home page: splash, hero, work tiles, index, collections, project wall. */
const imgs = PROJECTS.map(p => p.cover);
const projectHref = slug => `project.html?p=${encodeURIComponent(slug)}`;
const N = PROJECTS.length;
$('#spCount').textContent = pad(N);
$('#workCount').textContent = `${pad(N)} projects`;
$('#indexCount').textContent = pad(N);

/* =============== SPLASH =============== */
const splash = $('#splash');
const stage = $('#spStage');
let lineSet = 0, imgCursor = 0, splashTimer = 0, splashBusy = false;

function renderLines(set) {
  const lines = SPLASH_LINES[set];
  stage.innerHTML = lines.map(line => {
    const parts = line.split(/(\[img\])/).filter(Boolean).flatMap(part => {
      if (part === '[img]') {
        const src = imgs[imgCursor++ % imgs.length];
        return [`<span class="sp-pill" data-depth="${(0.6 + Math.random() * 0.8).toFixed(2)}"><img src="${src}" alt=""></span>`];
      }
      return part.trim().split(/\s+/).map(w => `<span class="sp-w">${w}</span>`);
    });
    return `<div class="sp-line">${parts.map((p, i) => `<span class="sp-mask"><span class="sp-in" style="transition-delay:${i * 45}ms">${p}</span></span>`).join(' ')}</div>`;
  }).join('');
  requestAnimationFrame(() => requestAnimationFrame(() => stage.classList.add('show')));
}
function nextLines(dir = 1) {
  if (splashBusy) return;
  splashBusy = true;
  stage.classList.remove('show');
  stage.classList.add('hide');
  setTimeout(() => {
    stage.classList.remove('hide');
    lineSet = (lineSet + dir + SPLASH_LINES.length) % SPLASH_LINES.length;
    renderLines(lineSet);
    setTimeout(() => { splashBusy = false; }, 700);
  }, 520);
}
function startSplashCycle() { clearInterval(splashTimer); splashTimer = setInterval(() => nextLines(1), 3600); }

/* the pills follow the mouse at different depths */
let spx = 0, spy = 0, sptx = 0, spty = 0;
splash.addEventListener('pointermove', e => { sptx = e.clientX / innerWidth - 0.5; spty = e.clientY / innerHeight - 0.5; });
function splashTick() {
  if (splash.classList.contains('gone')) return;
  spx += (sptx - spx) * 0.08; spy += (spty - spy) * 0.08;
  $$('.sp-pill', stage).forEach(pl => {
    const d = +pl.dataset.depth;
    pl.style.transform = `translate(${spx * 40 * d}px, ${spy * 26 * d}px) rotate(${spx * 6 * d}deg)`;
  });
  $$('.sp-w', stage).forEach((w, i) => { w.style.transform = `translate(${spx * -8 * ((i % 3) + 1) * 0.5}px, ${spy * -5}px)`; });
  requestAnimationFrame(splashTick);
}
/* wheel / swipe on the splash changes the line */
let wheelLock = 0;
splash.addEventListener('wheel', e => {
  e.preventDefault();
  const now = Date.now();
  if (now - wheelLock < 900 || Math.abs(e.deltaY) < 8) return;
  wheelLock = now; nextLines(e.deltaY > 0 ? 1 : -1); startSplashCycle();
}, { passive: false });
let touchY = null;
splash.addEventListener('touchstart', e => { touchY = e.touches[0].clientY; }, { passive: true });
splash.addEventListener('touchend', e => {
  if (touchY === null) return;
  const dy = touchY - e.changedTouches[0].clientY; touchY = null;
  if (Math.abs(dy) > 40) { nextLines(dy > 0 ? 1 : -1); startSplashCycle(); }
});

function openSplash() {
  splash.classList.remove('out', 'gone');
  document.documentElement.classList.add('intro-lock');
  lenis && lenis.stop();
  document.body.classList.remove('ready');
  lineSet = 0; renderLines(0); startSplashCycle(); splashTick();
}
function enterSite() {
  clearInterval(splashTimer);
  splash.classList.add('out');
  document.documentElement.classList.remove('intro-lock');
  lenis && (lenis.start(), lenis.scrollTo(0, { immediate: true }));
  setTimeout(() => document.body.classList.add('ready'), 350);
  setTimeout(() => splash.classList.add('gone'), 1300);
  store.set('mzEntered', '1');
}
$('#enterBtn').addEventListener('click', enterSite);
addEventListener('keydown', e => { if (e.key === 'Enter' && !splash.classList.contains('gone') && document.activeElement === document.body) enterSite(); });
$('#replayIntro').addEventListener('click', openSplash);
if (store.get('mzEntered') || reduced || location.hash) { splash.classList.add('gone'); document.body.classList.add('ready'); }
else openSplash();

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
const mq = $('#workMarquee');
mq.innerHTML = Array(6).fill('<span>Selected work</span><i>✳</i>').join('');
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
let lastScroll = 0, vel = 0, mqX = 0;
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
    // work marquee: always moving, faster with scroll
    const half = mq.scrollWidth / 2;
    mqX -= 1.2 + Math.abs(vel) * 0.8;
    if (mqX <= -half) mqX += half;
    mq.style.transform = `translate3d(${mqX}px,0,0)`;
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
