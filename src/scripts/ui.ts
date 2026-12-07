import { langs } from '../data/langs';
// All page behaviour. Persistent parts (header, search, cookie) are wired once;
// page parts are wired on every astro:page-load (the site uses view transitions).
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s)) as T[];
const today = () => new Date().toISOString().slice(0, 10);

/* ---------------- once ---------------- */
let wired = false;
function once() {
  if (wired) return;
  wired = true;
  startTranslation();

  // scroll progress + header shadow
  const prog = document.querySelector<HTMLElement>('.progress');
  let ticking = false;
  let lastY = 0;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      prog?.style.setProperty('--p', String(max > 0 ? h.scrollTop / max : 0));
      h.classList.toggle('scrolled', h.scrollTop > 8);
      // hide the floating header while reading down, bring it back on the way up
      const y = h.scrollTop;
      const open = document.querySelector('[data-mega][aria-expanded="true"]');
      h.classList.toggle('hide-hdr', !open && y > 400 && y > lastY + 2);
      if (y < lastY - 2 || y < 400) h.classList.remove('hide-hdr');
      lastY = y;
      ticking = false;
    });
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  document.addEventListener('click', (e) => {
    const t = e.target as Element;
    if (!t.closest('.top.has')) closeMegas();
    if (!t.closest('.signin')) closeSignin();
    if (!t.closest('.apps-w')) closeApps();
    if (!t.closest('.lang-w, #pearl-langs')) closeLangs();
    const lb = t.closest<HTMLElement>('[data-lang]');
    if (lb) setLang(lb.dataset.lang!);
    const tog = t.closest<HTMLElement>('[data-theme-toggle]');
    if (tog) switchTheme(tog);
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeMegas(); closeSignin(); closeDrawer(); closeApps(); closeLangs(); } });
  document.addEventListener('astro:before-swap', () => { closeMegas(); closeDrawer(); document.body.style.overflow = ''; });

  ribbon();
  popups();

  // search
  const dlg = document.querySelector<HTMLDialogElement>('[data-search]');
  const input = document.querySelector<HTMLInputElement>('[data-search-input]');
  const res = document.querySelector<HTMLUListElement>('[data-search-results]');
  type E = { t: string; d: string; u: string; k: string; x?: string };
  let idx: E[] = [];
  try { idx = JSON.parse(document.getElementById('search-index')?.textContent || '[]'); } catch { /* none */ }
  let sel = 0;
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
  const render = () => {
    const q = input!.value.trim().toLowerCase();
    const words = q.split(/\s+/).filter(Boolean);
    const hits = (words.length ? idx.filter((e) => { const hay = `${e.t} ${e.d} ${e.x || ''} ${e.k}`.toLowerCase(); return words.every((w) => hay.includes(w)); })
      .sort((a, b) => Number(b.t.toLowerCase().includes(q)) - Number(a.t.toLowerCase().includes(q))) : idx.filter((e) => e.k !== 'Page').slice(0, 8)).slice(0, 12);
    sel = 0;
    res!.innerHTML = hits.length ? hits.map((h, i) => `<li><a href="${h.u}" class="${i === 0 ? 'on' : ''}"><span class="k">${esc(h.k)}</span><span><b>${esc(h.t)}</b><small>${esc(h.d)}</small></span></a></li>`).join('')
      : `<li class="muted" style="padding:14px">Nothing found for “${esc(q)}”. <a class="link" href="/contact/">Ask us</a>.</li>`;
  };
  const openSearch = () => { if (!dlg) return; dlg.showModal(); input!.value = ''; render(); input!.focus(); };
  document.addEventListener('click', (e) => { if ((e.target as Element).closest('[data-open-search]')) openSearch(); });
  document.addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); } });
  input?.addEventListener('input', render);
  input?.addEventListener('keydown', (e) => {
    const links = $$<HTMLAnchorElement>('a', res!);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); links[sel]?.classList.remove('on');
      sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
      links[sel]?.classList.add('on'); links[sel]?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter' && links[sel]) { e.preventDefault(); dlg!.close(); links[sel].click(); }
  });
  dlg?.addEventListener('click', (e) => { if (e.target === dlg || (e.target as Element).closest('a')) dlg.close(); });

  // cookie note
  const ck = document.querySelector<HTMLElement>('[data-cookie]');
  if (ck && !localStorage.getItem('pth:cookie-ok')) setTimeout(() => (ck.hidden = false), 1400);
  ck?.querySelector('[data-cookie-ok]')?.addEventListener('click', () => { localStorage.setItem('pth:cookie-ok', '1'); ck.hidden = true; });
  ck?.querySelector('[data-cookie-all]')?.addEventListener('click', () => { localStorage.setItem('pth:cookie-ok', 'all'); ck.hidden = true; loadClarity(); });
  loadClarity();
  document.addEventListener('click', (e) => { if ((e.target as Element).closest('[data-cookie-open]') && ck) ck.hidden = false; });
}

/* Microsoft Clarity (visitor heatmaps and recordings): only when configured AND the visitor accepted. */
function loadClarity() {
  const id = document.querySelector<HTMLMetaElement>('meta[name="pth-clarity"]')?.content;
  let ok = '';
  try { ok = localStorage.getItem('pth:cookie-ok') || ''; } catch { /* private mode */ }
  const w = window as unknown as { clarity?: ((...a: unknown[]) => void) & { q?: unknown[] } };
  if (!id || ok !== 'all' || w.clarity) return;
  const c = ((...a: unknown[]) => { (c.q = c.q || []).push(a); }) as ((...a: unknown[]) => void) & { q?: unknown[] };
  w.clarity = c;
  const s = document.createElement('script');
  s.async = true; s.src = 'https://www.clarity.ms/tag/' + encodeURIComponent(id);
  document.head.appendChild(s);
  c('consent');
}

/* ---------------- ribbon: announcements take turns across the top ---------------- */
function ribbon() {
  const rb = document.querySelector<HTMLElement>('[data-ribbon]');
  if (!rb) return;
  const d = today();
  // closed: hidden for 7 days, or until the set of announcements changes
  const ids = $$<HTMLElement>('[data-rb-item]', rb).map((p) => p.dataset.id).join(',');
  let closed: { ids?: string; on?: string } = {};
  try { closed = JSON.parse(localStorage.getItem('pth:ribbon-closed') || '{}'); } catch { /* ignore */ }
  const week = new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 10);
  if (closed.ids === ids && closed.on && closed.on > week) { rb.remove(); return; }
  $$<HTMLElement>('[data-rb-item]', rb).forEach((p) => { const s = p.dataset.start, e = p.dataset.end; if ((s && s > d) || (e && e < d)) p.remove(); });
  const items = $$<HTMLElement>('[data-rb-item]', rb);
  if (!items.length) { rb.remove(); return; }
  rb.querySelector('[data-close-promo]')?.addEventListener('click', () => {
    try { localStorage.setItem('pth:ribbon-closed', JSON.stringify({ ids, on: d })); } catch { /* ignore */ }
    rb.style.transition = 'opacity .3s, height .4s, margin .4s'; rb.style.opacity = '0'; rb.style.height = '0'; rb.style.marginBottom = '0';
    setTimeout(() => rb.remove(), 420);
  });
  if (items.length < 2) return;
  const MS = 6500;
  rb.style.setProperty('--rb-ms', MS + 'ms');
  let i = 0, timer = 0, paused = reduce(), hover = false;
  const show = (n: number) => {
    const old = items[i];
    i = (n + items.length) % items.length;
    if (old !== items[i]) { old.classList.remove('on'); old.classList.add('out'); setTimeout(() => old.classList.remove('out'), 600); }
    items.forEach((p, k) => { p.toggleAttribute('aria-hidden', k !== i); p.querySelector('a')?.setAttribute('tabindex', k === i ? '0' : '-1'); });
    items[i].classList.add('on');
    restart();
  };
  const restart = () => {
    clearTimeout(timer);
    rb.classList.remove('run'); void rb.offsetWidth;
    if (paused) return;
    rb.classList.add('run');
    rb.classList.toggle('paused', hover);
    if (!hover) timer = window.setTimeout(() => show(i + 1), MS);
  };
  rb.querySelector('[data-rb-next]')?.addEventListener('click', () => show(i + 1));
  rb.querySelector('[data-rb-prev]')?.addEventListener('click', () => show(i - 1));
  const pb = rb.querySelector<HTMLButtonElement>('[data-rb-pause]');
  pb?.addEventListener('click', () => {
    paused = !paused; rb.classList.toggle('paused', paused);
    pb.setAttribute('aria-pressed', String(paused)); pb.setAttribute('aria-label', paused ? 'Play announcements' : 'Pause announcements');
    restart();
  });
  // hovering or focusing the ribbon holds the current message
  const hold = (h: boolean) => { hover = h; if (paused) return; if (h) { clearTimeout(timer); rb.classList.add('paused'); } else restart(); };
  rb.addEventListener('mouseenter', () => hold(true));
  rb.addEventListener('mouseleave', () => hold(false));
  rb.addEventListener('focusin', () => hold(true));
  rb.addEventListener('focusout', () => hold(false));
  if (paused) { rb.classList.add('paused'); pb?.setAttribute('aria-pressed', 'true'); }
  restart();
}

/* ---------------- pop-up promotions: upcoming trainings, offers, news ----------------
   Paced so they help rather than annoy: first after ~20 s (and some scrolling), then at most one
   every 2.5 minutes and 3 per visit; each card at most once a day; closed cards stay away 7 days. */
type Pop = { id: string; badge?: string; title: string; text?: string; cta: string; href: string; img?: string; start?: string; end?: string; date?: string };
function popups() {
  const box = document.querySelector<HTMLElement>('[data-pop]');
  const data = document.getElementById('pop-data');
  if (!box || !data) return;
  let pops: Pop[] = [];
  try { pops = JSON.parse(data.textContent || '[]'); } catch { return; }
  const KEY = 'pth:pops', d = today();
  type Store = { seen: Record<string, string>; closed: Record<string, string>; snooze?: string };
  const load = (): Store => { try { return { seen: {}, closed: {}, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return { seen: {}, closed: {} }; } };
  const save = (s: Store) => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* ignore */ } };
  const ss = (k: string, v?: string) => { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch { /* ignore */ } return null; };
  const week = new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 10);
  const next = () => {
    const st = load();
    if (st.snooze === d) return null;
    return pops.find((p) => (!p.start || p.start <= d) && (!p.end || p.end >= d) && st.seen[p.id] !== d && !(st.closed[p.id] && st.closed[p.id] > week)) || null;
  };
  const fmt = (iso: string) => new Date(iso + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  const days = (iso: string) => Math.round((new Date(iso + 'T23:59:59').getTime() - Date.now()) / 864e5);
  let hideT = 0;
  const hide = () => { clearTimeout(hideT); box.classList.remove('show'); setTimeout(() => { if (!box.classList.contains('show')) box.hidden = true; }, 500); };
  const show = (p: Pop) => {
    const st = load(); st.seen[p.id] = d; save(st);
    ss('pth:pop-n', String(Number(ss('pth:pop-n') || 0) + 1));
    ss('pth:pop-t', String(Date.now()));
    const q = <T extends HTMLElement>(s: string) => box.querySelector<T>(s)!;
    const img = q<HTMLImageElement>('.pp-img img');
    q('.pp-img').hidden = !p.img; if (p.img) img.src = p.img;
    q('.pp-badge').textContent = p.badge || 'News'; q('.pp-badge').hidden = !p.badge;
    let when = '';
    if (p.date && p.date >= d) when = 'Starts ' + fmt(p.date);
    else if (p.end) { const n = days(p.end); when = n <= 0 ? 'Ends today' : n === 1 ? 'Ends tomorrow' : n <= 14 ? `Ends in ${n} days` : 'Until ' + fmt(p.end); }
    q('.pp-when').textContent = when; q('.pp-when').hidden = !when;
    q('.pp-title').textContent = p.title;
    q('.pp-text').textContent = p.text || ''; q('.pp-text').hidden = !p.text;
    const a = q<HTMLAnchorElement>('.pp-cta'); a.href = p.href; a.querySelector('span')!.textContent = p.cta;
    box.dataset.id = p.id;
    if (currentLang() !== 'en') keepNames(box);
    box.hidden = false; void box.offsetWidth; box.classList.add('show');
    clearTimeout(hideT); hideT = window.setTimeout(hide, 16000);
  };
  box.addEventListener('mouseenter', () => clearTimeout(hideT));
  box.addEventListener('mouseleave', () => { if (box.classList.contains('show')) hideT = window.setTimeout(hide, 6000); });
  box.querySelector('[data-pop-close]')?.addEventListener('click', () => { const st = load(); st.closed[box.dataset.id!] = d; save(st); hide(); });
  box.querySelector('[data-pop-snooze]')?.addEventListener('click', () => { const st = load(); st.snooze = d; save(st); hide(); });
  box.querySelector('.pp-cta')?.addEventListener('click', hide);

  let scrolled = false;
  addEventListener('scroll', () => { scrolled = true; }, { passive: true, once: true });
  const started = Date.now();
  const tick = () => {
    if (!box.hidden) return;
    if (Number(ss('pth:pop-n') || 0) >= 3) return;
    const last = Number(ss('pth:pop-t') || 0);
    if (last && Date.now() - last < 150000) return;
    if (Date.now() - started < 20000 || !(scrolled || Date.now() - started > 45000)) return;
    if (/^\/contact\//.test(location.pathname)) return;               // not while filling in the form
    if (document.querySelector('[data-planner].live')) return;         // not while designing a lab
    if (document.querySelector('[data-cookie]:not([hidden])')) return;  // after the cookie note
    if (document.querySelector('.drawer:not([hidden]), dialog[open], .mega:not([hidden]), #pearl-apps:not([hidden]), #pearl-langs:not([hidden])')) return;
    const p = next();
    if (p) show(p);
  };
  setInterval(tick, 3000);
}

/* ---------------- theme ---------------- */
function switchTheme(from: HTMLElement) {
  const html = document.documentElement;
  const next = html.dataset.theme === 'light' ? 'dark' : 'light';
  const apply = () => { html.dataset.theme = next; try { localStorage.setItem('pth:theme', next); } catch { /* private mode */ } };
  const r = from.getBoundingClientRect();
  html.style.setProperty('--tx', `${((r.left + r.width / 2) / innerWidth) * 100}%`);
  html.style.setProperty('--ty', `${((r.top + r.height / 2) / innerHeight) * 100}%`);
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } };
  if (!doc.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) { apply(); return; }
  html.classList.add('theme-anim');
  doc.startViewTransition(apply).finished.finally(() => html.classList.remove('theme-anim'));
}
/* ---------------- language ---------------- */
const LANG_KEY = 'pth:lang';
const currentLang = () => { try { return localStorage.getItem(LANG_KEY) || 'en'; } catch { return 'en'; } };
function setGoogCookie(code: string) {
  const host = location.hostname, parts = host.split('.');
  const domains = ['', host, parts.length > 1 ? '.' + parts.slice(-2).join('.') : ''];
  domains.forEach((d) => {
    const dom = d ? `; domain=${d}` : '';
    if (code === 'en') document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${dom}`;
    else document.cookie = `googtrans=/en/${code}; path=/${dom}`;
  });
}
function setLang(code: string) {
  closeLangs();
  const was = currentLang();
  if (code === was) return;
  try { code === 'en' ? localStorage.removeItem(LANG_KEY) : localStorage.setItem(LANG_KEY, code); } catch { /* private mode */ }
  setGoogCookie(code);
  // back to English: a plain reload is quickest (Google is not loaded at all in English)
  if (code === 'en') { location.reload(); return; }
  showLang(code);
  // already translated: Google's own selector switches language in place, no reload
  const combo = document.querySelector<HTMLSelectElement>('select.goog-te-combo');
  if (combo) { combo.value = code; combo.dispatchEvent(new Event('change')); return; }
  // from English: start Google now, on this page
  dispatchEvent(new Event('pth:unsplit'));
  startTranslation();
}
function showLang(code: string) {
  document.documentElement.lang = code;
  const l = langs.find((x) => x[0] === code);
  document.querySelectorAll<HTMLElement>('[data-lang-code]').forEach((e) => (e.textContent = l ? l[3] : code));
  document.querySelectorAll<HTMLElement>('[data-lang]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.lang === code)));
}
/* Open the connection to Google early (when the language menu opens), so choosing a language is quick. */
let warmed = false;
function warmTranslate() {
  if (warmed || currentLang() !== 'en') return;
  warmed = true;
  ['https://translate.google.com', 'https://translate.googleapis.com', 'https://translate-pa.googleapis.com', 'https://www.gstatic.com'].forEach((h) => {
    const l = document.createElement('link'); l.rel = 'preconnect'; l.href = h; l.crossOrigin = ''; document.head.appendChild(l);
  });
  const p = document.createElement('link'); p.rel = 'preload'; p.as = 'script'; p.href = GT_SRC; document.head.appendChild(p);
}
const GT_SRC = 'https://translate.google.com/translate_a/element.js?cb=pthGT';
/* Product and company names stay in English in every language. */
const NAMES = /\b(Pearl Tech Hub|Pearl Tech Foundation|Pearl Virtual Lab|Pearl Schools|Pearl Verify|Pearl Academy|Pearl Identity|Pearl Coach|Pearl Mark|Pearl Explorer|Robotics Explorer|Virtual Lab|My Vault(?: Limited)?|Helix Minerals(?: Limited)?|Pearl)\b/g;
function keepNames(root: Node = document.body) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => {
      const p = n.parentElement;
      if (!p || p.closest('script,style,noscript,textarea,.notranslate,[translate="no"]')) return NodeFilter.FILTER_REJECT;
      NAMES.lastIndex = 0;
      return NAMES.test(n.nodeValue || '') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });
  const nodes: Text[] = [];
  while (w.nextNode()) nodes.push(w.currentNode as Text);
  nodes.forEach((t) => {
    const s = t.nodeValue || '', frag = document.createDocumentFragment();
    let last = 0;
    s.replace(NAMES, (m, _g, i: number) => {
      if (i > last) frag.appendChild(document.createTextNode(s.slice(last, i)));
      const span = document.createElement('span'); span.className = 'notranslate'; span.translate = false; span.textContent = m;
      frag.appendChild(span); last = i + m.length; return m;
    });
    if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
    t.parentNode!.replaceChild(frag, t);
  });
}
function closeLangs() {
  const b = document.querySelector<HTMLButtonElement>('[data-lang-btn]');
  const p = document.getElementById('pearl-langs');
  if (p && !p.hidden) { p.hidden = true; b?.setAttribute('aria-expanded', 'false'); lockPage(); }
}
// Machine translation is loaded only when a visitor has chosen a language other than English.
function startTranslation() {
  const code = currentLang();
  if (code === 'en') return;
  setGoogCookie(code);
  document.documentElement.lang = code;
  keepNames();
  if (document.getElementById('gt-script')) return;
  const w = window as unknown as { pthGT?: () => void; google?: { translate: { TranslateElement: new (o: object, id: string) => unknown } } };
  let el = document.getElementById('gt-el');
  if (!el) { el = document.createElement('div'); el.id = 'gt-el'; el.hidden = true; document.body.appendChild(el); }
  w.pthGT = () => { new w.google!.translate.TranslateElement({ pageLanguage: 'en', autoDisplay: false, includedLanguages: 'zh-CN,ko,ja,ar,fr' }, 'gt-el'); };
  const sc = document.createElement('script');
  sc.src = GT_SRC;
  sc.id = 'gt-script';
  sc.async = true;
  document.head.appendChild(sc);
  // translated pages load in full, so every page arrives translated
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href]');
    if (!a || a.target || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || u.hash && u.pathname === location.pathname) return;
    e.preventDefault(); e.stopImmediatePropagation();
    location.href = u.href;
  }, true);
}

/* On phones the apps / language panels cover the page: lock the page while one is open. */
function lockPage() {
  const open = !document.getElementById('pearl-apps')?.hidden || !document.getElementById('pearl-langs')?.hidden;
  const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
  const lock = open && matchMedia('(max-width: 640px)').matches;
  document.documentElement.classList.toggle('panel-lock', lock);
  if (lock) lenis?.stop(); else lenis?.start();
}
function closeApps() {
  const b = document.querySelector<HTMLButtonElement>('[data-apps]');
  const p = document.getElementById('pearl-apps');
  if (p && !p.hidden) { p.hidden = true; b?.setAttribute('aria-expanded', 'false'); lockPage(); }
}

/* ---------------- header (re-rendered on every page) ---------------- */
const megas = () => $$<HTMLButtonElement>('[data-mega]');
function closeMegas(except?: Element) {
  megas().forEach((b) => { if (b !== except) { b.setAttribute('aria-expanded', 'false'); (b.nextElementSibling as HTMLElement).hidden = true; } });
}
function closeSignin() {
  const sb = document.querySelector<HTMLButtonElement>('[data-signin]');
  const sm = sb?.nextElementSibling as HTMLElement | undefined;
  if (sm) { sm.hidden = true; sb!.setAttribute('aria-expanded', 'false'); }
}
function closeDrawer() {
  const dr = document.querySelector<HTMLElement>('[data-drawer-panel]');
  if (dr && !dr.hidden) { dr.hidden = true; document.querySelector('[data-drawer]')?.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }
}
/* Translated menus can be wider than the bar: if the labels do not fit on one line, use the burger menu instead. */
function fitNav() {
  const html = document.documentElement;
  const nav = document.querySelector<HTMLElement>('.main');
  const ul = nav?.querySelector<HTMLElement>(':scope > ul');
  if (!nav || !ul) return;
  const check = () => {
    html.classList.remove('nav-squeeze');
    if (getComputedStyle(nav).display === 'none') return;
    const cap = nav.closest<HTMLElement>('.cap');
    if (ul.scrollWidth > nav.clientWidth + 1 || (cap && cap.scrollWidth > cap.clientWidth + 1)) html.classList.add('nav-squeeze');
  };
  check();
  let t = 0;
  const later = () => { cancelAnimationFrame(t); t = requestAnimationFrame(check); };
  addEventListener('resize', later);
  // Google Translate swaps the text in after load
  new MutationObserver(later).observe(nav, { subtree: true, childList: true, characterData: true });
}

/* Mega menus: hovering (or focusing) a link shows its picture in the panel on the right. */
function megaPictures() {
  $$<HTMLElement>('.mega').forEach((mega) => {
    const feat = mega.querySelector<HTMLAnchorElement>('[data-feat]');
    if (!feat) return;
    const [a, b] = Array.from(feat.querySelectorAll<HTMLImageElement>('img.fi'));
    const txt = feat.querySelector<HTMLElement>('.ft')!;
    let front = a, cur = feat.dataset.img || '', timer = 0, loaded = false;
    const show = (img?: string, title?: string, text?: string, href?: string, pos?: string) => {
      if (!img || img === cur) return;
      cur = img;
      const back = front === a ? b : a;
      const swap = () => { if (cur !== img) return; back.classList.add('on'); front.classList.remove('on'); front = back; };
      back.style.objectPosition = pos || '';
      back.src = img;
      if (back.complete) swap(); else back.onload = swap;
      txt.classList.add('swap');
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        txt.querySelector('b')!.textContent = title || '';
        txt.querySelector('small')!.textContent = text || '';
        if (currentLang() !== 'en') keepNames(txt);
        txt.classList.remove('swap');
      }, 160);
      if (href) feat.href = href;
    };
    const links = Array.from(mega.querySelectorAll<HTMLAnchorElement>('a.ml[data-img]'));
    // load the pictures once, the first time the menu is used, so swaps are instant
    const preload = () => { if (loaded) return; loaded = true; links.forEach((l) => { const i = new Image(); i.src = l.dataset.img!; }); };
    mega.closest('li')?.addEventListener('mouseenter', preload, { once: true });
    mega.closest('li')?.addEventListener('focusin', preload, { once: true });
    links.forEach((l) => {
      const go = () => show(l.dataset.img, l.dataset.title, l.dataset.text, l.href, l.dataset.pos);
      l.addEventListener('mouseenter', go);
      l.addEventListener('focus', go);
    });
  });
}

function header() {
  fitNav();
  megaPictures();
  let hoverT: number | undefined;
  const hoverOK = () => matchMedia('(hover: hover) and (min-width: 1061px)').matches;
  megas().forEach((b) => {
    const panel = b.nextElementSibling as HTMLElement;
    const open = () => { closeMegas(b); b.setAttribute('aria-expanded', 'true'); panel.hidden = false; };
    b.addEventListener('click', () => (b.getAttribute('aria-expanded') === 'true' ? closeMegas() : open()));
    const li = b.parentElement!;
    li.addEventListener('mouseenter', () => { if (hoverOK()) { clearTimeout(hoverT); hoverT = window.setTimeout(open, 90); } });
    li.addEventListener('mouseleave', () => { if (hoverOK()) { clearTimeout(hoverT); hoverT = window.setTimeout(() => closeMegas(), 180); } });
  });
  const sb = document.querySelector<HTMLButtonElement>('[data-signin]');
  sb?.addEventListener('click', (e) => { e.stopPropagation(); const sm = sb.nextElementSibling as HTMLElement; const o = sm.hidden; sm.hidden = !o; sb.setAttribute('aria-expanded', String(o)); });
  const code = currentLang();
  document.querySelectorAll<HTMLElement>('[data-lang-code]').forEach((c) => (c.textContent = ({ en: 'EN', 'zh-CN': '中', ko: '한', ja: '日', ar: 'ع', fr: 'FR' } as Record<string, string>)[code] || 'EN'));
  document.querySelectorAll<HTMLElement>('[data-lang]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.lang === code)));
  const lb = document.querySelector<HTMLButtonElement>('[data-lang-btn]');
  lb?.addEventListener('click', (e) => { e.stopPropagation(); const p = document.getElementById('pearl-langs')!; const o = p.hidden; closeMegas(); closeApps();
    // phones: take the sheet out of the header (a blurred parent can trap position: fixed on mobile browsers)
    if (o && matchMedia('(max-width: 640px)').matches && p.parentElement !== document.body) document.body.appendChild(p);
    p.hidden = !o; lb.setAttribute('aria-expanded', String(o)); lockPage(); if (o) warmTranslate(); });
  const ab = document.querySelector<HTMLButtonElement>('[data-apps]');
  ab?.addEventListener('click', (e) => { e.stopPropagation(); const p = document.getElementById('pearl-apps')!; const o = p.hidden; closeMegas(); closeLangs(); p.hidden = !o; ab.setAttribute('aria-expanded', String(o)); lockPage(); });
  const dr = document.querySelector<HTMLElement>('[data-drawer-panel]');
  const burger = document.querySelector<HTMLButtonElement>('[data-drawer]');
  burger?.addEventListener('click', () => { dr!.hidden = false; burger.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; });
  dr?.addEventListener('click', (e) => { const t = e.target as Element; if (t === dr || t.closest('[data-drawer-close]') || t.closest('a')) closeDrawer(); });
}

/* ---------------- per page ---------------- */
let io: IntersectionObserver | undefined;
let vio: IntersectionObserver | undefined;
let timers: number[] = [];

function page() {
  timers.forEach(clearInterval); timers = [];
  io?.disconnect(); vio?.disconnect();
  document.documentElement.classList.remove('no-js');
  dispatchEvent(new Event('scroll'));
  header();

  // stagger children
  $$('[data-stagger]').forEach((p) => {
    const step = Number(p.dataset.stagger || 80);
    Array.from(p.children).forEach((c, i) => { const el = c as HTMLElement; if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', ''); el.style.setProperty('--d', `${(i * step) / 1000}s`); });
  });

  // reveals + counters
  io = new IntersectionObserver((ents) => ents.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target as HTMLElement;
    el.classList.add('in');
    if (el.dataset.type !== undefined) type(el);
    if (el.dataset.draw !== undefined) el.classList.add('drawn');
    io!.unobserve(el);
  }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  $$('[data-reveal],[data-mask],.split-line,[data-type],[data-draw]').forEach((el) => io!.observe(el));

  // videos play only while visible
  vio = new IntersectionObserver((ents) => ents.forEach((e) => {
    const v = e.target as HTMLVideoElement;
    if (e.isIntersecting && !reduce()) { v.play().catch(() => {}); } else v.pause();
  }), { threshold: 0.2 });
  $$<HTMLVideoElement>('video[data-autoplay]').forEach((v) => { v.muted = true; v.playsInline = true; vio!.observe(v); });

  $$('[data-carousel]').forEach(carousel);
  $$('[data-tabs]').forEach(tabs);
  $$('[data-tilt]').forEach(tilt);
  pings();

  // tiles/promos with dates
  const d = today();
  $$('[data-promo]').forEach((el) => { const s = el.dataset.start, en = el.dataset.end; if ((s && s > d) || (en && en < d)) el.remove(); });
}

function count(el: HTMLElement) {
  const target = Number(el.dataset.count);
  const out = el.querySelector('[data-n]') || el;
  if (reduce()) { out.textContent = String(target); return; }
  const t0 = performance.now(), dur = 1600;
  const step = (t: number) => {
    const k = Math.min(1, (t - t0) / dur);
    out.textContent = String(Math.round(target * (1 - Math.pow(1 - k, 4))));
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function type(el: HTMLElement) {
  const lines = $$('[data-line]', el);
  if (reduce()) { lines.forEach((l) => l.classList.add('shown')); return; }
  let i = 0;
  const next = () => {
    const l = lines[i++]; if (!l) { el.classList.add('done'); return; }
    const full = l.dataset.line!;
    l.classList.add('shown');
    const tgt = l.querySelector('.t') || l;
    let j = 0;
    const speed = l.classList.contains('out') ? 4 : 22;
    const tick = () => { tgt.textContent = full.slice(0, ++j); if (j < full.length) setTimeout(tick, speed); else setTimeout(next, l.classList.contains('out') ? 120 : 380); };
    tick();
  };
  next();
}

function carousel(root: HTMLElement) {
  const slides = $$('[data-slide]', root);
  const dots = $$<HTMLButtonElement>('[data-dot]', root);
  const btn = root.querySelector<HTMLButtonElement>('[data-pause]');
  const prev = root.querySelector('[data-prev]'), next = root.querySelector('[data-next]');
  const d = today();
  slides.forEach((s, i) => { const st = s.dataset.start, en = s.dataset.end; if ((st && st > d) || (en && en < d)) { s.remove(); dots[i]?.remove(); } });
  const S = $$('[data-slide]', root), D = $$<HTMLButtonElement>('[data-dot]', root);
  if (!S.length) return;
  let i = 0, paused = reduce(), hover = false;
  const ms = Number(root.dataset.interval || 7000);
  const show = (n: number) => {
    i = (n + S.length) % S.length;
    S.forEach((s, k) => {
      const on = k === i;
      s.classList.toggle('on', on); s.setAttribute('aria-hidden', String(!on));
      s.querySelectorAll('a,button').forEach((a) => ((a as HTMLElement).tabIndex = on ? 0 : -1));
      const v = s.querySelector('video'); if (v) { if (on && !paused) { v.currentTime = 0; v.play().catch(() => {}); } else v.pause(); }
    });
    D.forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-current', String(k === i)); });
    root.style.setProperty('--dur', `${ms}ms`);
    root.classList.remove('run'); void root.offsetWidth; if (!paused) root.classList.add('run');
  };
  const setPaused = (p: boolean) => {
    paused = p; root.classList.toggle('paused', p);
    if (btn) { btn.setAttribute('aria-label', p ? 'Play slides' : 'Pause slides'); btn.dataset.state = p ? 'paused' : 'playing'; }
    const v = S[i].querySelector('video'); if (v) p ? v.pause() : v.play().catch(() => {});
    if (!p) show(i);
  };
  D.forEach((b, k) => b.addEventListener('click', () => show(k)));
  prev?.addEventListener('click', () => show(i - 1));
  next?.addEventListener('click', () => show(i + 1));
  btn?.addEventListener('click', () => setPaused(!paused));
  root.addEventListener('mouseenter', () => (hover = true));
  root.addEventListener('mouseleave', () => (hover = false));
  root.addEventListener('focusin', () => (hover = true));
  root.addEventListener('focusout', () => (hover = false));
  let x0 = 0;
  root.addEventListener('touchstart', (e) => (x0 = e.touches[0].clientX), { passive: true });
  root.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); });
  timers.push(window.setInterval(() => { if (!paused && !hover && !document.hidden) show(i + 1); }, ms));
  setPaused(paused);
  show(0);
}

function tabs(root: HTMLElement) {
  const btns = $$<HTMLButtonElement>('[role="tab"]', root);
  const panels = $$('[role="tabpanel"]', root);
  const sel = (n: number) => {
    btns.forEach((b, k) => { b.setAttribute('aria-selected', String(k === n)); b.tabIndex = k === n ? 0 : -1; });
    panels.forEach((p, k) => { p.hidden = k !== n; if (k === n) $$('[data-reveal]', p).forEach((r) => r.classList.add('in')); });
    root.style.setProperty('--tab', String(n));
  };
  btns.forEach((b, k) => {
    b.addEventListener('click', () => sel(k));
    b.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = (k + (e.key === 'ArrowRight' ? 1 : -1) + btns.length) % btns.length; sel(n); btns[n].focus(); } });
  });
  const hash = location.hash.slice(1);
  const start = btns.findIndex((b) => b.dataset.hash === hash);
  sel(start >= 0 ? start : 0);
}

function tilt(el: HTMLElement) {
  if (reduce() || !matchMedia('(hover: hover)').matches) return;
  const max = Number(el.dataset.tilt || 6);
  el.style.transition = 'transform .5s cubic-bezier(.16,1,.3,1)';
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1000px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg)`;
    el.style.setProperty('--mx', `${(x + 0.5) * 100}%`); el.style.setProperty('--my', `${(y + 0.5) * 100}%`);
  });
  el.addEventListener('pointerleave', () => (el.style.transform = ''));
}

// "Live" dots: a no-cors request resolves when the server answers at all.
const seen = new Map<string, boolean>();
function pings() {
  $$('[data-ping]').forEach((el) => {
    const url = el.dataset.ping!;
    const set = (up: boolean) => { el.classList.toggle('up', up); const t = el.querySelector('.st'); if (t) t.textContent = up ? 'Online now' : 'Status unknown'; };
    if (seen.has(url)) return set(seen.get(url)!);
    const c = new AbortController(); const to = setTimeout(() => c.abort(), 6000);
    fetch(url, { mode: 'no-cors', cache: 'no-store', signal: c.signal }).then(() => { seen.set(url, true); set(true); }).catch(() => { seen.set(url, false); set(false); }).finally(() => clearTimeout(to));
  });
}

document.addEventListener('astro:page-load', () => { once(); page(); });
