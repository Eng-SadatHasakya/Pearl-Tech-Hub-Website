// The living background: a slow, domain-warped gradient in champagne, ember, violet and aqua on near-black.
// It drifts with time, bends toward the pointer, shifts colour with scroll, and each page can tint it (data-aura on <main>).
// Rendered at reduced resolution and paused when the tab is hidden; falls back to the CSS gradient without WebGL.

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;
const FRAG = `
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform vec2 uMouse; uniform float uScroll; uniform float uTint; uniform float uPulse; uniform float uLight;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), u.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x), u.y); }
float fbm(vec2 p){ float v = 0.0, a = 0.5; mat2 r = mat2(0.8, 0.6, -0.6, 0.8); for(int i = 0; i < 5; i++){ v += a*noise(p); p = r*p*2.02; a *= 0.5; } return v; }
vec3 pal(float t){
  vec3 c1 = vec3(0.96, 0.84, 0.64);   // champagne
  vec3 c2 = vec3(1.00, 0.45, 0.20);   // ember
  vec3 c3 = vec3(0.62, 0.38, 1.00);   // violet
  vec3 c4 = vec3(0.28, 0.88, 0.86);   // aqua
  t = fract(t);
  if (t < 0.25) return mix(c1, c2, t*4.0);
  if (t < 0.5) return mix(c2, c3, (t-0.25)*4.0);
  if (t < 0.75) return mix(c3, c4, (t-0.5)*4.0);
  return mix(c4, c1, (t-0.75)*4.0);
}
void main(){
  vec2 uv = gl_FragCoord.xy / uRes.xy;
  vec2 p = (gl_FragCoord.xy - 0.5*uRes.xy) / uRes.y;
  float t = uTime * 0.035;
  vec2 m = (uMouse - 0.5) * vec2(uRes.x/uRes.y, 1.0);
  p += 0.18 * (m - p) * exp(-2.2*length(p - m));           // the field leans toward the pointer
  vec2 q = vec2(fbm(p*1.3 + t), fbm(p*1.3 - t + 3.1));
  vec2 r = vec2(fbm(p*1.6 + 2.0*q + vec2(1.7, 9.2) + t*1.3), fbm(p*1.6 + 2.0*q + vec2(8.3, 2.8) - t));
  float f = fbm(p*1.2 + 2.6*r);
  vec3 col = pal(f*0.9 + uScroll*0.35 + uTint + 0.08*sin(uTime*0.05));
  float glow = smoothstep(0.35, 1.05, f + 0.25*length(q));
  float ribbon = smoothstep(0.02, 0.0, abs(fbm(p*0.9 + r*0.6 + t) - 0.52)) * 0.55;
  vec3 base = vec3(0.016, 0.016, 0.024);
  vec3 c = base + col * (glow*glow*0.62 + ribbon*0.35) * (0.75 + 0.25*uPulse);
  float halo = exp(-3.2*length(p - m)) * 0.10; c += pal(uScroll*0.3 + 0.1) * halo;
  float vig = smoothstep(1.25, 0.2, length(uv - vec2(0.55, 0.42)));
  c *= mix(0.35, 1.0, vig);
  // light theme: pastel colour flowing over warm paper
  vec3 paper = vec3(0.972, 0.958, 0.937) * (0.985 + 0.015 * vig);
  vec3 lc = mix(paper, col * 0.85 + 0.15, clamp(glow * glow * 0.42 + ribbon * 0.25 + halo * 1.8, 0.0, 0.55));
  c = mix(c, lc, uLight);
  c += (hash(gl_FragCoord.xy + uTime) - 0.5) * 0.018;      // dither so gradients never band
  gl_FragColor = vec4(c, 1.0);
}`;

type State = { mouse: [number, number]; target: [number, number]; scroll: number; tint: number; tintTarget: number; pulse: number };
const S: State = { mouse: [0.62, 0.62], target: [0.62, 0.62], scroll: 0, tint: 0, tintTarget: 0, pulse: 0 };

export function startAura() {
  const canvas = document.getElementById('aura') as HTMLCanvasElement | null;
  if (!canvas || canvas.dataset.on) return;
  canvas.dataset.on = '1';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power', preserveDrawingBuffer: false });
  if (!gl) return;
  const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const u = (n: string) => gl.getUniformLocation(prog, n);
  const uRes = u('uRes'), uTime = u('uTime'), uMouse = u('uMouse'), uScroll = u('uScroll'), uTint = u('uTint'), uPulse = u('uPulse'), uLight = u('uLight');
  let light = document.documentElement.dataset.theme === 'light' ? 1 : 0;

  const small = matchMedia('(max-width: 760px)').matches;
  const scale = small ? 0.35 : 0.5;
  const resize = () => {
    const w = Math.max(1, Math.round(innerWidth * scale)), h = Math.max(1, Math.round(innerHeight * scale));
    canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); gl.uniform2f(uRes, w, h);
  };
  resize();
  addEventListener('resize', resize);
  addEventListener('pointermove', (e) => { S.target = [e.clientX / innerWidth, 1 - e.clientY / innerHeight]; }, { passive: true });
  addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    S.scroll = max > 0 ? scrollY / max : 0;
  }, { passive: true });
  document.addEventListener('astro:page-load', () => {
    const t = Number((document.querySelector('main') as HTMLElement | null)?.dataset.aura || 0);
    S.tintTarget = t; S.pulse = 1;
  });

  let t0 = performance.now(), last = 0, raf = 0, scrollEase = 0;
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    if (document.hidden) return;
    if (now - last < (small ? 40 : 28)) return;   // ~25-35 fps is plenty for a slow field
    last = now;
    S.mouse[0] += (S.target[0] - S.mouse[0]) * 0.05; S.mouse[1] += (S.target[1] - S.mouse[1]) * 0.05;
    S.tint += (S.tintTarget - S.tint) * 0.02;
    S.pulse *= 0.97;
    scrollEase += (S.scroll - scrollEase) * 0.06;
    gl.uniform1f(uTime, reduce ? 20 : (now - t0) / 1000);
    gl.uniform2f(uMouse, S.mouse[0], S.mouse[1]);
    gl.uniform1f(uScroll, scrollEase);
    gl.uniform1f(uTint, S.tint);
    gl.uniform1f(uPulse, S.pulse);
    light += ((document.documentElement.dataset.theme === 'light' ? 1 : 0) - light) * 0.08;
    gl.uniform1f(uLight, light);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (reduce && Math.abs(light - (document.documentElement.dataset.theme === 'light' ? 1 : 0)) < 0.01) cancelAnimationFrame(raf);
  };
  raf = requestAnimationFrame(frame);
}
