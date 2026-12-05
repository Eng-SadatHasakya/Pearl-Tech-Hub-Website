// "Hex portal" page transition. The canvas draws only the honeycomb (in and out); the Pearl mark, ring and route are
// plain HTML animated by CSS on the compositor, so they stay perfectly smooth while the next page loads and swaps.
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

let cv: HTMLCanvasElement | null = null, ctx: CanvasRenderingContext2D;
let ui: HTMLElement | null = null;
let W = 0, H = 0, R = 40, raf = 0;
let origin = { x: innerWidth / 2, y: innerHeight / 2 };
let cells: { x: number; y: number; d: number }[] = [];

const PAL = [[246, 220, 174], [255, 173, 92], [255, 106, 61], [178, 107, 255], [95, 230, 222]];
const col = (t: number, a = 1) => {
  t = Math.max(0, Math.min(0.999, t)) * (PAL.length - 1);
  const i = Math.floor(t), f = t - i, c0 = PAL[i], c1 = PAL[i + 1];
  return `rgba(${Math.round(c0[0] + (c1[0] - c0[0]) * f)},${Math.round(c0[1] + (c1[1] - c0[1]) * f)},${Math.round(c0[2] + (c1[2] - c0[2]) * f)},${a})`;
};
const easeOutBack = (k: number) => { const c1 = 1.7, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
const easeIn = (k: number) => k * k * k;

function ensure() {
  cv = document.querySelector<HTMLCanvasElement>('canvas.portal');
  ui = document.querySelector<HTMLElement>('.portal-ui');
  if (!cv) return false;
  ctx = cv.getContext('2d')!;
  const dpr = Math.min(devicePixelRatio, 1.5);
  W = innerWidth; H = innerHeight;
  cv.width = W * dpr; cv.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  R = Math.max(30, Math.min(64, W / 22));
  cells = [];
  const w = Math.sqrt(3) * R, h = 1.5 * R;
  for (let row = -1; row * h < H + R * 2; row++) for (let c = -1; c * w < W + w; c++) cells.push({ x: c * w + (row % 2 ? w / 2 : 0), y: row * h, d: 0 });
  return true;
}

function hex(x: number, y: number, r: number, rot: number) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = rot + Math.PI / 6 + (i * Math.PI) / 3;
    const px = x + r * Math.cos(a), py = y + r * Math.sin(a);
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.closePath();
}

function run(mode: 'in' | 'out', dur: number): Promise<void> {
  cancelAnimationFrame(raf);
  return new Promise((res) => {
    const t0 = performance.now();
    const o = mode === 'in' ? origin : { x: W / 2, y: H / 2 };
    let maxD = 1;
    cells.forEach((c) => { c.d = Math.hypot(c.x - o.x, c.y - o.y); maxD = Math.max(maxD, c.d); });
    const spread = dur * 0.6, life = dur * 0.4;
    const frame = (now: number) => {
      const t = (now - t0) / 1000;
      ctx.clearRect(0, 0, W, H);
      let done = true;
      for (const c of cells) {
        const k = Math.min(1, Math.max(0, (t - (c.d / maxD) * spread) / life));
        if (k < 1) done = false;
        const tint = c.d / maxD;
        if (mode === 'in') {
          if (k <= 0) continue;
          hex(c.x, c.y, R * 1.02 * easeOutBack(k), (1 - k) * 1.2);
          ctx.fillStyle = '#07070b'; ctx.fill();
          if (k < 1) { ctx.lineWidth = 1.5; ctx.strokeStyle = col(tint, 1 - k * 0.6); ctx.stroke(); }
          else { hex(c.x, c.y, R * 0.94, 0); ctx.lineWidth = 0.6; ctx.strokeStyle = col(tint, 0.14); ctx.stroke(); }
        } else {
          const s = 1 - easeIn(k);
          if (s <= 0.01) continue;
          hex(c.x, c.y, R * 1.02 * s, k * 1.4);
          ctx.fillStyle = '#07070b'; ctx.fill();
          ctx.lineWidth = 1.5; ctx.strokeStyle = col(tint, k > 0 ? 0.9 * (1 - k) + 0.1 : 0.14); ctx.stroke();
        }
      }
      if (mode === 'in' && t > dur * 0.5) ui?.classList.add('show');
      if (!done) raf = requestAnimationFrame(frame);
      else { if (mode === 'out') { ctx.clearRect(0, 0, W, H); cv!.style.visibility = 'hidden'; } res(); } // after 'in' the sealed frame simply stays
    };
    raf = requestAnimationFrame(frame);
  });
}

export function initPortal() {
  if ((window as unknown as { __portal?: boolean }).__portal) return;
  (window as unknown as { __portal: boolean }).__portal = true;
  document.addEventListener('pointerdown', (e) => { origin = { x: e.clientX, y: e.clientY }; }, { capture: true, passive: true });
  document.addEventListener('keydown', () => { origin = { x: innerWidth / 2, y: innerHeight / 2 }; }, { capture: true });
  document.addEventListener('astro:before-preparation', (ev) => {
    if (reduce() || !ensure()) return;
    const e = ev as Event & { loader: () => Promise<void>; to: URL };
    const route = e.to?.pathname || '/';
    const label = ui?.querySelector<HTMLElement>('.pu-route');
    if (label) { label.textContent = '→ ' + route; label.style.setProperty('--n', String(route.length + 2)); }
    cv!.style.visibility = 'visible';
    const original = e.loader;
    e.loader = async () => { await Promise.all([run('in', 0.62), original()]); };
  });
  document.addEventListener('astro:after-swap', () => {
    if (!cv || cv.style.visibility !== 'visible') return;
    ui?.classList.remove('show');
    run('out', 0.75);
  });
}
