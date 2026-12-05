// A realistic 3D humanoid robot at a desk, typing automation commands on a keyboard.
// Arms use two-bone inverse kinematics; each hand has jointed fingers (3 phalanges) and a thumb.
// Every character typed is a real finger press on a real key; the monitor shows the text as it is typed.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export type Log = (cmd: string, out: string, state?: 'busy' | 'ok') => void;

const TASKS = [
  { cmd: 'scan sensors --all', out: 'ultrasonic 42 cm · line ▮▯▮ · flame clear' },
  { cmd: 'calibrate arm --dof 4', out: 'base 90° · shoulder 45° · elbow 30° · grip ok' },
  { cmd: 'plan route --avoid obstacles', out: '3 waypoints · 1.8 m · 0 collisions' },
  { cmd: 'sort parcels --by colour', out: 'red → bay A · blue → bay B · 12/12 placed' },
  { cmd: 'tune pid --line-follower', out: 'Kp 1.8 · Ki 0.02 · Kd 6.5 · error ±2 mm' },
  { cmd: 'log report --to class', out: 'report.pdf saved · 5 tasks · 0 faults' },
];

const DESK_Y = 0.74;
const KB = { x: 0, y: DESK_Y + 0.022, z: 0.2, cols: 13, rows: 4, key: 0.026, gap: 0.0055 };
const DOWN = new THREE.Vector3(0, -1, 0);

export function mountRobot(host: HTMLElement, log: Log) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 40);
  camera.position.set(1.3, 1.6, -1.2);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(-0.08, 1.1, 0.22);
  controls.enableDamping = true; controls.enableZoom = false; controls.enablePan = false;
  controls.minPolarAngle = 0.7; controls.maxPolarAngle = 1.5;
  controls.minAzimuthAngle = Math.PI * 0.55; controls.maxAzimuthAngle = Math.PI * 1.35;

  // lights
  scene.add(new THREE.HemisphereLight(0xfff1dd, 0x1a1422, 0.35));
  const key = new THREE.DirectionalLight(0xfff4e6, 2.4);
  key.position.set(2, 4, 2.5); key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -1.5, right: 1.5, top: 1.5, bottom: -1.5 }); key.shadow.bias = -0.0003; key.shadow.normalBias = 0.015;
  scene.add(key);
  const rimA = new THREE.PointLight(0xff8a3d, 6, 5); rimA.position.set(-1.4, 1.8, 1.4); scene.add(rimA);
  const rimB = new THREE.PointLight(0x9a6bff, 6, 5); rimB.position.set(1.2, 1.6, -1.2); scene.add(rimB);
  const screenGlow = new THREE.PointLight(0x7fe9ff, 1.6, 1.4); screenGlow.position.set(-0.2, 1.05, 0.05); scene.add(screenGlow);

  // materials
  const shell = new THREE.MeshPhysicalMaterial({ color: 0xf1ede6, roughness: 0.28, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.1 });
  const joint = new THREE.MeshStandardMaterial({ color: 0x24252c, roughness: 0.32, metalness: 0.85 });
  const steel = new THREE.MeshStandardMaterial({ color: 0xb9bcc4, roughness: 0.22, metalness: 1 });
  const visor = new THREE.MeshPhysicalMaterial({ color: 0x07070b, roughness: 0.05, metalness: 0.3, clearcoat: 1, clearcoatRoughness: 0.02 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0, emissive: 0x7fe9ff, emissiveIntensity: 3 });
  const coreMat = new THREE.MeshStandardMaterial({ color: 0, emissive: 0xff9a3c, emissiveIntensity: 2.5 });
  const accent = new THREE.MeshPhysicalMaterial({ color: 0xff8a3d, roughness: 0.3, clearcoat: 1, emissive: 0xff5a1f, emissiveIntensity: 0.12 });
  const deskMat = new THREE.MeshStandardMaterial({ color: 0x1b1a20, roughness: 0.45, metalness: 0.2 });
  const mesh = (g: THREE.BufferGeometry, m: THREE.Material) => { const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; return o; };
  const put = (parent: THREE.Object3D, o: THREE.Object3D, x: number, y: number, z: number) => { o.position.set(x, y, z); parent.add(o); return o; };

  // floor
  const fade = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d')!; const g = x.createRadialGradient(128, 128, 10, 128, 128, 128); g.addColorStop(0, '#fff'); g.addColorStop(0.65, '#777'); g.addColorStop(1, '#000'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); return new THREE.CanvasTexture(c); })();
  const floor = new THREE.Mesh(new THREE.CircleGeometry(2.6, 64), new THREE.MeshStandardMaterial({ color: 0x101016, roughness: 0.4, metalness: 0.3, transparent: true, alphaMap: fade }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

  // ---------- desk, monitor, keyboard, props ----------
  const desk = mesh(new RoundedBoxGeometry(1.4, 0.04, 0.72, 3, 0.012), deskMat); desk.position.set(0, DESK_Y - 0.02, 0.05); scene.add(desk);
  [[-0.64, -0.26], [0.64, -0.26], [-0.64, 0.36], [0.64, 0.36]].forEach(([x, z]) => { const l = mesh(new THREE.CylinderGeometry(0.018, 0.018, DESK_Y - 0.04, 16), steel); l.position.set(x, (DESK_Y - 0.04) / 2, z); scene.add(l); });

  const screenCanvas = document.createElement('canvas'); screenCanvas.width = 1024; screenCanvas.height = 600;
  const sctx = screenCanvas.getContext('2d')!;
  const screenTex = new THREE.CanvasTexture(screenCanvas); screenTex.colorSpace = THREE.SRGBColorSpace; screenTex.anisotropy = 8;
  const mon = new THREE.Group(); mon.position.set(-0.36, DESK_Y, 0.02); mon.rotation.set(-0.06, 1.2, 0, 'YXZ'); scene.add(mon);
  put(mon, mesh(new RoundedBoxGeometry(0.66, 0.4, 0.025, 3, 0.01), joint), 0, 0.36, 0);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.635, 0.372), new THREE.MeshStandardMaterial({ map: screenTex, emissive: 0xffffff, emissiveMap: screenTex, emissiveIntensity: 0.95, roughness: 0.15 }));
  screen.position.set(0, 0.36, 0.0135); mon.add(screen);
  put(mon, mesh(new THREE.BoxGeometry(0.05, 0.2, 0.03), steel), 0, 0.12, -0.03);
  put(mon, mesh(new RoundedBoxGeometry(0.24, 0.012, 0.16, 2, 0.005), steel), 0, 0.006, -0.02);

  const kb = new THREE.Group(); kb.position.set(KB.x, DESK_Y, KB.z); scene.add(kb);
  const kbW = KB.cols * (KB.key + KB.gap) + 0.02, kbD = KB.rows * (KB.key + KB.gap) + 0.04;
  put(kb, mesh(new RoundedBoxGeometry(kbW, 0.016, kbD + 0.03, 3, 0.006), joint), 0, 0.008, 0);
  type Key = { m: THREE.Mesh; mat: THREE.MeshStandardMaterial; base: number; press: number; wx: number; wz: number };
  const keys: Key[] = [];
  const capGeo = new RoundedBoxGeometry(KB.key, 0.012, KB.key, 2, 0.004);
  const keyAt = (c: number, r: number, w = 1) => {
    const mat = new THREE.MeshStandardMaterial({ color: 0x2e2f37, roughness: 0.55, metalness: 0.2, emissive: 0xff9a3c, emissiveIntensity: 0 });
    const m = mesh(w === 1 ? capGeo : new RoundedBoxGeometry(KB.key * w + KB.gap * (w - 1), 0.012, KB.key, 2, 0.004), mat);
    const x = -kbW / 2 + 0.01 + (c + w / 2) * (KB.key + KB.gap) - KB.gap / 2 + (r % 2) * 0.006;
    const z = -kbD / 2 + 0.03 + r * (KB.key + KB.gap);
    m.position.set(x, 0.022, z); kb.add(m);
    keys.push({ m, mat, base: 0.022, press: 0, wx: KB.x + x, wz: KB.z + z });
  };
  for (let r = 0; r < KB.rows; r++) for (let c = 0; c < KB.cols; c++) { if (r === 3 && c >= 3 && c < 10) continue; keyAt(c, r); }
  keyAt(3, 3, 7); // space bar
  const spaceKey = keys[keys.length - 1];
  const enterKey = keys.filter((k) => k !== spaceKey).reduce((best, k) => (k.wx - k.wz * 0.3 > best.wx - best.wz * 0.3 ? k : best));
  const kbLight = mesh(new THREE.BoxGeometry(kbW - 0.01, 0.002, 0.004), new THREE.MeshStandardMaterial({ color: 0, emissive: 0xff8a3d, emissiveIntensity: 2 })); kbLight.position.set(0, 0.004, kbD / 2 + 0.014); kb.add(kbLight);

  const mouse = mesh(new THREE.CapsuleGeometry(0.022, 0.035, 6, 16), joint); mouse.rotation.x = Math.PI / 2; mouse.scale.set(1, 1, 0.55); mouse.position.set(0.34, DESK_Y + 0.012, 0.24); scene.add(mouse);
  const mug = new THREE.Group(); mug.position.set(0.42, DESK_Y, -0.05); scene.add(mug);
  const mugMat = new THREE.MeshPhysicalMaterial({ color: 0xff8a3d, roughness: 0.3, clearcoat: 1, side: THREE.DoubleSide });
  put(mug, mesh(new THREE.CylinderGeometry(0.04, 0.036, 0.1, 32, 1, true), mugMat), 0, 0.05, 0);
  const handle = mesh(new THREE.TorusGeometry(0.025, 0.007, 10, 24, Math.PI), mugMat); handle.position.set(0.045, 0.05, 0); handle.rotation.z = -Math.PI / 2; mug.add(handle);
  const coffee = new THREE.Mesh(new THREE.CircleGeometry(0.036, 24), new THREE.MeshStandardMaterial({ color: 0x2a1408, roughness: 0.2 })); coffee.rotation.x = -Math.PI / 2; coffee.position.y = 0.085; mug.add(coffee);

  // ---------- robot (faces -Z, toward the screen) ----------
  const robot = new THREE.Group(); robot.position.set(0, 0, 0.6); robot.rotation.y = Math.PI; scene.add(robot);
  const torso = new THREE.Group(); torso.position.y = 0.96; robot.add(torso);
  const stool = mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.06, 40), joint); stool.position.set(0, 0.5, -0.06); robot.add(stool);
  const pole = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.46, 16), steel); pole.position.set(0, 0.25, -0.06); robot.add(pole);
  const hips = mesh(new THREE.SphereGeometry(0.15, 32, 24), joint); hips.scale.set(1.1, 0.6, 0.8); hips.position.set(0, 0.62, -0.02); robot.add(hips);
  [-1, 1].forEach((s) => {
    const thigh = mesh(new THREE.CapsuleGeometry(0.055, 0.26, 8, 20), shell); thigh.rotation.x = Math.PI / 2; thigh.position.set(s * 0.1, 0.6, 0.15); robot.add(thigh);
    const knee = mesh(new THREE.SphereGeometry(0.05, 20, 16), joint); knee.position.set(s * 0.1, 0.6, 0.33); robot.add(knee);
    const shin = mesh(new THREE.CapsuleGeometry(0.045, 0.36, 8, 20), shell); shin.position.set(s * 0.1, 0.36, 0.35); robot.add(shin);
    const foot = mesh(new RoundedBoxGeometry(0.09, 0.05, 0.18, 2, 0.02), joint); foot.position.set(s * 0.1, 0.03, 0.4); robot.add(foot);
  });
  const chestPts = [[0, 0], [0.11, 0], [0.13, 0.04], [0.16, 0.14], [0.185, 0.24], [0.17, 0.3], [0.1, 0.34], [0, 0.35]].map(([r, y]) => new THREE.Vector2(r, y));
  const chest = mesh(new THREE.LatheGeometry(chestPts, 64), shell); chest.scale.z = 0.72; torso.add(chest);
  const waist = mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.14, 32), joint); waist.position.y = -0.06; torso.add(waist);
  [0, 0.04, 0.08].forEach((y) => { const r = mesh(new THREE.TorusGeometry(0.105, 0.006, 8, 48), steel); r.rotation.x = Math.PI / 2; r.position.y = -0.1 + y; torso.add(r); });
  const core = mesh(new THREE.TorusGeometry(0.035, 0.008, 12, 40), coreMat); core.position.set(0, 0.2, 0.128); torso.add(core);
  const coreIn = mesh(new THREE.CircleGeometry(0.026, 32), coreMat); coreIn.position.set(0, 0.2, 0.127); torso.add(coreIn);
  const stripeL = mesh(new THREE.BoxGeometry(0.004, 0.14, 0.004), accent); stripeL.position.set(-0.07, 0.16, 0.115); stripeL.rotation.z = -0.15; torso.add(stripeL);
  const stripeR = stripeL.clone(); stripeR.position.x = 0.07; stripeR.rotation.z = 0.15; torso.add(stripeR);
  const backpack = mesh(new RoundedBoxGeometry(0.2, 0.2, 0.06, 3, 0.02), joint); backpack.position.set(0, 0.18, -0.14); torso.add(backpack);
  const neck = new THREE.Group(); neck.position.y = 0.35; torso.add(neck);
  put(neck, mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.08, 24), joint), 0, 0.04, 0);
  const head = new THREE.Group(); head.position.y = 0.17; neck.add(head);
  const skull = mesh(new THREE.SphereGeometry(0.105, 48, 36), shell); skull.scale.set(0.95, 1.05, 1.08); head.add(skull);
  const face = mesh(new THREE.SphereGeometry(0.1, 48, 32, Math.PI * 0.16, Math.PI * 0.68, Math.PI * 0.3, Math.PI * 0.36), visor); face.scale.set(0.99, 1.04, 1.14); face.position.z = 0.004; head.add(face);
  const eyes = new THREE.Group(); eyes.position.set(0, 0.01, 0.112); head.add(eyes);
  [-1, 1].forEach((s) => { const e = mesh(new THREE.CapsuleGeometry(0.009, 0.026, 6, 12), eyeMat); e.rotation.z = Math.PI / 2; e.position.x = s * 0.034; eyes.add(e); });
  [-1, 1].forEach((s) => { const ear = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.02, 32), joint); ear.rotation.z = Math.PI / 2; ear.position.set(s * 0.1, 0, 0); head.add(ear); const ring = mesh(new THREE.TorusGeometry(0.018, 0.0025, 8, 32), steel); ring.rotation.y = Math.PI / 2; ring.position.set(s * 0.112, 0, 0); head.add(ring); });
  const fin = mesh(new RoundedBoxGeometry(0.01, 0.022, 0.13, 2, 0.004), accent); fin.position.set(0, 0.108, -0.01); head.add(fin);

  type Finger = { segs: THREE.Group[]; rest: number[]; press: number; t: number };
  type Arm = { side: number; ws: number; shoulder: THREE.Group; upper: THREE.Group; fore: THREE.Group; hand: THREE.Group; fingers: Finger[]; thumb: Finger; target: THREE.Vector3; goal: THREE.Vector3; l1: number; l2: number };
  const arms: Arm[] = [];
  const L1 = 0.27, L2 = 0.25;
  const buildFinger = (parent: THREE.Group, x: number, y: number, z: number, lens: number[], r: number, rest: number[]): Finger => {
    const segs: THREE.Group[] = [];
    let p: THREE.Object3D = parent;
    lens.forEach((len, i) => {
      const g = new THREE.Group(); if (i === 0) g.position.set(x, y, z); else g.position.set(0, 0, -lens[i - 1]); p.add(g);
      g.add(mesh(new THREE.SphereGeometry(r * 1.08, 14, 10), joint));
      const seg = mesh(new THREE.CapsuleGeometry(r * (1 - i * 0.08), Math.max(0.002, len - r * 1.8), 6, 12), shell); seg.rotation.x = Math.PI / 2; seg.position.z = -len / 2; g.add(seg);
      if (i === lens.length - 1) { const pad = mesh(new THREE.SphereGeometry(r * 0.75, 10, 8), accent); pad.position.set(0, -r * 0.5, -len + r * 0.6); g.add(pad); }
      segs.push(g); p = g;
    });
    return { segs, rest, press: 0, t: 0 };
  };
  const FX = [0.026, 0.009, -0.008, -0.025];
  [-1, 1].forEach((side) => {
    const shoulder = new THREE.Group(); shoulder.position.set(side * 0.215, 0.29, 0); torso.add(shoulder);
    shoulder.add(mesh(new THREE.SphereGeometry(0.058, 28, 20), joint));
    const pad = mesh(new THREE.SphereGeometry(0.075, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.55), shell); pad.position.y = 0.01; pad.rotation.z = side * -0.35; shoulder.add(pad);
    const upper = new THREE.Group(); shoulder.add(upper);
    const ua = mesh(new THREE.CylinderGeometry(0.042, 0.036, L1 - 0.05, 24), shell); ua.position.y = -L1 / 2; upper.add(ua);
    const band = mesh(new THREE.TorusGeometry(0.039, 0.004, 8, 32), accent); band.rotation.x = Math.PI / 2; band.position.y = -L1 * 0.35; upper.add(band);
    const fore = new THREE.Group(); fore.position.y = -L1; upper.add(fore);
    fore.add(mesh(new THREE.SphereGeometry(0.04, 24, 18), joint));
    const fa = mesh(new THREE.CylinderGeometry(0.036, 0.028, L2 - 0.04, 24), shell); fa.position.y = -L2 / 2; fore.add(fa);
    const hand = new THREE.Group(); hand.position.y = -L2; fore.add(hand);
    hand.add(mesh(new THREE.SphereGeometry(0.026, 18, 14), joint));
    const palm = mesh(new RoundedBoxGeometry(0.076, 0.022, 0.07, 3, 0.009), shell); palm.position.set(0, -0.012, -0.04); hand.add(palm);
    const back = mesh(new RoundedBoxGeometry(0.05, 0.004, 0.04, 2, 0.002), accent); back.position.set(0, 0.0, -0.04); hand.add(back);
    const fl = [[0.03, 0.022, 0.018], [0.033, 0.024, 0.019], [0.031, 0.022, 0.018], [0.025, 0.018, 0.015]];
    const fingers = FX.map((x, i) => buildFinger(hand, side * x, -0.012, -0.077, fl[i], 0.0072 - i * 0.0004, [-0.5, -0.55, -0.35]));
    const thumb = buildFinger(hand, side * 0.04, -0.016, -0.03, [0.026, 0.022], 0.0078, [-0.35, -0.25]);
    thumb.segs[0].rotation.order = 'YZX'; thumb.segs[0].rotation.y = -side * 0.9; thumb.segs[0].rotation.z = -side * 0.5;
    const home = new THREE.Vector3(-side * 0.1, KB.y + 0.07, KB.z + 0.1);
    arms.push({ side, ws: -side, shoulder, upper, fore, hand, fingers, thumb, target: home.clone(), goal: home.clone(), l1: L1, l2: L2 });
  });

  // ---------- IK ----------
  const tq = new THREE.Quaternion(), v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), v3 = new THREE.Vector3();
  const handWorldQ = (ws: number) => new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.14, ws * 0.16, ws * 0.1, 'YXZ'));
  const solveArm = (a: Arm, t: THREE.Vector3) => {
    torso.updateMatrixWorld(true);
    const s = a.shoulder.getWorldPosition(v1);
    const dir = v2.copy(t).sub(s); let d = dir.length(); dir.normalize();
    d = Math.min(d, a.l1 + a.l2 - 1e-3);
    const along = (a.l1 * a.l1 - a.l2 * a.l2 + d * d) / (2 * d);
    const h = Math.sqrt(Math.max(0, a.l1 * a.l1 - along * along));
    const poleV = v3.set(a.ws * 0.55, -0.6, 0.45).normalize(); // elbows out, down and back toward the body
    poleV.sub(dir.clone().multiplyScalar(poleV.dot(dir))).normalize();
    const elbow = s.clone().addScaledVector(dir, along).addScaledVector(poleV, h);
    const wrist = s.clone().addScaledVector(dir, d);
    a.shoulder.getWorldQuaternion(tq);
    a.upper.quaternion.copy(tq.clone().invert().multiply(new THREE.Quaternion().setFromUnitVectors(DOWN, elbow.clone().sub(s).normalize())));
    a.upper.updateMatrixWorld(true);
    a.upper.getWorldQuaternion(tq);
    a.fore.quaternion.copy(tq.clone().invert().multiply(new THREE.Quaternion().setFromUnitVectors(DOWN, wrist.clone().sub(elbow).normalize())));
    a.fore.updateMatrixWorld(true);
    a.fore.getWorldQuaternion(tq);
    a.hand.quaternion.copy(tq.clone().invert().multiply(handWorldQ(a.ws)));
  };

  // ---------- screen ----------
  const lines: { text: string; cls: string }[] = [{ text: 'pearl-bot 2.4 · automation shell', cls: 'dim' }, { text: '', cls: '' }];
  let typed = '', taskI = 0, phase: 'think' | 'type' | 'enter' | 'run' = 'think', phaseT = 0, charT = 0;
  const drawScreen = (cursorOn: boolean) => {
    const x = sctx, W = 1024, H = 600;
    const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0c0a14'); g.addColorStop(1, '#05070c'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.fillStyle = 'rgba(255,255,255,.06)'; x.fillRect(0, 0, W, 44);
    ['#ff6a3d', '#ffb15c', '#6be3a0'].forEach((c, i) => { x.fillStyle = c; x.beginPath(); x.arc(28 + i * 26, 22, 8, 0, 7); x.fill(); });
    x.fillStyle = '#a7a3b0'; x.font = '20px "JetBrains Mono", monospace'; x.fillText('pearl-bot ~ automation', 120, 29);
    x.font = '26px "JetBrains Mono", monospace';
    const all = [...lines, { text: phase === 'type' || phase === 'enter' ? '$ pearl-bot ' + typed : '$ ', cls: 'cmd' }];
    const show = all.slice(-14);
    show.forEach((l, i) => { x.fillStyle = l.cls === 'cmd' ? '#f1d3a1' : l.cls === 'ok' ? '#4ee59b' : l.cls === 'dim' ? '#6f6b78' : '#cfcad6'; x.fillText(l.text, 34, 92 + i * 36); });
    if (cursorOn) { const lastL = show[show.length - 1]; const w = x.measureText(lastL.text).width; x.fillStyle = '#ff9a3c'; x.fillRect(36 + w, 92 + (show.length - 1) * 36 - 22, 14, 28); }
    for (let y = 0; y < H; y += 3) { x.fillStyle = 'rgba(255,255,255,.015)'; x.fillRect(0, y, W, 1); }
    screenTex.needsUpdate = true;
  };
  drawScreen(true);

  // ---------- typing: which finger, which key ----------
  const leftKeys = keys.filter((k) => k !== spaceKey && k.wx < 0.005);
  const rightKeys = keys.filter((k) => k !== spaceKey && k !== enterKey && k.wx >= 0.005);
  const press = (ch: string) => {
    let arm: Arm, f: Finger, k: Key, fi = 0;
    if (ch === ' ') { arm = arms[Math.random() < 0.5 ? 0 : 1]; f = arm.thumb; k = spaceKey; }
    else if (ch === '\n') { arm = arms.find((a) => a.ws > 0)!; fi = 3; f = arm.fingers[3]; k = enterKey; }
    else {
      const code = ch.toLowerCase().charCodeAt(0);
      arm = arms[code % 2];
      const pool = arm.ws < 0 ? leftKeys : rightKeys;
      k = pool[(code * 7 + typed.length) % pool.length];
      // finger chosen by the key's column inside that hand's half: outer keys use outer fingers
      const xs = pool.map((p) => p.wx), lo = Math.min(...xs), hi = Math.max(...xs);
      const rel = (k.wx - lo) / Math.max(1e-6, hi - lo); // 0 = far left
      fi = arm.ws < 0 ? 3 - Math.min(3, Math.floor(rel * 4)) : Math.min(3, Math.floor(rel * 4));
      f = arm.fingers[fi];
    }
    f.press = 1; f.t = 0;
    k.press = 1; k.mat.emissiveIntensity = 1.8;
    // place the hand so that finger is over the key (robot faces -Z, so its left is world +X)
    const fx = (f === arm.thumb ? 0.04 : FX[fi]) * arm.side; // the finger's sideways offset from the wrist
    arm.goal.set(k.wx - fx, KB.y + 0.062, k.wz + 0.098 + (f === arm.thumb ? -0.045 : 0));
  };

  // ---------- loop ----------
  const size = () => { const w = host.clientWidth, h = host.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
  size();
  const ro = new ResizeObserver(size); ro.observe(host);
  let visible = true;
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.05 }); io.observe(host);
  let last = performance.now(), elapsed = 0, raf = 0, blinkT = 2, lookDown = 0, cursorT = 0;
  const tmpT = new THREE.Vector3();

  const frame = () => {
    raf = requestAnimationFrame(frame);
    const now = performance.now(); const dt = Math.min((now - last) / 1000, 0.05); last = now;
    if (!visible || document.hidden) return;
    elapsed += dt;
    const task = TASKS[taskI % TASKS.length];
    phaseT += dt;
    if (!reduce) {
      if (phase === 'think' && phaseT > 1.2) { phase = 'type'; phaseT = 0; typed = ''; charT = 0.2; }
      else if (phase === 'type') {
        charT -= dt;
        if (charT <= 0) {
          if (typed.length < task.cmd.length) { const ch = task.cmd[typed.length]; typed += ch; press(ch); charT = 0.09 + Math.random() * 0.1 + (ch === ' ' ? 0.06 : 0); }
          else { phase = 'enter'; phaseT = 0; press('\n'); }
        }
      } else if (phase === 'enter' && phaseT > 0.4) {
        lines.push({ text: '$ pearl-bot ' + task.cmd, cls: 'cmd' }, { text: '  working…', cls: 'dim' });
        phase = 'run'; phaseT = 0;
      } else if (phase === 'run' && phaseT > 1.0) {
        lines.pop(); lines.push({ text: '  ' + task.out + '  ✓', cls: 'ok' });
        log(task.cmd, task.out, taskI % TASKS.length === TASKS.length - 1 ? 'ok' : 'busy');
        taskI++; phase = 'think'; phaseT = 0;
        arms.forEach((a) => a.goal.set(a.ws * 0.1, KB.y + 0.07, KB.z + 0.1));
      }
    }
    cursorT += dt; if (cursorT > 0.12) { cursorT = 0; drawScreen(Math.floor(elapsed * 2) % 2 === 0); }

    // torso: breathing, slight lean toward the keyboard while typing
    const lean = phase === 'type' || phase === 'enter' ? 0.16 : 0.1;
    torso.rotation.x += (lean - torso.rotation.x) * 0.05;
    torso.position.y = 0.96 + Math.sin(elapsed * 1.6) * 0.004;

    arms.forEach((a, i) => {
      const k = 1 - Math.exp(-dt * (phase === 'type' || phase === 'enter' ? 14 : 4));
      a.target.lerp(a.goal, k);
      const idle = phase === 'think' || phase === 'run';
      tmpT.copy(a.target); tmpT.y += idle ? Math.sin(elapsed * 1.7 + i * 2) * 0.004 : 0;
      solveArm(a, tmpT);
      [...a.fingers, a.thumb].forEach((f, fi) => {
        if (f.press > 0) { f.t += dt; if (f.t > 0.18) f.press = 0; }
        const stroke = f.press > 0 ? Math.sin(Math.min(1, f.t / 0.18) * Math.PI) : 0;
        const wiggle = idle ? Math.sin(elapsed * 2.3 + fi * 1.3 + i) * 0.06 : 0;
        // the pressing finger dips; its neighbours lift slightly, like a real typist
        const neighbour = a.fingers.some((o, oi) => o.press > 0 && Math.abs(oi - fi) === 1) ? 0.12 : 0;
        f.segs.forEach((s, si) => { s.rotation.x = f.rest[si] + wiggle + neighbour * (si === 0 ? 1 : 0) - stroke * (si === 0 ? 0.6 : 0.22); });
      });
    });
    keys.forEach((k) => { if (k.press > 0) k.press = Math.max(0, k.press - dt * 7); k.m.position.y = k.base - Math.sin(k.press * Math.PI * 0.5) * 0.006; k.mat.emissiveIntensity = Math.max(0, k.mat.emissiveIntensity - dt * 4); });

    // head: reads the screen, glances at the keyboard while thinking, small natural motion, blinking
    lookDown += ((phase === 'think' ? 0.32 : phase === 'run' ? -0.06 : 0.12) - lookDown) * (1 - Math.exp(-dt * 3));
    head.rotation.x += (lookDown + Math.sin(elapsed * 0.7) * 0.03 - head.rotation.x) * 0.08;
    head.rotation.y += ((phase === 'think' ? 0.08 : 0.45) + Math.sin(elapsed * 0.45) * 0.06 - head.rotation.y) * 0.05;
    head.rotation.z += (Math.sin(elapsed * 0.6) * 0.03 - head.rotation.z) * 0.05;
    blinkT -= dt; const blink = blinkT < 0.12 ? Math.abs(Math.sin((blinkT / 0.12) * Math.PI)) : 1; if (blinkT < 0) blinkT = 2.5 + Math.random() * 3;
    eyes.scale.y = Math.max(0.15, blink);
    eyeMat.emissiveIntensity = phase === 'run' ? 4 : 3;
    coreMat.emissiveIntensity = 2.2 + Math.sin(elapsed * 3) * 0.6 + (phase === 'run' ? 1 : 0);
    controls.update();
    renderer.render(scene, camera);
  };
  arms.forEach((a) => solveArm(a, a.target));
  frame();

  return () => {
    cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); controls.dispose(); renderer.dispose(); pmrem.dispose(); screenTex.dispose();
    scene.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) { m.geometry.dispose(); (Array.isArray(m.material) ? m.material : [m.material]).forEach((x) => x.dispose()); } });
    renderer.domElement.remove();
  };
}
