/* Home page: welcome, hero, selected work, all-work list with hover preview. */
const imgs = PROJECTS.map(p => p.thumb || p.cover);
const projectHref = workHref;
const N = PROJECTS.length;
$('#indexCount').textContent = `${pad(N)} projects`;

/* =============== WELCOME (first visit) ===============
   The hero itself is the welcome screen: project images float around the
   ZAKY wordmark and follow the mouse. "Enter" sends them away and the page opens. */
const floaters = $('#floaters');
const ROLES = ['Brand identity designer', 'Strategy, identity & art direction', 'Based in Egypt — working worldwide'];
const SPOTS = [ // left %, top %, width vw, depth
  [7, 20, 12, 1.2], [79, 15, 11, 0.8], [17, 64, 10, 0.9], [69, 62, 13, 1.3], [44, 10, 8, 0.6], [89, 46, 8, 1.0], [2, 44, 7, 0.7],
];
const floatImgs = PROJECTS.filter(p => !p.noFloat).map(p => absUrl(p.cover).replace(/\.webp$/, '-800.webp'));   // logo collections stay out of the welcome screen
floaters.innerHTML = SPOTS.map((s, i) => `<span class="fl" style="left:${s[0]}%;top:${s[1]}%;--w:${s[2]}vw;--i:${i}" data-d="${s[3]}"><img src="${floatImgs[i % floatImgs.length]}" alt="" decoding="async"></span>`).join('');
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
    setTimeout(() => { im.src = floatImgs[(floatImgs.indexOf(im.getAttribute('src')) + 1) % floatImgs.length]; f.classList.toggle('flip', false); }, 300);
  }, 1400);
}
let autoEnter = 0;
function openWelcome() {
  welcomeOn = true;
  scrollTo(0, 0); lenis && lenis.scrollTo(0, { immediate: true });
  document.body.classList.add('welcome-on');
  document.body.classList.toggle('entered', false);
  document.documentElement.classList.add('intro-lock');
  lenis && lenis.stop();
  cycleRole();
  requestAnimationFrame(floatTick);
  clearTimeout(autoEnter);
  autoEnter = setTimeout(enterSite, 2500);    // the intro never holds the visitor for long
}
function enterSite() {
  if (!welcomeOn || document.body.classList.contains('entered')) return;
  clearTimeout(autoEnter); clearInterval(roleTimer); clearInterval(shuffleTimer);
  document.body.classList.add('entered');
  document.documentElement.classList.toggle('intro-lock', false);
  lenis && lenis.start();
  setTimeout(() => { document.body.classList.toggle('welcome-on', false); welcomeOn = false; }, 1200);
  store.set('mzEntered', '1');
}
$('#enterBtn').addEventListener('click', enterSite);
$('#skipIntro').addEventListener('click', enterSite);
addEventListener('keydown', e => { if (welcomeOn && ['Enter', 'Escape', ' ', 'ArrowDown', 'PageDown'].includes(e.key)) enterSite(); });
/* scrolling or swiping also dismisses the intro */
addEventListener('wheel', e => { if (welcomeOn && Math.abs(e.deltaY) > 4) enterSite(); }, { passive: true });
addEventListener('touchmove', () => { if (welcomeOn) enterSite(); }, { passive: true });
$('#replayIntro').addEventListener('click', openWelcome);
document.body.classList.add('ready');
if (!(store.get('mzEntered') || reduced || location.hash)) openWelcome();

/* =============== ABOUT: words light up while scrolling =============== */
const aboutBig = $('#aboutBig');
aboutBig.innerHTML = aboutBig.textContent.split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ');
const aboutWords = $$('.w', aboutBig);

/* =============== SELECTED WORK: the first FEATURED projects =============== */
const featured = PROJECTS.slice(0, FEATURED);
$('#workCount').textContent = `${pad(featured.length)} projects`;
$('#tiles').innerHTML = featured.map((p, i) => `
  <a class="tile t${i % 4}" href="${projectHref(p.slug)}" data-cursor="View">
    <div class="tile-media${p.thumbFit === 'contain' ? ' fit-contain' : ''}">${pic(p.thumb || p.cover, `${p.name} — ${p.tagline}`, { sizes: '(max-width: 1000px) 100vw, 50vw' })}</div>
    <div class="tile-cap"><span class="tile-num">${pad(i + 1)}</span><b>${p.name}</b><span class="tile-meta">${p.category} — ${p.year}</span><p class="tile-line">${p.tagline}</p></div>
  </a>`).join('');

/* =============== ALL WORK: a list; hovering a row shows its image =============== */
$('#indexList').innerHTML = PROJECTS.map((p, i) => `
  <li><a href="${projectHref(p.slug)}" data-img="${p.thumb || p.cover}" data-cursor="Open">
    <span class="ix-num">${pad(i + 1)}</span>
    <span class="ix-name">${p.name}</span>
    <span class="ix-cat">${p.category}</span>
    <span class="ix-year">${p.year}</span>
  </a></li>`).join('');
const ixPrev = $('#ixPreview'), ixImg = $('img', ixPrev);
let px = innerWidth / 2, py = innerHeight / 2, ptx = px, pty = py;
addEventListener('pointermove', e => { ptx = e.clientX; pty = e.clientY; });
(function prevTick() {
  px += (ptx - px) * 0.14; py += (pty - py) * 0.14;
  ixPrev.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%) rotate(${(ptx - px) * 0.03}deg)`;
  requestAnimationFrame(prevTick);
})();
if (finePointer) {
  $$('a', $('#indexList')).forEach(a => a.addEventListener('mouseenter', () => { ixImg.src = a.dataset.img; ixPrev.classList.add('on'); }));
  $('#indexList').addEventListener('mouseleave', () => ixPrev.classList.toggle('on', false));
}

/* =============== MAIN LOOP: scroll-linked motion =============== */
let lastScroll = 0, vel = 0;
function loop() {
  const y = scrollY_();
  const dy = y - lastScroll; lastScroll = y;
  vel += (dy - vel) * 0.1;


  // about words light up
  const r = aboutBig.getBoundingClientRect();
  const prog = Math.min(1, Math.max(0, (innerHeight * 0.8 - r.top) / (r.height + innerHeight * 0.35)));
  const lit = Math.round(prog * aboutWords.length);
  aboutWords.forEach((w, i) => w.classList.toggle('on', i < lit));

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

/* =============== Open a project with the image-expand transition =============== */
document.addEventListener('click', e => {
  const a = e.target.closest('a.tile, .index-list a');
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey || reduced) return;
  const img = $('img', a) || (a.dataset.img && ixImg.src ? ixImg : null);
  if (!img) return;
  e.preventDefault();
  expandTo(a.href, img);
});

/* =============== CLIENTS & TESTIMONIALS — shown only when real content exists =============== */
(() => {
  const S = window.SITE || {}, logos = (S.clients || []).filter(c => c && c.logo), quotes = (S.testimonials || []).filter(t => t && t.quote);
  if (!logos.length && !quotes.length) return;
  const sec = $('#clients'); sec.hidden = false;
  $('#clientLogos').innerHTML = logos.map(c => `<li><img src="${c.logo}" alt="${c.name || ''}" loading="lazy"></li>`).join('');
  $('#testimonials').innerHTML = quotes.map(t => `<figure class="testimonial reveal"><blockquote>“${t.quote}”</blockquote><figcaption>${t.name || ''}${t.role ? ` — ${t.role}` : ''}</figcaption></figure>`).join('');
})();

/* touch devices get a hint that matches what they can do */
if (!finePointer) { const hint = $('#indexHint'); if (hint) hint.textContent = 'Every project in one place — tap to open.'; }

observeReveals();
