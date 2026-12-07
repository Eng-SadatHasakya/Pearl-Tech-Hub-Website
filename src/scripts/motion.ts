// Smooth scrolling (Lenis) + scroll-driven scenes (GSAP ScrollTrigger), cursor, magnetic buttons and glare.
// Scenes are declared with data attributes in the pages, rebuilt on every view-transition page load.
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { startAura } from './aura';
import { initPortal } from './portal';
import { initRail } from './rail';
import { droneSpot, STILL } from './droneLayout';

gsap.registerPlugin(ScrollTrigger);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s)) as T[];

let lenis: Lenis | null = null;
let velocity = 0;

function once() {
  // the gradient canvas is decoration: start it after the page has loaded and gone quiet
  const aura = () => ((window as unknown as { requestIdleCallback?: (f: () => void, o?: object) => void }).requestIdleCallback || ((f: () => void) => setTimeout(f, 200)))(startAura, { timeout: 2500 });
  if (document.readyState === 'complete') aura(); else addEventListener('load', aura, { once: true });
  initPortal();
  if (!reduce) {
    lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    lenis.on('scroll', (l: Lenis) => { velocity = l.velocity; ScrollTrigger.update(); });
    gsap.ticker.add((time) => lenis!.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    (window as unknown as { __lenis: Lenis }).__lenis = lenis;
  }
  // anchor links go through Lenis
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a || !lenis) return;
    const id = a.getAttribute('href')!.slice(1);
    const el = id ? document.getElementById(id) : null;
    if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: -100 }); history.replaceState(null, '', '#' + id); }
  });

  // cursor
  if (fine && !reduce) {
    const ring = document.querySelector<HTMLElement>('.cursor');
    const dot = document.querySelector<HTMLElement>('.cursor-dot');
    const label = ring?.querySelector('span');
    if (ring && dot) {
      const xr = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' }), yr = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' });
      const xd = gsap.quickTo(dot, 'x', { duration: 0.08 }), yd = gsap.quickTo(dot, 'y', { duration: 0.08 });
      addEventListener('pointermove', (e) => { document.documentElement.classList.add('has-cursor'); xr(e.clientX); yr(e.clientY); xd(e.clientX); yd(e.clientY); }, { passive: true });
      document.addEventListener('pointerleave', () => document.documentElement.classList.remove('has-cursor'));
      document.addEventListener('pointerover', (e) => {
        const t = e.target as Element;
        const view = t.closest<HTMLElement>('[data-cursor]');
        const link = t.closest('a, button, summary, select, input, textarea, [role="tab"]');
        const h = document.documentElement;
        h.classList.toggle('cursor-view', !!view);
        h.classList.toggle('cursor-link', !view && !!link);
        if (label) label.textContent = view?.dataset.cursor || '';
      });
    }
  }

  // glare position on cards and tiles
  document.addEventListener('pointermove', (e) => {
    const c = (e.target as Element).closest<HTMLElement>('.card, .tile, [data-glare]');
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', `${e.clientX - r.left}px`); c.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });

  // phones skip drawing off-screen sections (content-visibility), so the page height settles as you scroll:
  // keep scroll scenes lined up with the real layout
  if (matchMedia('(max-width: 760px)').matches) {
    let rt = 0, lastH = 0;
    new ResizeObserver(() => {
      const h = document.body.scrollHeight; if (Math.abs(h - lastH) < 40) return; lastH = h;
      clearTimeout(rt); rt = window.setTimeout(() => { lenis?.resize(); ScrollTrigger.refresh(); }, 300);
    }).observe(document.body);
  }

  // page curtain + teardown
  document.addEventListener('astro:before-swap', () => { ScrollTrigger.getAll().forEach((t) => t.kill()); gsap.killTweensOf('*'); });
  // a new page starts at the top, or at its #section when the link named one (e.g. /services/computer-labs/#planner)
  document.addEventListener('astro:after-swap', () => {
    const el = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
    lenis?.scrollTo(0, { immediate: true });
    if (el) requestAnimationFrame(() => lenis?.scrollTo(el, { offset: -100, immediate: true }));
  });
}

/* ---------- text splitting that keeps inner markup (em, a, br) ---------- */
// Google Translate needs whole sentences: when the page is translated, text animates as one block
const originals = new Map<HTMLElement, string>();
// a language was chosen without a reload: give Google whole sentences again
addEventListener('pth:unsplit', () => {
  originals.forEach((html, el) => { gsap.killTweensOf(el.querySelectorAll('*')); el.innerHTML = html; delete el.dataset.split; el.style.opacity = '1'; });
  originals.clear();
});
const translated = () => { try { return (localStorage.getItem('pth:lang') || 'en') !== 'en'; } catch { return false; } };
function splitWords(el: HTMLElement) {
  if (translated()) return [el];
  if (el.dataset.split) return $$('.w', el);
  el.dataset.split = '1';
  originals.set(el, el.innerHTML);
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((n) => {
      if (n.nodeType === 3) {
        const parts = (n.textContent || '').split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) frag.appendChild(document.createTextNode(p));
          else { const s = document.createElement('span'); s.className = 'w'; s.textContent = p; frag.appendChild(s); }
        });
        n.parentNode!.replaceChild(frag, n);
      } else if (n.nodeType === 1 && (n as Element).tagName !== 'BR') walk(n);
    });
  };
  walk(el);
  return $$('.w', el);
}
function splitChars(el: HTMLElement) {
  if (translated()) return [el];
  const words = splitWords(el);
  const chars: HTMLElement[] = [];
  const seenEm = new Set<Element>();
  words.forEach((w) => {
    // gradient words (em) move as one piece so their gradient stays continuous
    const em = w.closest('em');
    if (em) { if (!seenEm.has(em)) { seenEm.add(em); (em as HTMLElement).style.display = 'inline-block'; chars.push(em as HTMLElement); } return; }
    const txt = w.textContent || '';
    w.textContent = '';
    w.style.display = 'inline-block'; w.style.whiteSpace = 'nowrap';
    for (const ch of txt) { const c = document.createElement('span'); c.className = 'ch'; c.textContent = ch; c.style.display = 'inline-block'; w.appendChild(c); chars.push(c); }
  });
  return chars;
}

/* ---------- home hero: a tracked feed telling Learn, Build, Show, Run ---------- */
type Chapter = { k: string; subject: string; caption: string; clip?: string; href: string; shape: string; ping?: string; spec: [string, string][] };
const pingSeen = new Map<string, boolean>();
let storyRaf = 0;
function heroStory() {
  const hero = document.querySelector<HTMLElement>('[data-story]');
  const data = document.getElementById('story-data');
  if (!hero || !data) return;
  const story = JSON.parse(data.textContent || '[]') as Chapter[];
  const feed = hero.querySelector<HTMLElement>('[data-feed]')!;
  const spec = hero.querySelector<HTMLElement>('[data-spec]');
  const scrs = $$('[data-scr]', hero);
  const btns = $$<HTMLButtonElement>('[data-ch]', hero);
  const subj = hero.querySelector('[data-subj]')!, kx = hero.querySelector('[data-kx]')!;
  const tc = hero.querySelector('[data-tc]');
  const DUR = 7000;
  let cur = 0, left = DUR, last = performance.now(), visible = true, hold = false;
  let drone: { chapter(i: number): void; destroy(): void } | null = null;
  const pad = (n: number) => String(n).padStart(2, '0');
  const esc = (t: string) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

  const video = (i: number) => scrs[i]?.querySelector('video');
  const play = (i: number) => {
    const v = video(i); if (!v) return;
    if (!v.getAttribute('src') && v.dataset.src) v.src = v.dataset.src;
    v.play().catch(() => {});
  };
  const status = (url: string) => {
    const set = (up: boolean) => { const el = spec?.querySelector('.status'); if (!el) return; el.classList.toggle('up', up); el.querySelector('.st')!.textContent = up ? 'Online now' : 'Status unknown'; };
    if (pingSeen.has(url)) return set(pingSeen.get(url)!);
    const c = new AbortController(); const to = setTimeout(() => c.abort(), 6000);
    fetch(url, { mode: 'no-cors', cache: 'no-store', signal: c.signal }).then(() => { pingSeen.set(url, true); set(true); }).catch(() => { pingSeen.set(url, false); set(false); }).finally(() => clearTimeout(to));
  };

  const show = (i: number) => {
    const prev = cur; cur = (i + story.length) % story.length; left = DUR;
    const c = story[cur];
    scrs.forEach((s, k) => s.classList.toggle('on', k === cur));
    if (prev !== cur) video(prev)?.pause();
    play(cur);
    drone?.chapter(cur);
    feed.dataset.shape = c.shape;
    subj.textContent = c.subject; kx.textContent = `${pad(cur + 1)} / ${pad(story.length)}`;
    feed.classList.remove('lock'); void feed.offsetWidth; feed.classList.add('lock');
    setTimeout(() => feed.classList.remove('lock'), 900);
    btns.forEach((b, k) => {
      b.classList.toggle('on', k === cur); b.classList.toggle('done', k < cur);
      b.setAttribute('aria-pressed', String(k === cur));
      const s = b.querySelector<HTMLElement>('s'); if (s && k === cur) { s.style.animation = 'none'; void s.offsetWidth; s.style.animation = ''; }
    });
    if (spec) {
      spec.querySelector('[data-cap]')!.textContent = c.caption;
      spec.querySelector('dl')!.innerHTML = c.spec.map(([a, b]) => `<div><dt class="mono">${esc(a)}</dt><dd>${a === 'Status' && c.ping ? '<span class="status"><i></i><span class="st">Checking…</span></span>' : esc(b)}</dd></div>`).join('');
      spec.classList.remove('swap'); void spec.offsetWidth; spec.classList.add('swap');
      if (c.ping) status(c.ping);
    }
  };

  btns.forEach((b) => b.addEventListener('click', () => show(Number(b.dataset.ch))));
  // pause while the visitor looks at the feed, the facts or the chapter bar
  [feed, spec, hero.querySelector('.chapters')].forEach((el) => {
    el?.addEventListener('pointerenter', (e) => { if ((e as PointerEvent).pointerType !== 'mouse') return; hold = true; hero.classList.add('paused'); });
    el?.addEventListener('pointerleave', () => { hold = false; hero.classList.toggle('paused', !visible); });
  });
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    hero.classList.toggle('paused', !visible || hold);
    if (visible) play(cur); else video(cur)?.pause();
  }, { threshold: 0.15 });
  io.observe(hero);

  const t0 = Date.now();
  const tick = (now: number) => {
    if (!hero.isConnected) { io.disconnect(); return; }
    const dt = now - last; last = now;
    if (visible && !hold && !document.hidden && !reduce) { left -= dt; if (left <= 0) show(cur + 1); }
    if (tc && visible) {
      const ms = Date.now() - t0, sec = Math.floor(ms / 1000);
      tc.textContent = `${pad(Math.floor(sec / 3600))}:${pad(Math.floor(sec / 60) % 60)}:${pad(sec % 60)}:${pad(Math.floor((ms % 1000) / 40))}`;
    }
    storyRaf = requestAnimationFrame(tick);
  };
  cancelAnimationFrame(storyRaf); storyRaf = requestAnimationFrame(tick);
  // the first clip loads once the page has settled, so it never competes with the first paint
  const start = () => { if (visible && hero.isConnected) play(cur); };
  if (document.readyState === 'complete') setTimeout(start, 600); else addEventListener('load', () => setTimeout(start, 600), { once: true });
  if (reduce) btns[0]?.classList.add('done');
  // the 3D camera drone loads after the page has painted and gone quiet (its own chunk), never on save-data
  const cv = hero.querySelector<HTMLCanvasElement>('[data-drone]');
  // still picture of the drone, placed from the same layout as the 3D one: visible at once, everywhere
  const pic = hero.querySelector<HTMLImageElement>('[data-drone-still]');
  // phones show no drone at all (neither the still nor the 3D one)
  const noDrone = () => matchMedia('(max-width: 700px)').matches;
  if (pic) {
    const place = () => {
      const s = droneSpot(hero); if (!s || s.phone) { pic.hidden = true; return; }
      const k = s.phone ? STILL.phone : STILL.desk, src = s.phone ? '/media/hero/drone-phone.webp' : '/media/hero/drone.webp';
      if (pic.getAttribute('src') !== src) pic.src = src;
      Object.assign(pic.style, { left: `${s.ax + k.left * s.W}px`, top: `${s.ay + k.top * s.W}px`, width: `${k.width * s.W}px` });
      pic.hidden = false;
    };
    place();
    const show = () => pic.classList.add('on');
    if (pic.complete && pic.naturalWidth) show(); else pic.addEventListener('load', show, { once: true });
    new ResizeObserver(place).observe(hero);
    if (!reduce) gsap.fromTo(pic, { '--sf': 1 }, { yPercent: -60, '--sf': 0, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: '60% top', scrub: true } });
  }
  const saveData = (navigator as unknown as { connection?: { saveData?: boolean } }).connection?.saveData;
  if (cv && !saveData && !noDrone()) {
    const idle = (window as unknown as { requestIdleCallback?: (f: () => void, o?: object) => void }).requestIdleCallback || ((f: () => void) => setTimeout(f, 300));
    const go = () => idle(() => { if (!hero.isConnected) return; import('./drone3d').then((m) => { if (!hero.isConnected) return; drone = m.mountDrone(hero, cv, { fromStill: !!pic?.classList.contains('on') }); if (drone) setTimeout(() => hero.classList.add('live'), 120); }).catch(() => {}); }, { timeout: 3000 });
    // phones: wait for the first touch or scroll (or 8 s), so the 3D engine never slows the first seconds
    const phone = matchMedia('(max-width: 760px), (pointer: coarse)').matches;
    const later = () => {
      if (!phone) return go();
      let done = false; const evs = ['pointerdown', 'touchstart', 'scroll', 'keydown', 'wheel'];
      const once = () => { if (done) return; done = true; evs.forEach((e) => removeEventListener(e, once)); clearTimeout(tm); go(); };
      evs.forEach((e) => addEventListener(e, once, { passive: true, once: true }));
      const tm = setTimeout(once, 8000);
    };
    if (document.readyState === 'complete') later(); else addEventListener('load', later, { once: true });
  }

  // scrolling away: the feed drifts up and fades as the page takes over
  if (!reduce) gsap.to(hero.querySelector('[data-hud]'), { yPercent: -10, scale: 1.04, opacity: 0, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
}

/* ---------- per page ---------- */
function page() {
  lenis?.resize();
  initRail();
  heroStory();
  if (reduce) { $$('[data-chars],[data-words]').forEach((e) => (e.style.opacity = '1')); return; }

  // headline: characters rise in
  $$('[data-chars]').forEach((el) => {
    const chars = splitChars(el);
    el.style.opacity = '1';
    gsap.fromTo(chars, { yPercent: 115, rotate: 8, opacity: 0 }, { yPercent: 0, rotate: 0, opacity: 1, duration: 1.25, ease: 'expo.out', stagger: 0.022, delay: Number(el.dataset.delay || 0.15) });
  });

  // manifesto: words light up with the scroll
  $$('[data-words]').forEach((el) => {
    const words = splitWords(el);
    el.style.opacity = '1';
    gsap.fromTo(words, { opacity: 0.12 }, { opacity: 1, ease: 'none', stagger: 0.05, scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } });
  });

  // hero falls away as you scroll
  $$('[data-hero-out]').forEach((el) => {
    gsap.to(el, { yPercent: -18, scale: 0.94, opacity: 0, filter: 'blur(12px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
  });

  // parallax
  if (matchMedia('(min-width: 761px)').matches) $$('[data-parallax]').forEach((el) => {
    const k = Number(el.dataset.parallax || 0.2);
    gsap.fromTo(el, { yPercent: -k * 50 }, { yPercent: k * 50, ease: 'none', scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // screens tilt from deep perspective to flat
  $$('[data-perspective]').forEach((el) => {
    gsap.fromTo(el, { rotateX: 32, scale: 0.82, yPercent: 8, opacity: 0.4, transformPerspective: 1400, transformOrigin: '50% 100%' },
      { rotateX: 0, scale: 1, yPercent: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 25%', scrub: true } });
  });

  // stacked cards: each one scales down as the next arrives
  $$('[data-stack] > *').forEach((card, i, all) => {
    if (i === all.length - 1) return;
    gsap.to(card, { scale: 0.9, opacity: 0.35, filter: 'blur(4px)', ease: 'none', scrollTrigger: { trigger: all[i + 1], start: 'top 85%', end: 'top 20%', scrub: true } });
  });

  // horizontal travel while pinned
  ScrollTrigger.matchMedia({
    '(min-width: 900px)': () => {
      $$('[data-hscroll]').forEach((sec) => {
        const track = sec.querySelector<HTMLElement>('[data-track]');
        if (!track) return;
        const dist = () => track.scrollWidth - sec.clientWidth;
        const bar = sec.querySelector<HTMLElement>('[data-hbar]');
        gsap.to(track, {
          x: () => -dist(), ease: 'none',
          scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1,
            onUpdate: (st) => bar && (bar.style.transform = `scaleX(${st.progress})`) },
        });
      });
    },
  });

  // footer word mark grows in
  $$('[data-grow]').forEach((el) => {
    gsap.fromTo(el, { scale: 0.7, yPercent: 30, opacity: 0.2 }, { scale: 1, yPercent: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom bottom', scrub: true } });
  });

  // marquees: drift, faster with scroll speed, reversing with scroll direction
  $$('[data-marquee]').forEach((row) => {
    const inner = row.firstElementChild as HTMLElement;
    if (!inner || inner.dataset.cloned) return;
    inner.dataset.cloned = '1';
    inner.innerHTML += inner.innerHTML;
    const base = Number(row.dataset.marquee || 1);
    let x = 0, dir = 1;
    const tick = () => {
      if (!row.isConnected) { gsap.ticker.remove(tick); return; }
      if (velocity) dir = Math.sign(velocity) || dir;
      x -= (0.6 + Math.min(Math.abs(velocity) * 0.35, 14)) * base * dir;
      const w = inner.scrollWidth / 2;
      if (x <= -w) x += w; if (x > 0) x -= w;
      inner.style.transform = `translate3d(${x}px,0,0)`;
    };
    gsap.ticker.add(tick);
  });

  // counters
  $$('[data-count]').forEach((el) => {
    const out = el.querySelector('[data-n]') || el;
    const o = { v: 0 };
    gsap.to(o, { v: Number(el.dataset.count), duration: 2.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' }, onUpdate: () => (out.textContent = String(Math.round(o.v))) });
  });

  // magnetic buttons
  if (fine) $$('[data-magnetic], .btn').forEach((b) => {
    if (b.dataset.mag) return; b.dataset.mag = '1';
    const k = Number(b.dataset.magnetic || 0.3);
    const xt = gsap.quickTo(b, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' }), yt = gsap.quickTo(b, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); xt((e.clientX - r.left - r.width / 2) * k); yt((e.clientY - r.top - r.height / 2) * k); });
    b.addEventListener('pointerleave', () => { xt(0); yt(0); });
  });

  // floating preview image that follows the cursor over list rows
  $$('[data-preview-list]').forEach((list) => {
    const img = list.querySelector<HTMLElement>('[data-preview]');
    if (!img || !fine) return;
    const xt = gsap.quickTo(img, 'x', { duration: 0.6, ease: 'power3' }), yt = gsap.quickTo(img, 'y', { duration: 0.6, ease: 'power3' });
    list.addEventListener('pointermove', (e) => { const r = list.getBoundingClientRect(); xt(e.clientX - r.left); yt(e.clientY - r.top); });
    $$<HTMLElement>('[data-img]', list).forEach((row) => row.addEventListener('pointerenter', () => {
      const im = img.querySelector('img')!; if (im.getAttribute('src') !== row.dataset.img) im.src = row.dataset.img!;
      gsap.to(img, { opacity: 1, scale: 1, rotate: gsap.utils.random(-6, 6), duration: 0.5, ease: 'power3' });
    }));
    list.addEventListener('pointerleave', () => gsap.to(img, { opacity: 0, scale: 0.6, duration: 0.4 }));
  });

  requestAnimationFrame(() => ScrollTrigger.refresh());
}

document.addEventListener('astro:page-load', () => { if (!(window as unknown as { __m?: boolean }).__m) { (window as unknown as { __m: boolean }).__m = true; once(); } page(); });
