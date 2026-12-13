/* Case study page — built from js/projects.js */
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const slug = new URLSearchParams(location.search).get('p');
const index = Math.max(0, PROJECTS.findIndex(p => p.slug === slug));
const p = PROJECTS[index];
const next = PROJECTS[(index + 1) % PROJECTS.length];

document.title = `${p.name} — Case study — Mohamed Zaky`;
document.querySelector('meta[name="description"]')?.setAttribute('content', `${p.name}: ${p.tagline} A brand identity case study by Mohamed Zaky.`);
{ const l = document.createElement('link'); l.rel = 'canonical'; l.href = `https://mohamed-zaky-portfolio.vercel.app/project.html?p=${encodeURIComponent(p.slug)}`; document.head.appendChild(l); }
document.documentElement.style.setProperty('--accent', p.accent);
/* Each case study wears its brand: fonts, colours and type style come from project.theme */
const t = p.theme;
if (t) {
  if (t.fonts) {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = `https://fonts.googleapis.com/css2?family=${t.fonts}&display=swap`;
    document.head.appendChild(l);
  }
  const lum = hex => { const n = parseInt(hex.slice(1), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000; };
  const dark = lum(t.bg) < 128;
  document.body.classList.remove('light'); document.body.classList.add('themed', dark ? 'dark' : 'light');
  const st = document.body.style;
  st.background = t.bg;
  [['--bg', t.bg], ['--fg', t.fg], ['--muted', t.muted], ['--line', t.line], ['--panel', t.panel || t.fg], ['--panel-fg', t.panelFg || t.bg],
   ['--cs-display', t.display], ['--cs-body', t.body], ['--cs-weight', t.weight], ['--cs-track', t.track], ['--cs-body-size', t.bodySize || 1]]
    .forEach(([k, v]) => v !== undefined && st.setProperty(k, v));
  if (t.upper) document.body.classList.add('cs-upper');
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t.bg);
}

const img = (src, alt, cls = '') => `<figure class="cs-img ${cls} reveal"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></figure>`;

const render = {
  text: b => `
    <section class="cs-text">
      <p class="cs-label">${esc(b.label || '')}</p>
      <div class="cs-body">${[].concat(b.text || []).map(t => `<p class="reveal">${esc(t)}</p>`).join('')}</div>
    </section>`,
  quote: b => `<blockquote class="cs-quote" data-lines>${esc(b.text)}</blockquote>`,
  image: b => `<div class="cs-block">${img(b.src, b.alt || p.name, b.board ? 'board' : '')}${b.caption ? `<p class="cs-caption">${esc(b.caption)}</p>` : ''}</div>`,
  video: b => `<div class="cs-block"><figure class="cs-img cs-video${b.blend ? ' blend' : ''} reveal"><video src="${esc(b.src)}" ${b.poster ? `poster="${esc(b.poster)}"` : ''} autoplay muted loop playsinline preload="metadata" aria-label="${esc(b.alt || p.name + ' animation')}"></video></figure></div>`,
  images: b => `<div class="cs-block cs-row-imgs" style="--n:${Math.min(4, (b.src || []).length)}">${(b.src || []).map((s, k) => img(s, [].concat(b.alt || [])[k] || p.name, b.board ? 'board' : '')).join('')}</div>`,
  palette: b => `
    <section class="cs-text">
      <p class="cs-label">${esc(b.label || 'Colour')}</p>
      <div class="palette reveal">${(b.colors || []).map(c => `
        <div class="pal" style="--c:${esc(c.hex)};--w:${+c.pct || 1}">
          <span class="pal-name">${esc(c.name || '')}</span>
          <span class="pal-hex">${esc(String(c.hex).toUpperCase())}${c.pct ? ` · ${+c.pct}%` : ''}</span>
        </div>`).join('')}
      </div>
    </section>`,
  keywords: b => `
    <section class="cs-text">
      <p class="cs-label">${esc(b.label || 'Personality')}</p>
      <ul class="keywords">${(b.words || []).map((w, i) => `<li class="reveal" style="transition-delay:${i * 60}ms">${esc(w)}</li>`).join('')}</ul>
    </section>`,
};

const blocksHTML = (p.blocks || []).map(b => (render[b.type] ? render[b.type](b) : '')).join('');
const facts = Object.assign({}, p.type && p.type !== 'TODO' ? { Type: p.type } : {}, p.client ? { Client: p.client } : {}, p.info || {});
const infoHTML = Object.entries(facts).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
const creditsHTML = (p.credits || []).length ? `
  <section class="cs-credits">
    <div class="cs-credits-head"><span>Credits</span><span>(${pad(p.credits.length)})</span></div>
    ${p.credits.map(c => `<div class="credit reveal"><span>${esc(c.role)}</span><b>${esc(c.name)}</b></div>`).join('')}
  </section>` : '';

$('#caseStudy').innerHTML = `
  <header class="cs-hero">
    <div class="cs-topline"><a href="index.html#work">← All work</a><span>${pad(index + 1)} of ${pad(PROJECTS.length)}</span></div>
    <h1 class="cs-title" data-lines style="--title-scale:${Math.min(1, 7 / Math.max(...p.name.split(' ').map(w => w.length)))}">${esc(p.name)}</h1>
    <p class="cs-tagline reveal">${esc(p.tagline)}</p>
    <dl class="cs-info reveal">${infoHTML}</dl>
  </header>
  <figure class="cs-cover${p.coverNatural ? ' natural' : ''}"><img src="${esc(p.cover)}" alt="${esc(p.coverAlt || p.name + ' — ' + p.tagline)}"></figure>
  <div class="cs-content">${blocksHTML}</div>
  ${creditsHTML}
  <section class="cs-cta reveal">
    <p class="eyebrow">Have a brand like this in mind?</p>
    <h2>Your brand could be<br>the next <em>case study.</em></h2>
    <a class="pill-lg" href="index.html#contact">Start a project →</a>
  </section>
  <a class="cs-next" href="project.html?p=${encodeURIComponent(next.slug)}" data-cursor="Next">
    <span class="eyebrow">Next project</span>
    <span class="cs-next-name">${esc(next.name)} <i>→</i></span>
    <span class="cs-next-img"><img src="${esc(next.thumb || next.cover)}" alt="" loading="lazy"></span>
  </a>`;

$$('[data-lines]', $('#caseStudy')).forEach(splitLines);
if (finePointer && !reduced) $$('.pill-lg', $('#caseStudy')).forEach(rollify);

/* Arriving from a project card: a full-screen copy of the cover shrinks into place */
if (store.get('mzExpand') && !reduced) {
  store.set('mzExpand', '');
  const target = $('.cs-cover');
  const o = document.createElement('div');
  o.className = 'pt';
  o.style.cssText = `left:0;top:0;width:${innerWidth}px;height:${innerHeight}px;border-radius:0`;
  const im = document.createElement('img');
  im.src = p.cover; im.alt = '';
  o.appendChild(im);
  document.body.appendChild(o);
  target.style.opacity = '0';
  requestAnimationFrame(() => {
    const r = target.getBoundingClientRect();
    const anim = o.animate(
      [{ left: '0px', top: '0px', width: innerWidth + 'px', height: innerHeight + 'px', borderRadius: '0px' },
       { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: '6px' }],
      { duration: 1000, delay: 150, easing: 'cubic-bezier(.77,0,.18,1)', fill: 'forwards' });
    anim.onfinish = () => { target.style.opacity = ''; o.parentNode.removeChild(o); };
  });
}

/* Cover parallax */
const coverImg = $('.cs-cover img');
function parallax() {
  const r = coverImg.parentElement.getBoundingClientRect();
  const t = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
  coverImg.style.transform = `translateY(${(t * -8).toFixed(2)}%) scale(1.15)`;
  requestAnimationFrame(parallax);
}
if (!reduced) parallax();

/* videos play only while on screen */
const playWhenVisible = new IntersectionObserver(es => es.forEach(e => {
  const v = e.target;
  if (e.isIntersecting) { v.currentTime = 0; v.play().catch(() => {}); } else v.pause();
}), { threshold: 0.35 });
$$('.cs-video video').forEach(v => { v.removeAttribute('autoplay'); playWhenVisible.observe(v); });

observeReveals();
