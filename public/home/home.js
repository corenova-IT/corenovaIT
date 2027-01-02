(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const fine = matchMedia('(pointer:fine)').matches;
const EASE = 'cubic-bezier(.2,.8,.2,1)';

// Dynamic Island menu
const isle = (() => {
  const el = $('#isle'), mini = $('.mini'), row = $('.bar-row'), drop = $('#drop'), note = $('.note'), btn = $('#svcBtn');
  const small = matchMedia('(max-width:900px)');
  let state, timer, noteTimer, shownAt = 0;
  const rest = () => small.matches || scrollY > innerHeight * .5 ? 'mini' : 'bar';
  function set(s) {
    if (s === 'bar' && small.matches) s = 'drop';
    if (s === 'drop' && state !== 'drop') shownAt = performance.now();
    state = el.dataset.state = s;
    const box = { mini, bar: row, drop, note }[s];
    el.style.width = box.offsetWidth + 'px';
    el.style.height = box.offsetHeight + (s === 'drop' ? row.offsetHeight : 0) + 'px';
    el.style.borderRadius = s === 'drop' ? '32px' : '34px';
    mini.inert = s !== 'mini'; row.inert = s !== 'bar' && s !== 'drop'; drop.inert = s !== 'drop';
    btn.setAttribute('aria-expanded', s === 'drop');
    mini.setAttribute('aria-expanded', s === 'drop' || s === 'bar');
  }
  const later = (s, ms) => { clearTimeout(timer); timer = setTimeout(() => { if (state !== 'note') set(typeof s === 'function' ? s() : s); }, ms); };
  const mouse = e => e.pointerType === 'mouse' && !small.matches;

  el.addEventListener('pointerenter', e => { clearTimeout(timer); if (mouse(e) && state === 'mini') later('bar', 60); });
  el.addEventListener('pointerleave', e => { if (mouse(e)) later(rest, 260); });
  btn.addEventListener('pointerenter', e => { if (mouse(e)) later('drop', 90); });
  $$('.bar-row li a, .bar-row>a').forEach(a => a.addEventListener('pointerenter', e => { if (mouse(e) && state === 'drop') later('bar', 160); }));
  btn.addEventListener('click', () => {
    clearTimeout(timer);
    if (state !== 'drop') set('drop');
    else if (performance.now() - shownAt > 350) set('bar');
  });
  mini.addEventListener('click', () => { clearTimeout(timer); set('bar'); (small.matches ? $('.shut') : $('.home')).focus({ preventScroll: true }); });
  $('.shut').addEventListener('click', () => set('mini'));
  el.addEventListener('click', e => { if (e.target.closest('a')) { clearTimeout(timer); set(small.matches ? 'mini' : rest()); } });
  el.addEventListener('focusout', e => { if (e.relatedTarget && !el.contains(e.relatedTarget)) later(rest, 100); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && state !== rest()) { const was = state; set(rest()); if (was === 'drop') (state === 'mini' ? mini : btn).focus({ preventScroll: true }); } });
  document.addEventListener('pointerdown', e => { if (!el.contains(e.target) && state !== 'note' && state !== rest()) set(rest()); });

  // What section is on screen, and how far down the page we are
  const marks = [['#top', 'CoreNovaIT'], ['#about', 'About'], ['#services', 'Services'], ['#works', 'Work'], ['#process', 'Process'], ['#white-label', 'White Label'], ['#testimonials', 'Testimonials'], ['#faq', 'FAQ'], ['#quote', 'Get a quote'], ['#contact', 'Contact']].map(([s, n]) => [$(s), n]).filter(([m]) => m);
  const now = $('#now'), ring = $('#ring');
  let lastY = scrollY;
  function scrolled() {
    const max = document.documentElement.scrollHeight - innerHeight;
    ring.style.strokeDasharray = `${max > 0 ? scrollY / max * 100 : 0} 100`;
    let name = 'CoreNovaIT';
    marks.forEach(([m, n]) => { if (m.id !== 'top' && m.getBoundingClientRect().top < innerHeight * .45) name = n; });
    if (now.textContent !== name) { now.textContent = name; if (state === 'mini') set('mini'); }
    const moved = Math.abs(scrollY - lastY); lastY = scrollY;
    if (moved && !el.matches(':hover') && (state === 'bar' || state === 'mini') && !small.matches && state !== rest() && !el.contains(document.activeElement)) set(rest());
  }
  addEventListener('scroll', scrolled, { passive: true });
  addEventListener('resize', () => set(state === 'note' ? 'note' : rest()));
  const start = () => { set(rest()); scrolled(); };
  start(); addEventListener('load', start); document.fonts && document.fonts.ready.then(start);
  return { note(text) {
    $('#note').textContent = text; clearTimeout(timer); clearTimeout(noteTimer); set('note');
    noteTimer = setTimeout(() => set(rest()), 2600);
  } };
})();

// Scrolling bands: two identical halves so the loop has no seam
const star = '<svg class="star"><use href="#star"/></svg>';
const fill = (el, words) => { el.innerHTML = words.map(w => `<span>${w}</span>${star}`).join('').repeat(words.length > 3 ? 4 : 6); };
const [m1, m2] = $$('[data-mq]');
if (m1) fill(m1, ['Our services']);
if (m2) fill(m2, ['AI', 'Websites', 'Apps', 'CRMs', 'SaaS', 'Motion', 'Design', 'SEO']);

// Text that lights up word by word as you scroll
const says = $$('.say').map(el => {
  const n = +el.dataset.fill;
  el.innerHTML = el.textContent.trim().split(/\s+/).map((w, i) => `<span class="w${i < n ? ' on' : ''}">${w}</span>`).join(' ');
  return { el, n, w: [...el.children] };
});

// Project cards: the "View" circle follows the cursor
if (fine) $$('.work').forEach(card => {
  const dot = card.querySelector('.view');
  const move = e => { const r = card.getBoundingClientRect(); const z = document.documentElement.currentCSSZoom || 1; dot.style.translate = `${(e.clientX - r.left) / z}px ${(e.clientY - r.top) / z}px`; };
  card.addEventListener('pointerenter', move);
  card.addEventListener('pointermove', move);
});

// Work cards with several projects: the next one fades in every few seconds while
// the card is on screen, and waits while the mouse or keyboard is on it
$$('.slides').forEach(box => {
  const later = box.querySelector('template');
  const card = box.closest('.work'), pics = [box.children[0], ...later.content.children], name = card.querySelector('h3'), label = card.querySelector('.concept');
  const dots = document.createElement('span');
  dots.className = 'dots';
  dots.setAttribute('aria-hidden', 'true');
  dots.innerHTML = pics.map((_, i) => `<i${i ? '' : ' class="on"'}></i>`).join('');
  card.append(dots);
  let at = 0, seen = false;
  const load = p => { if (!p.isConnected) box.append(p); }; // pictures in the template download only once they are added
  new IntersectionObserver(es => { seen = es[0].isIntersecting; if (seen && !calm) load(pics[at + 1] || pics[0]); }, { threshold: .3 }).observe(card);
  if (calm) return;
  setInterval(() => {
    const to = (at + 1) % pics.length, next = pics[to];
    if (!seen || document.hidden || card.matches(':hover,:focus-visible')) return;
    load(next);
    if (!next.complete || !next.naturalWidth) return; // not downloaded yet: try again next time
    [pics, [...dots.children]].forEach(set => set.forEach((e, i) => e.classList.toggle('on', i === to)));
    name.textContent = next.dataset.name;
    label.hidden = !('concept' in next.dataset);
    at = to;
    load(pics[(at + 1) % pics.length]);
  }, 3600);
});

// Numbers count up
function count(el) {
  if (calm) return;
  const to = +el.dataset.count, t0 = performance.now();
  (function f(t) {
    const k = Math.min(1, Math.max(0, (t - t0) / 1300));
    el.textContent = Math.round(to * (1 - Math.pow(1 - k, 4)));
    if (k < 1) requestAnimationFrame(f);
  })(t0);
}

// "Get a quote" buttons tick the matching interest in the form
$$('[data-pick]').forEach(a => a.addEventListener('click', () => {
  const box = $$('#form [name=interest]').find(i => i.value === a.dataset.pick);
  if (box) { box.checked = true; isle.note(`${box.value} added to your enquiry`); }
}));

// "Custom" opens a box to type in; put the cursor there
$$('#form .own-on').forEach(c => c.addEventListener('change', () => { if (c.checked) c.closest('.pick').querySelector('.own').focus({ preventScroll: true }); }));

// Remember the ad or campaign that brought the visitor, for this visit only,
// so the enquiry email can say which one it was
const AD_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'];
const adTags = AD_KEYS.map(k => [k, new URLSearchParams(location.search).get(k)]).filter(x => x[1]).map(x => x[0] + '=' + x[1].slice(0, 200)).join(' ');
try { if (adTags) sessionStorage.setItem('from', adTags + ' (landed on ' + location.pathname + ')'); } catch {}
const cameFrom = () => { try { return sessionStorage.getItem('from') || ''; } catch { return adTags; } };

// Send the enquiry to the site's contact API
$('#form')?.addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.target, sent = $('#sent'), button = form.querySelector('[type=submit]');
  const d = new FormData(form), val = k => String(d.get(k) || '').trim();
  const extra = [['Phone', val('phone')], ['Role', val('role')], ['Heard about us', val('source')], ['Budget', val('budget') === 'Custom' ? val('budget_own') || 'Custom' : val('budget')], ['Came from', cameFrom()]]
    .filter(x => x[1]).map(x => x.join(': '));
  button.disabled = true;
  sent.className = 'sent';
  sent.textContent = 'Sending\u2026';
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: val('name'), email: val('email'), company: val('company'), service: d.getAll('interest').map(x => x === 'Custom' ? val('interest_own') || 'Custom' : x).join(', '), details: [val('message'), extra.join('\n')].filter(Boolean).join('\n\n') })
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data || !data.success) throw new Error((data && data.message) || '');
    form.reset();
    sent.textContent = data.message;
    window.gtag?.('event', 'generate_lead', { service: d.getAll('interest').join(', ') || 'Not chosen' });
  } catch (err) {
    sent.classList.add('bad');
    sent.textContent = err.message || "Couldn't send your message. Please email contact@corenovait.com.";
  }
  button.disabled = false;
});

// Filter buttons on the case studies and blog pages
$$('[data-filter]').forEach(b => b.addEventListener('click', () => {
  $$('[data-filter]').forEach(o => o.setAttribute('aria-pressed', o === b));
  $$('[data-cat]').forEach(c => { c.hidden = b.dataset.filter !== 'All' && c.dataset.cat !== b.dataset.filter; });
}));

// Links such as /contact?interest=Web+apps or ?email=... fill the form in
const asked = new URLSearchParams(location.search);
$$('#form [name=interest]').forEach(i => { if (i.value === asked.get('interest')) i.checked = true; });
if (asked.get('email') && $('#form [name=email]')) $('#form [name=email]').value = asked.get('email');

// Reveal sections as they enter
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  if (e.target.matches('.c3')) e.target.querySelectorAll('[data-count]').forEach(count);
  io.unobserve(e.target);
}), { threshold: .12 });
$$('.rv,.word').forEach(e => io.observe(e));

// Buttons lean toward the cursor
if (fine && !calm) $$('[data-magnet]').forEach(b => {
  b.addEventListener('pointermove', e => {
    const r = b.getBoundingClientRect();
    b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px,${(e.clientY - r.top - r.height / 2) * .35}px)`;
  });
  b.addEventListener('pointerleave', () => {
    b.animate([{ transform: b.style.transform || 'none' }, { transform: 'none' }], { duration: 500, easing: 'cubic-bezier(.2,1.6,.4,1)' });
    b.style.transform = '';
  });
});

// One loop drives everything tied to scroll or cursor
if (calm) { says.forEach(s => s.w.forEach(w => w.classList.add('on'))); return; }
const hero = $('[data-hero]'), ph2 = $('.ph2 video');
const bands = $$('[data-mq]').map(el => ({ el, s: +el.dataset.mq, x: 0, w: 0, st: [...el.querySelectorAll('.star')] }));
const size = () => bands.forEach(b => { b.w = b.el.scrollWidth / 2; });
size(); addEventListener('resize', size); document.fonts && document.fonts.ready.then(size);
let mx = 0, my = 0, cx = 0, cy = 0, last = scrollY, v = 0, rot = 0;
addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
(function loop() {
  const y = scrollY, vh = innerHeight;
  v += (Math.max(-60, Math.min(60, y - last)) - v) * .12; last = y;
  cx += (mx - cx) * .06; cy += (my - cy) * .06;
  if (hero && y < vh * 1.2) {
    hero.style.transform = `translate3d(${cx * -26}px,${y * .16 + cy * -16}px,0) scale(${1 + y * .00012})`;
  }
  rot += .35 + Math.abs(v) * .25;
  // read every position first and only then write, so the page is laid out once per frame
  const seenAt = r => r.bottom > -100 && r.top < vh + 100;
  const br = bands.map(b => b.el.parentNode.getBoundingClientRect());
  const f = ph2.parentNode.getBoundingClientRect();
  const sr = says.map(s => s.el.getBoundingClientRect());
  bands.forEach((b, k) => {
    b.x += b.s * (1.1 + Math.abs(v) * .35);
    if (b.w) b.x = ((b.x % b.w) - b.w) % b.w;
    if (!seenAt(br[k])) return;
    b.el.style.transform = `translate3d(${b.x}px,0,0)`;
    b.st.forEach(s => { s.style.transform = `rotate(${rot * Math.sign(b.s)}deg)`; });
  });
  if (seenAt(f)) ph2.style.transform = `scale(1.12) translateY(${f.top / vh * -4}%)`;
  says.forEach((s, k) => {
    const r = sr[k];
    const n = Math.max(s.n, Math.min(s.w.length, Math.round((vh * .78 - r.top) / (vh * .28 + r.height) * s.w.length)));
    if (n === s.lit) return;
    s.lit = n;
    s.w.forEach((w, i) => w.classList.toggle('on', i < n));
  });
  requestAnimationFrame(loop);
})();
})();
// Sound on and off for the product video
document.querySelectorAll('.snd').forEach(b => b.addEventListener('click', () => {
  const v = b.parentNode.querySelector('video');
  v.muted = !v.muted;
  b.setAttribute('aria-pressed', !v.muted);
  b.setAttribute('aria-label', v.muted ? 'Turn sound on' : 'Turn sound off');
  only(v);
  if (b.matches(':focus:not(:focus-visible)')) b.blur();
}));
// Only one video plays at a time: the one nearest the middle of the screen.
// It is chosen once scrolling pauses, because starting videos mid-scroll makes the page stutter.
const still = matchMedia('(prefers-reduced-motion: reduce)');
const shown = new Set();
const videos = [...document.querySelectorAll('video')];
const play = v => v.play().catch(() => {});
function only(best) {
  shown.clear();
  videos.forEach(v => { if (v !== best) v.pause(); });
  if (!best) return;
  shown.add(best);
  if (best.paused) play(best);
}
function pick() {
  let best = null, nearest = Infinity;
  if (!still.matches) videos.forEach(v => {
    const r = v.getBoundingClientRect();
    const visible = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
    // at least half of it (or half the screen, for tall ones) has to be in view
    if (!r.width || visible < Math.min(r.height, innerHeight) * .5) return;
    const off = Math.abs((r.top + r.bottom) / 2 - innerHeight / 2);
    if (off < nearest) { nearest = off; best = v; }
  });
  only(best);
}
let waiting = 0;
const later = () => { clearTimeout(waiting); waiting = setTimeout(pick, 160); };
addEventListener('scroll', later, { passive: true });
addEventListener('resize', later);
// a video that has left the screen stops at once
const gone = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) { shown.delete(e.target); e.target.pause(); }
}));
videos.forEach(v => {
  // a video stays hidden behind its still picture until it really plays, so phones never show a play button
  v.addEventListener('playing', () => v.classList.add('on'));
  gone.observe(v);
});
pick();
addEventListener('load', pick);
// Each card gets its cover picture shortly before it is reached, also for visitors who see no motion
const covers = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  covers.unobserve(e.target);
  e.target.classList.add('near');
}), { rootMargin: '100% 0px' });
document.querySelectorAll('.pic.film').forEach(p => covers.observe(p));
// Portfolio films start downloading about a screen and a half before they are reached,
// except for visitors who have asked their phone to save data
const early = new IntersectionObserver(es => es.forEach(e => {
  const v = e.target;
  if (!e.isIntersecting || still.matches || navigator.connection?.saveData) return;
  early.unobserve(v);
  v.preload = 'auto';
  // load() would cancel a film that has already been told to play
  if (!shown.has(v) && !v.readyState) v.load();
}), { rootMargin: '150% 0px' });
document.querySelectorAll('.pic.film video').forEach(v => early.observe(v));
// Phones that block autoplay (battery or data saver) allow it after the first touch
['touchend', 'click'].forEach(t => addEventListener(t, () => shown.forEach(v => { if (v.paused) play(v); }), { passive: true }));
