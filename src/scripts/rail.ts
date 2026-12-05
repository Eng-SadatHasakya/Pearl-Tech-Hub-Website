// "Scroll dial": a glowing orb in the corner that replaces the scrollbar.
// - gradient arc = how far down the page you are; the outer ring of section marks turns as you scroll
// - centre shows the current section number; a label slides in with the section name when it changes
// - hover: a menu of every section (click to glide there); drag around the ring to scrub the page
// - click the centre: next section (or back to the top from the last one)
type Lenis = { scrollTo: (t: number | HTMLElement, o?: object) => void; velocity: number };

let dial: HTMLElement, arc: SVGCircleElement, ticks: SVGGElement, num: HTMLElement, of: HTMLElement, label: HTMLElement, menu: HTMLElement, glow: HTMLElement;
let secs: { el: HTMLElement; name: string; top: number }[] = [];
let active = -1, dragging = false, vel = 0, spin = 0;
const C = 2 * Math.PI * 44; // arc circumference (r = 44 in a 100 viewBox)
const lenis = () => (window as unknown as { __lenis?: Lenis }).__lenis;
const maxScroll = () => Math.max(1, document.documentElement.scrollHeight - innerHeight);
const go = (y: number | HTMLElement, opts: object = { duration: 1.3 }) => { const l = lenis(); if (l) l.scrollTo(y, { offset: typeof y === 'number' ? 0 : -90, ...opts }); else typeof y === 'number' ? scrollTo({ top: y, behavior: 'smooth' }) : y.scrollIntoView({ behavior: 'smooth' }); };

function build() {
  dial = document.querySelector<HTMLElement>('.dial')!;
  if (!dial || dial.dataset.on) return !!dial;
  dial.dataset.on = '1';
  dial.hidden = false;
  arc = dial.querySelector('.d-arc')!; ticks = dial.querySelector('.d-ticks')!;
  num = dial.querySelector('.d-num')!; of = dial.querySelector('.d-of')!; label = dial.querySelector('.d-label')!; menu = dial.querySelector('.d-menu')!; glow = dial.querySelector('.d-glow')!;
  const core = dial.querySelector<HTMLElement>('.d-core')!;
  core.addEventListener('click', () => {
    if (active >= secs.length - 1 || scrollY >= maxScroll() - 4) go(0, { duration: 1.6 });
    else go(secs[Math.max(0, active + 1)].el);
  });
  // rotary scrub on the ring
  const ring = dial.querySelector<HTMLElement>('.d-ring')!;
  const angleTo = (e: PointerEvent) => {
    const r = ring.getBoundingClientRect();
    let a = Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))) / (Math.PI * 2);
    if (a < 0) a += 1;
    return a;
  };
  ring.addEventListener('pointerdown', (e) => { if ((e.target as Element).closest('.d-core')) return; dragging = true; dial.classList.add('drag'); ring.setPointerCapture(e.pointerId); go(angleTo(e) * maxScroll(), { immediate: true }); });
  ring.addEventListener('pointermove', (e) => { if (dragging) go(angleTo(e) * maxScroll(), { immediate: true }); });
  ring.addEventListener('pointerup', () => { dragging = false; dial.classList.remove('drag'); });
  menu.addEventListener('click', (e) => { const b = (e.target as Element).closest<HTMLElement>('[data-i]'); if (b) go(secs[Number(b.dataset.i)].el); });
  return true;
}

function sections() {
  if (!dial) return;
  const els = Array.from(document.querySelectorAll<HTMLElement>('main > section, main > .pin-spacer > section, main > article, footer'));
  const max = maxScroll();
  secs = [];
  els.forEach((el) => {
    const eb = (el.querySelector('.eyebrow')?.textContent || '').trim();
    const hd = (el.querySelector('h1, h2')?.textContent || '').trim();
    const t = (eb && !/^\d+$/.test(eb) ? eb : hd || eb) || (el.tagName === 'FOOTER' ? 'Contact' : '');
    let name = t.replace(/\s+/g, ' ').trim();
    if (!name) return;
    if (name.length > 34) name = name.slice(0, 32) + '…';
    const top = Math.min(1, Math.max(0, (el.getBoundingClientRect().top + scrollY - 60) / max));
    if (secs.length && Math.abs(secs[secs.length - 1].top - top) < 0.008) return;
    secs.push({ el, name, top });
  });
  // ticks around the ring at each section's position
  ticks.innerHTML = secs.map((s) => { const a = s.top * 360; return `<line x1="50" y1="2.5" x2="50" y2="7.5" transform="rotate(${a} 50 50)"/>`; }).join('');
  menu.innerHTML = secs.map((s, i) => `<button type="button" data-i="${i}" style="--i:${secs.length - 1 - i}"><b>${String(i + 1).padStart(2, '0')}</b>${s.name.replace(/[<>&]/g, '')}</button>`).join('');
  of.textContent = '/' + String(secs.length).padStart(2, '0');
  active = -1;
  dial.classList.toggle('off', max < innerHeight * 0.6 || secs.length < 2);
}

function update() {
  requestAnimationFrame(update);
  if (!dial || dial.hidden) return;
  const k = Math.min(1, Math.max(0, scrollY / maxScroll()));
  arc.style.strokeDashoffset = String(C * (1 - k));
  const v = lenis()?.velocity ?? 0;
  vel += (v - vel) * 0.15;
  spin += vel * 0.25;
  ticks.style.transform = `rotate(${(k * -40 + spin * 0.05).toFixed(2)}deg)`;
  const energy = Math.min(1, Math.abs(vel) / 30);
  glow.style.opacity = String(0.35 + energy * 0.65);
  dial.style.setProperty('--e', energy.toFixed(3));
  let a = 0;
  secs.forEach((s, i) => { if (k + 0.003 >= s.top) a = i; });
  if (a !== active && secs[a]) {
    active = a;
    num.classList.remove('flip'); void num.offsetWidth; num.classList.add('flip');
    num.textContent = String(a + 1).padStart(2, '0');
    label.classList.remove('in'); void label.offsetWidth;
    label.textContent = secs[a].name; label.classList.add('in');
    menu.querySelectorAll('button').forEach((b, i) => b.classList.toggle('on', i === a));
    dial.classList.toggle('end', a >= secs.length - 1);
  }
}

export function initRail() {
  if (!(window as unknown as { __dial?: boolean }).__dial) {
    if (!build()) return;
    (window as unknown as { __dial: boolean }).__dial = true;
    requestAnimationFrame(update);
    addEventListener('resize', () => sections());
  }
  sections();
  setTimeout(sections, 900); // after fonts, images and pinned sections settle
}
