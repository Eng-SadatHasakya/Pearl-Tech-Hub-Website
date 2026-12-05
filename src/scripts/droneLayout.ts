// Where the hero drone hovers, from the page layout (no three.js here, so the still picture can use it at once).
// ax, ay = centre in px relative to the hero; W = drone width on screen; phone = small screen layout.
export interface DroneSpot { ax: number; ay: number; W: number; phone: boolean }

export function droneSpot(hero: HTMLElement): DroneSpot | null {
  const w = hero.clientWidth;
  const hr = hero.getBoundingClientRect(), rel = (r: DOMRect) => ({ l: r.left - hr.left, r: r.right - hr.left, t: r.top - hr.top, b: r.bottom - hr.top });
  const h1 = hero.querySelector('h1'), eb = hero.querySelector('.eyebrow'), feed = hero.querySelector<HTMLElement>('[data-feed]'), spec = hero.querySelector<HTMLElement>('[data-spec]');
  if (!h1 || !eb || !feed) return null;
  const H = rel(h1.getBoundingClientRect()), E = rel(eb.getBoundingClientRect()), F = rel(feed.getBoundingClientRect());
  if (w <= 700) { const W = Math.min(230, w * 0.56); return { W, ax: F.r - W * 0.42, ay: F.t + 6, phone: true }; }
  const S = spec && spec.offsetParent ? rel(spec.getBoundingClientRect()) : null;
  const right = S ? S.l : F.l - 30, left = H.l - 20, top = 110, bottom = Math.max(E.t + 40, top + 220);
  const W = Math.max(260, Math.min((right - left) * 0.9, (bottom - top) * 2.4, w * 0.46, 900));
  return { W, ax: (left + right) / 2, ay: (top + bottom) / 2 + 24, phone: false };
}

// The still picture (public/media/hero/drone.webp, rendered from the 3D drone at rest) relative to the spot,
// in units of W: left/top offsets of the picture's box from the centre, and its width. Measured by tools/drone-still.py.
export const STILL = {
  desk: { left: -0.4771, top: -0.1659, width: 0.9722 },
  phone: { left: -0.4889, top: -0.1511, width: 0.9684 },
};
