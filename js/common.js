/* Shared behaviour for every page: smooth scroll, header, cursor, reveals, clock. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const pad = (n, l = 2) => String(n).padStart(l, '0');
const store = {
  get(k) { try { return sessionStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { sessionStorage.setItem(k, v); } catch {} },
};

/* ---------- Smooth scroll ---------- */
let lenis = null;
if (window.Lenis && !reduced) {
  lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
  (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now());
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const target = a.getAttribute('href') === '#top' ? 0 : $(a.getAttribute('href'));
  if (target === null) return;
  e.preventDefault();
  lenis ? lenis.scrollTo(target, { duration: 1.4 }) : (target === 0 ? scrollTo({ top: 0, behavior: 'smooth' }) : target.scrollIntoView({ behavior: 'smooth' }));
});
const scrollY_ = () => (lenis ? lenis.scroll : scrollY);

/* ---------- Header: hide on scroll down, solid after hero ---------- */
const header = $('.site-header');
let lastY = 0;
function headerTick() {
  const y = scrollY_();
  if (Math.abs(y - lastY) > 3) {
    header.classList.toggle('hide', y > lastY && y > 240);
    lastY = y;
  }
  requestAnimationFrame(headerTick);
}
if (header) headerTick();

/* ---------- Mobile menu ---------- */
const menuBtn = $('.menu-btn');
if (menuBtn) {
  const setMenu = open => {
    document.body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.textContent = open ? 'Close' : 'Menu';
    if (lenis) open ? lenis.stop() : lenis.start();
  };
  menuBtn.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('.nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
}

/* ---------- Cursor: a ring that grows with a label on links ---------- */
if (finePointer && !reduced) {
  const cursor = document.createElement('div');
  cursor.className = 'cursor';
  cursor.innerHTML = '<span></span>';
  document.body.appendChild(cursor);
  const label = $('span', cursor);
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
  addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; cursor.classList.add('on'); });
  document.addEventListener('pointerleave', () => cursor.classList.remove('on'));
  (function move() {
    cx += (x - cx) * 0.2; cy += (y - cy) * 0.2;
    cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    requestAnimationFrame(move);
  })();
  document.addEventListener('pointerover', e => {
    const t = e.target.closest('[data-cursor], a, button');
    cursor.classList.toggle('link', !!t && !t.dataset.cursor);
    cursor.classList.toggle('label', !!(t && t.dataset.cursor));
    label.textContent = t && t.dataset.cursor ? t.dataset.cursor : '';
  });
}

/* ---------- Split headings into masked lines for the reveal ---------- */
function splitLines(el) {
  const html = el.innerHTML.split(/<br\s*\/?>/i);
  el.innerHTML = html.map((line, i) => `<span class="ln"><span style="transition-delay:${i * 90}ms">${line.trim()}</span></span>`).join('');
}
$$('[data-lines]').forEach(splitLines);

/* ---------- Reveal on view ---------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    if (el.dataset.count !== undefined && !reduced) {
      // ease-out cubic: starts at 0, rises monotonically, never overshoots the target
      const end = Math.max(0, +el.dataset.count || 0), t0 = performance.now();
      (function step(now) {
        const t = Math.min(1, Math.max(0, (now - t0) / 1400));
        el.textContent = Math.min(end, Math.max(0, Math.round(end * (1 - Math.pow(1 - t, 3)))));
        if (t < 1) requestAnimationFrame(step); else el.textContent = end;
      })(t0);
    }
    el.classList.add('in');
    io.unobserve(el);
  });
}, { threshold: 0.15, rootMargin: '0px 0px -5% 0px' });
const observeReveals = (root = document) => {
  // numbers ship with their final value; only zero them when we are about to animate
  if (!reduced) $$('[data-count]', root).forEach(el => { if (!el.dataset.armed) { el.dataset.armed = '1'; el.textContent = '0'; } });
  $$('.reveal, [data-lines], [data-count]', root).forEach(el => io.observe(el));
};

/* ---------- Clock + year ---------- */
function startClock() {
  const timeEl = $('#localTime');
  if (timeEl) {
    const tick = () => { timeEl.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Cairo' }).format(new Date()) + ' — Egypt'; };
    tick(); setInterval(tick, 30000);
  }
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}
startClock();

/* ---------- Page transition: an image grows to full screen, then we navigate ---------- */
function expandTo(href, imgEl) {
  const r = imgEl.parentElement.getBoundingClientRect();
  const o = document.createElement('div');
  o.className = 'pt';
  o.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;
  const im = document.createElement('img');
  im.src = imgEl.currentSrc || imgEl.src; im.alt = '';
  o.appendChild(im);
  document.body.appendChild(o);
  store.set('mzExpand', '1');
  const anim = o.animate(
    [{ left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: '6px' },
     { left: '0px', top: '0px', width: innerWidth + 'px', height: innerHeight + 'px', borderRadius: '0px' }],
    { duration: 850, easing: 'cubic-bezier(.77,0,.18,1)', fill: 'forwards' });
  anim.onfinish = () => { location.href = href; };
}
/* coming back with the browser's Back button: drop a stale overlay */
addEventListener('pageshow', e => { if (e.persisted) $$('.pt').forEach(o => o.parentNode.removeChild(o)); });

/* ---------- Letter roll on nav links ---------- */
function rollify(el) {
  if (el.dataset.rolled) return;
  const text = el.textContent;
  el.dataset.rolled = '1';
  el.setAttribute('aria-label', text.trim());
  const wrap = document.createElement('span');
  wrap.className = 'roll';
  wrap.setAttribute('aria-hidden', 'true');
  [...text].forEach((ch, i) => {
    const s = document.createElement('span');
    s.style.transitionDelay = (i * 18) + 'ms';
    s.textContent = ch === ' ' ? ' ' : ch;
    wrap.appendChild(s);
  });
  el.textContent = '';
  el.appendChild(wrap);
}
if (finePointer && !reduced) $$('.nav a, .pill-lg').forEach(rollify);

/* Safety net: reveal anything already on screen (e.g. after jumping with a link) */
setInterval(() => {
  $$('.reveal:not(.in), [data-lines]:not(.in)').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) el.classList.add('in');
  });
}, 400);

/* ---------- Responsive images: srcset + width/height from the generated size manifest ---------- */
const absUrl = s => (/^(https?:|\/|data:)/.test(s) ? s : '/' + s);
function pic(src, alt, { sizes = '100vw', cls = '', eager = false, attrs = '' } = {}) {
  const u = absUrl(src), m = (window.MEDIA || {})[u];
  const small = m && m[0] > 900 ? u.replace(/\.webp$/, '-800.webp') : null;
  const set = small ? ` srcset="${small} 800w, ${u} ${m[0]}w" sizes="${sizes}"` : '';
  const dim = m ? ` width="${m[0]}" height="${m[1]}"` : '';
  const load = eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"';
  return `<img src="${u}"${set}${dim}${load}${cls ? ` class="${cls}"` : ''} alt="${String(alt ?? '').replace(/"/g, '&quot;')}"${attrs}>`;
}
const workHref = slug => `/work/${encodeURIComponent(slug)}/`;

/* ---------- Image protection (deterrent): no right-click save, no drag-out, no long-press save ---------- */
const PROTECT = 'img, video, picture, .cs-img, .tile-media, .fl, .ix-preview, .cs-cover, .cs-next-img';
document.addEventListener('contextmenu', e => { if (e.target.closest(PROTECT)) e.preventDefault(); });
document.addEventListener('dragstart', e => { if (e.target.closest(PROTECT)) e.preventDefault(); });
