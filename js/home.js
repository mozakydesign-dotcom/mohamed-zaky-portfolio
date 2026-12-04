/* Home page: intro, hero scroll effect, horizontal work gallery. */

/* ---------- Work: horizontal gallery (pinned on desktop) ---------- */
const hs = $('#hs'), track = $('#hsTrack');
track.innerHTML = PROJECTS.map((p, i) => `
  <a class="panel" href="project.html?p=${encodeURIComponent(p.slug)}" data-cursor="View case" style="--accent:${p.accent}">
    <div class="panel-media">
      <img src="${p.cover}" alt="${p.name} — ${p.category}" loading="${i < 2 ? 'eager' : 'lazy'}">
      <span class="panel-name">${p.name}</span>
    </div>
    <div class="panel-meta">
      <span>${pad(i + 1)}</span><span>${p.category}</span><span>${p.year}</span><span class="panel-cta">View case study →</span>
    </div>
  </a>`).join('') + `
  <a class="panel panel-end" href="https://www.behance.net/mohamedzaky1" target="_blank" rel="noopener" data-cursor="Behance">
    <span class="panel-end-text">More work<br>on <em>Behance</em> ↗</span>
  </a>`;
$('#hsTotal').textContent = pad(PROJECTS.length);

const panels = $$('.panel', track);
const desktopPin = matchMedia('(min-width: 901px)');
let hsMax = 0;
function sizeHs() {
  if (!desktopPin.matches || reduced) { hs.style.height = ''; track.style.transform = ''; return; }
  hsMax = Math.max(0, track.scrollWidth - innerWidth);
  hs.style.height = (hsMax + innerHeight) + 'px';
}
addEventListener('resize', sizeHs);
desktopPin.addEventListener('change', sizeHs);
addEventListener('load', sizeHs);
sizeHs();

let hsX = 0, hsPrev = 0;
const bar = $('#hsBar'), count = $('#hsCount');
function hsTick() {
  if (desktopPin.matches && !reduced && hsMax > 0) {
    const r = hs.getBoundingClientRect();
    const t = Math.min(1, Math.max(0, -r.top / (hs.offsetHeight - innerHeight)));
    hsX += (t * hsMax - hsX) * 0.12;
    const vel = Math.max(-1, Math.min(1, (hsX - hsPrev) / 60));
    hsPrev = hsX;
    track.style.transform = `translate3d(${-hsX}px,0,0)`;
    track.style.setProperty('--skew', (vel * -3).toFixed(2) + 'deg');
    bar.style.transform = `scaleX(${t})`;
    const center = hsX + innerWidth / 2;
    let active = 0;
    panels.forEach((pn, i) => {
      const mid = pn.offsetLeft + pn.offsetWidth / 2;
      const d = (mid - center) / innerWidth;           // -1..1 across the screen
      pn.style.setProperty('--px', Math.max(-7, Math.min(7, d * -7)).toFixed(2) + '%');
      if (i < PROJECTS.length && mid - pn.offsetWidth / 2 < center) active = i;
    });
    count.textContent = pad(active + 1);
  }
  requestAnimationFrame(hsTick);
}
hsTick();

/* Card → case study: the image grows to fill the screen, then the page opens */
panels.slice(0, PROJECTS.length).forEach(pn => pn.addEventListener('click', e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || reduced) return;
  e.preventDefault();
  expandTo(pn.href, $('img', pn));
}));

/* ---------- Hero: letters drift apart on scroll ---------- */
const wordmark = $('.wordmark');
function heroTick() {
  const y = scrollY_();
  const t = Math.min(1, y / innerHeight);
  wordmark.style.setProperty('--spread', t.toFixed(3));
  requestAnimationFrame(heroTick);
}
if (!reduced) heroTick();

/* ---------- Intro: once per visit ---------- */
const intro = $('#intro');
function finishIntro() {
  intro.classList.add('out');
  document.documentElement.classList.remove('intro-lock');
  lenis && lenis.start();
  document.body.classList.add('ready');
  setTimeout(() => intro.classList.add('gone'), 1200);
  store.set('mzIntro2', '1');
}
function playIntro() {
  intro.classList.remove('out', 'gone', 'play');
  void intro.offsetWidth;
  document.documentElement.classList.add('intro-lock');
  lenis && lenis.stop();
  document.body.classList.remove('ready');
  intro.classList.add('play');
  setTimeout(finishIntro, 2200);
}
if (reduced || store.get('mzIntro2')) { intro.classList.add('gone'); document.body.classList.add('ready'); }
else playIntro();
$('#replayIntro').addEventListener('click', () => {
  lenis ? lenis.scrollTo(0, { immediate: true }) : scrollTo(0, 0);
  playIntro();
});

observeReveals();
