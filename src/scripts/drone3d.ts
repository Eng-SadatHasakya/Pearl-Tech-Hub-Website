// The home hero's "camera drone": an original, unbranded quadcopter drawn in code (no model file).
// It hovers in the open space beside the headline, its gimbal camera aims at the live-feed frame
// (the feed is what it is filming), it banks toward the pointer, re-aims with a scan pulse on every
// chapter, and flies up and over the visitor as the page scrolls on.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { droneSpot, type DroneSpot } from './droneLayout';

export interface DroneApi { chapter(i: number): void; destroy(): void; }


function radial(stops: [number, string][]) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d')!; const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  stops.forEach(([o, col]) => gr.addColorStop(o, col)); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// fromStill: the still picture is already on screen, so start in its pose (no drop-in) and take over without a jump
export function mountDrone(hero: HTMLElement, canvas: HTMLCanvasElement, opts: { fromStill?: boolean } = {}): DroneApi | null {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer: THREE.WebGLRenderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch { return null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.7;
  const camera = new THREE.PerspectiveCamera(28, 1, 0.05, 20);
  camera.position.set(0, 0.75, 2.4); camera.lookAt(0, 0, 0);

  // lights: warm key from the top left, violet and aqua rims from behind (the brand gradient)
  const key = new THREE.DirectionalLight(0xffe2bd, 2.4); key.position.set(-1.5, 2.5, 1.5); scene.add(key);
  const rimA = new THREE.DirectionalLight(0xb26bff, 2.2); rimA.position.set(1.8, 0.6, -1.6); scene.add(rimA);
  const rimB = new THREE.DirectionalLight(0x5fe6de, 1.4); rimB.position.set(-1.8, 0.2, -1.4); scene.add(rimB);
  const under = new THREE.PointLight(0xff8a3d, 0.8, 1.2); under.position.set(0, -0.25, 0.1); scene.add(under);

  // materials
  const shell = new THREE.MeshPhysicalMaterial({ color: 0x1b1b21, metalness: 0.4, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.1 });
  const panel = new THREE.MeshPhysicalMaterial({ color: 0x2a2a32, metalness: 0.5, roughness: 0.35, clearcoat: 0.8 });
  const carbon = new THREE.MeshPhysicalMaterial({ color: 0x0f0f13, metalness: 0.25, roughness: 0.45, clearcoat: 0.6, clearcoatRoughness: 0.3 });
  const champ = new THREE.MeshStandardMaterial({ color: 0xe9c89a, metalness: 1, roughness: 0.25 });
  const orange = new THREE.MeshStandardMaterial({ color: 0xf88000, metalness: 0.75, roughness: 0.3 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x06070c, metalness: 0.1, roughness: 0.04, clearcoat: 1 });
  const iris = new THREE.MeshBasicMaterial({ color: 0x5fe6de });
  const bladeMat = new THREE.MeshStandardMaterial({ color: 0x15151a, metalness: 0.3, roughness: 0.4, transparent: true, opacity: 1, side: THREE.DoubleSide });
  const discTex = radial([[0, 'rgba(255,255,255,0)'], [0.18, 'rgba(255,255,255,0.05)'], [0.8, 'rgba(255,240,220,0.22)'], [0.93, 'rgba(255,230,200,0.32)'], [1, 'rgba(255,255,255,0)']]);
  const glowTex = radial([[0, 'rgba(255,255,255,1)'], [0.25, 'rgba(255,255,255,0.45)'], [1, 'rgba(255,255,255,0)']]);

  const root = new THREE.Group(); scene.add(root);   // placement + scroll flight
  const rig = new THREE.Group(); root.add(rig);      // hover, bank, yaw
  rig.rotation.order = 'YXZ';
  const add = (g: THREE.BufferGeometry, m: THREE.Material, p: [number, number, number], parent: THREE.Object3D = rig) => { const o = new THREE.Mesh(g, m); o.position.set(...p); parent.add(o); return o; };

  // hull, dome, side rails, front sensors, rear vents
  add(new RoundedBoxGeometry(0.25, 0.075, 0.4, 5, 0.034), shell, [0, 0, 0]);
  const dome = add(new THREE.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), glass, [0, 0.033, -0.012]); dome.scale.set(0.1, 0.05, 0.165);
  add(new RoundedBoxGeometry(0.21, 0.012, 0.34, 3, 0.005), panel, [0, 0.031, 0]);
  [-1, 1].forEach((s) => add(new THREE.BoxGeometry(0.004, 0.014, 0.32), champ, [s * 0.1265, 0.002, 0]));
  [-1, 1].forEach((s) => { const e = add(new THREE.CylinderGeometry(0.013, 0.013, 0.006, 24), glass, [s * 0.052, 0.006, 0.2]); e.rotation.x = Math.PI / 2; });
  [0, 1, 2].forEach((k) => add(new THREE.BoxGeometry(0.14, 0.004, 0.006), carbon, [0, 0.016 - k * 0.014, -0.201]));
  add(new THREE.BoxGeometry(0.08, 0.007, 0.004), orange, [0, -0.015, 0.201]);

  // arms, motors, propellers, guards and nav lights
  const props: { g: THREE.Group; dir: number; disc: THREE.Mesh }[] = [];
  const navs: THREE.Sprite[] = [];
  const bladeShape = new THREE.Shape();
  bladeShape.moveTo(0, -0.007); bladeShape.quadraticCurveTo(0.066, -0.016, 0.124, -0.004); bladeShape.lineTo(0.125, 0.005); bladeShape.quadraticCurveTo(0.062, 0.012, 0, 0.007);
  const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, { depth: 0.0022, bevelEnabled: false }); bladeGeo.rotateX(-Math.PI / 2);
  [45, 135, 225, 315].forEach((deg, i) => {
    const a = (deg * Math.PI) / 180, dx = Math.sin(a), dz = Math.cos(a), R = 0.29;
    const arm = add(new RoundedBoxGeometry(0.034, 0.024, 0.2, 3, 0.01), carbon, [dx * 0.2, 0.004, dz * 0.2]); arm.rotation.y = a;
    const m = new THREE.Group(); m.position.set(dx * R, 0.012, dz * R); rig.add(m);
    add(new THREE.CylinderGeometry(0.029, 0.031, 0.034, 32), shell, [0, 0, 0], m);
    add(new THREE.CylinderGeometry(0.0315, 0.0315, 0.008, 32), orange, [0, 0.004, 0], m);
    add(new THREE.CylinderGeometry(0.011, 0.013, 0.012, 20), champ, [0, 0.022, 0], m);
    // guard ring with three struts
    const ringY = 0.03;
    const ring = add(new THREE.TorusGeometry(0.142, 0.0055, 10, 72), carbon, [0, ringY, 0], m); ring.rotation.x = Math.PI / 2;
    const lip = add(new THREE.TorusGeometry(0.142, 0.0017, 6, 72), champ, [0, ringY + 0.006, 0], m); lip.rotation.x = Math.PI / 2;
    [0, Math.PI / 2, -Math.PI / 2].forEach((o) => { const s = add(new THREE.BoxGeometry(0.004, 0.004, 0.14), carbon, [Math.sin(a + o) * 0.07, ringY - 0.006, Math.cos(a + o) * 0.07], m); s.rotation.y = a + o; });
    // propeller: two twisted blades plus a soft motion disc
    const g = new THREE.Group(); g.position.y = 0.032; m.add(g);
    [0, Math.PI].forEach((r) => { const b = new THREE.Mesh(bladeGeo, bladeMat); b.rotation.set(0.16, r, 0); g.add(b); });
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.132, 48), new THREE.MeshBasicMaterial({ map: discTex, transparent: true, opacity: 0, depthWrite: false }));
    disc.rotation.x = -Math.PI / 2; disc.position.y = 0.034; m.add(disc);
    props.push({ g, dir: i % 2 ? 1 : -1, disc });
    // nav light under each motor: front amber, rear violet / aqua
    const col = dz > 0 ? 0xffad5c : dx > 0 ? 0xb26bff : 0x5fe6de;
    add(new THREE.SphereGeometry(0.006, 12, 8), new THREE.MeshBasicMaterial({ color: col }), [0, -0.02, 0], m);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: col, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    sp.scale.setScalar(0.09); sp.position.set(0, -0.02, 0); m.add(sp); navs.push(sp);
  });
  const strobe = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  strobe.scale.setScalar(0.12); strobe.position.set(0, 0.035, -0.15); rig.add(strobe);

  // landing skids
  [-1, 1].forEach((s) => {
    const x = s * 0.085;
    const c = new THREE.CatmullRomCurve3([new THREE.Vector3(x, -0.03, 0.1), new THREE.Vector3(x * 1.3, -0.105, 0.092), new THREE.Vector3(x * 1.38, -0.12, 0), new THREE.Vector3(x * 1.3, -0.105, -0.092), new THREE.Vector3(x, -0.03, -0.1)]);
    add(new THREE.TubeGeometry(c, 40, 0.0055, 10), carbon, [0, 0, 0]);
  });

  // gimbal camera under the nose: yaw yoke -> pitch head -> lens + scan beam
  const yoke = new THREE.Group(); yoke.position.set(0, -0.042, 0.135); yoke.scale.setScalar(1.25); rig.add(yoke);
  add(new RoundedBoxGeometry(0.05, 0.012, 0.03, 2, 0.004), panel, [0, 0, 0], yoke);
  [-1, 1].forEach((s) => add(new RoundedBoxGeometry(0.007, 0.046, 0.022, 2, 0.003), panel, [s * 0.031, -0.024, 0], yoke));
  const head = new THREE.Group(); head.position.y = -0.036; yoke.add(head);
  add(new THREE.SphereGeometry(0.025, 32, 20), shell, [0, 0, 0], head);
  const lens = add(new THREE.CylinderGeometry(0.0155, 0.017, 0.016, 32), glass, [0, 0, 0.022], head); lens.rotation.x = Math.PI / 2;
  const ir = add(new THREE.TorusGeometry(0.0115, 0.0016, 8, 40), iris, [0, 0, 0.0305], head);
  add(new THREE.SphereGeometry(0.0025, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff4d3a }), [0.017, 0.012, 0.012], head);
  const beamMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { uOp: { value: 0 }, uCol: { value: new THREE.Color(0x5fe6de) }, uAdd: { value: 1 } },
    vertexShader: 'varying float vZ; void main(){ vZ = position.z; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform float uOp; uniform vec3 uCol; uniform float uAdd; varying float vZ; void main(){ float a = uOp * pow(1.0 - clamp(vZ,0.0,1.0), 1.6); gl_FragColor = vec4(uCol * mix(1.0, a, uAdd), a); }',
  });
  const beamGeo = new THREE.ConeGeometry(0.1, 1, 40, 1, true); beamGeo.translate(0, -0.5, 0); beamGeo.rotateX(-Math.PI / 2);
  const beam = new THREE.Mesh(beamGeo, beamMat); beam.position.z = 0.03; head.add(beam);

  // a soft halo behind the drone so it melts into the aura instead of sitting on it
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: radial([[0, 'rgba(255,150,70,0.55)'], [0.45, 'rgba(178,107,255,0.22)'], [1, 'rgba(0,0,0,0)']]), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.5 }));
  halo.scale.setScalar(1.5); halo.position.set(0, -0.04, -0.35); root.add(halo);

  const SPAN = new THREE.Box3().setFromObject(rig).getSize(new THREE.Vector3()).x * 1.25; // on-screen width once turned and tilted, guards included

  // ---------- placement (screen layout -> world) ----------
  const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3();
  const toWorld = (x: number, y: number, w: number, h: number, out: THREE.Vector3, z = 0) => {
    plane.constant = -z; ray.setFromCamera(new THREE.Vector2((x / w) * 2 - 1, -(y / h) * 2 + 1), camera); return ray.ray.intersectPlane(plane, out) || out;
  };
  const home = new THREE.Vector3(); let scale = 1, baseYaw = 0.55;
  const target = new THREE.Vector3();
  const feed = hero.querySelector<HTMLElement>('[data-feed]');
  // ?droneshot: the drone at rest, nothing else on screen (used to render the still picture)
  const still = new URLSearchParams(location.search).has('droneshot');
  function layout() {
    const w = hero.clientWidth, h = hero.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    const spot = droneSpot(hero);
    if (!spot) return;
    const { ax, ay, W } = spot; baseYaw = spot.phone ? -0.5 : 0.55;
    (window as unknown as { __droneSpot?: DroneSpot }).__droneSpot = spot;
    toWorld(ax, ay, w, h, home);
    const a = toWorld(0, ay, w, h, tmp).x, b = toWorld(w, ay, w, h, tmp2).x; // world units across the canvas at that depth
    scale = W / (SPAN * (w / (b - a)));
  }

  // ---------- motion state ----------
  let px = 0, py = 0, sx = 0, sy = 0, kick = 0, kickV = 0, flash = 0, propSpeed = opts.fromStill ? 1 : 0, visible = true, raf = 0, alive = true;
  const t0 = performance.now(); let last = t0;
  const onMove = (e: PointerEvent) => { px = (e.clientX / innerWidth) * 2 - 1; py = (e.clientY / innerHeight) * 2 - 1; };
  addEventListener('pointermove', onMove, { passive: true });
  const ro = new ResizeObserver(() => layout()); ro.observe(hero);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(frame); }, { threshold: 0 }); io.observe(hero);
  layout();

  const look = new THREE.Vector3(), m4 = new THREE.Matrix4();
  function frame(now: number) {
    raf = 0;
    if (!alive) return;
    if (!hero.isConnected) { destroy(); return; }
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const t = (now - t0) / 1000;
    const enter = reduce || still || opts.fromStill ? 1 : Math.min(1, t / 2.2), ease = 1 - Math.pow(1 - enter, 3);
    const hr = hero.getBoundingClientRect(), p = reduce ? 0 : Math.min(1, Math.max(0, -hr.top / Math.max(1, hr.height)));
    const light = document.documentElement.dataset.theme === 'light';

    // placement, entrance (drops in from above) and scroll flight (up, toward and over the visitor)
    if (still) { px = py = 0; flash = 0; }
    sx += (px - sx) * Math.min(1, dt * 3); sy += (py - sy) * Math.min(1, dt * 3);
    root.position.set(home.x + sx * 0.03 + p * 0.25, home.y + (1 - ease) * 0.8 + p * 0.95, home.z + p * 0.9);
    root.scale.setScalar(scale * (1 + p * 0.35));
    canvas.style.opacity = String(Math.max(0, 1 - p * 1.3));

    // hover, bank toward the pointer, yaw kick on a new chapter (spring)
    kickV += (-kick * 60 - kickV * 9) * dt; kick += kickV * dt;
    rig.position.y = reduce || still ? 0 : Math.sin(t * 1.4) * 0.012;
    rig.rotation.y = baseYaw + sx * 0.22 + kick;
    rig.rotation.x = 0.1 + (reduce ? 0 : Math.sin(t * 1.1) * 0.015) + sy * 0.08 + p * 0.45;
    rig.rotation.z = (reduce ? 0 : Math.sin(t * 0.9) * 0.02) - sx * 0.12 - kickV * 0.02;

    // propellers spin up; blur disc takes over from the blades at speed
    propSpeed += ((reduce ? 0 : 1) - propSpeed) * Math.min(1, dt * 1.6);
    const spin = propSpeed * 55;
    props.forEach((pr) => { pr.g.rotation.y += pr.dir * spin * dt; (pr.disc.material as THREE.MeshBasicMaterial).opacity = reduce ? 0.35 : propSpeed * 0.75; });
    bladeMat.opacity = reduce ? 0.5 : 1 - propSpeed * 0.72;

    // lights: steady nav lights, double strobe on the tail
    const ph = t % 1.8, st = ph < 0.05 || (ph > 0.14 && ph < 0.19) ? 1 : 0;
    (strobe.material as THREE.SpriteMaterial).opacity = reduce ? 0 : st * (light ? 0.6 : 1);
    navs.forEach((n) => ((n.material as THREE.SpriteMaterial).opacity = light ? 0.55 : 0.95));
    (halo.material as THREE.SpriteMaterial).opacity = light ? 0.16 : 0.5;
    halo.visible = !still;
    under.intensity = light ? 0.3 : 0.8;

    // gimbal aims at the live feed; scan pulse after each chapter change
    if (feed) {
      const hb = hero.getBoundingClientRect(), fr = feed.getBoundingClientRect();
      toWorld(fr.left + fr.width / 2 - hb.left, fr.top + fr.height / 2 - hb.top, hb.width, hb.height, target, home.z - 0.2);
      root.updateMatrixWorld(true);
      look.copy(target); yoke.parent!.worldToLocal(look); look.sub(yoke.position);
      const yaw = Math.atan2(look.x, look.z), pitch = Math.atan2(-look.y, Math.hypot(look.x, look.z));
      yoke.rotation.y += (Math.max(-1.3, Math.min(1.3, yaw)) - yoke.rotation.y) * Math.min(1, dt * 4);
      head.rotation.x += (Math.max(-0.4, Math.min(1.2, pitch)) - head.rotation.x) * Math.min(1, dt * 4);
      head.updateMatrixWorld(true);
      m4.copy(head.matrixWorld).invert();
      const len = target.clone().applyMatrix4(m4).length();
      beam.scale.set(len * 0.9, len * 0.9, len);
    }
    flash = Math.max(0, flash - dt * 0.9);
    // dark page: the beam glows (additive); light page: a soft amber cone (normal blending), adding light would grey it
    beamMat.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
    beamMat.uniforms.uAdd.value = light ? 0 : 1;
    beamMat.uniforms.uCol.value.setHex(light ? 0xf88000 : 0x5fe6de);
    beamMat.uniforms.uOp.value = still ? 0 : (light ? 0.22 : 0.55) * flash + (reduce ? 0 : light ? 0.04 : 0.07);
    iris.color.setHSL(0.49, 0.72, 0.62 + flash * 0.3);

    renderer.render(scene, camera);
    if (visible && !document.hidden && !reduce) raf = requestAnimationFrame(frame);
    else if (reduce && t < 0.5) raf = requestAnimationFrame(frame);
  }
  const wake = () => { if (!document.hidden && visible && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  document.addEventListener('visibilitychange', wake);
  raf = requestAnimationFrame(frame);
  requestAnimationFrame(() => canvas.classList.add('on'));

  function destroy() {
    if (!alive) return; alive = false;
    cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
    removeEventListener('pointermove', onMove); document.removeEventListener('visibilitychange', wake);
    scene.traverse((o) => { const m = o as THREE.Mesh; m.geometry?.dispose(); const mat = m.material as THREE.Material | THREE.Material[] | undefined; (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => x.dispose()); });
    pmrem.dispose(); renderer.dispose(); renderer.forceContextLoss();
  }
  return {
    chapter() { flash = 1; kickV += (Math.random() < 0.5 ? -1 : 1) * 1.6; if (reduce) { layout(); requestAnimationFrame(frame); } },
    destroy,
  };
}
