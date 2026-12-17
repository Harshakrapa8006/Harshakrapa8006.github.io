import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { PORTFOLIO } from '../data/portfolioData';
import {
  createBadgeTexture,
  createBasketballTexture,
  createClockFaceTexture,
  createCorkTexture,
  createKeyLegendTexture,
  createDietCokeInkTexture,
  createDustSpriteTexture,
  createKraftTexture,
  createOakTexture,
  createPlasterWallTexture,
  createSkyBackdropTexture,
  createStickyNoteTexture,
  createSunbeamTexture,
} from './textures';

export type InteractiveTarget =
  | 'workstation'
  | 'powerbutton'
  | 'dietcoke'
  | 'earphones'
  | 'camera'
  | 'basketball'
  | 'board'
  | 'clock'
  | 'portrait';

// Wall pieces the camera can step up to.
export type FocusTarget = 'board' | 'clock' | 'portrait';

export interface DustField {
  points: THREE.Points;
  material: THREE.PointsMaterial;
  phases: Float32Array;
  speeds: Float32Array;
}

export interface BuiltDeskScene {
  root: THREE.Group;
  screenAnchor: THREE.Object3D;
  canGroup: THREE.Group;
  ball: THREE.Mesh;
  clockHands: { hour: THREE.Object3D; minute: THREE.Object3D; second: THREE.Object3D };
  focusables: Record<FocusTarget, THREE.Object3D>;
  ledMaterial: THREE.MeshStandardMaterial;
  dust: DustField;
  hitMeshes: { mesh: THREE.Object3D; target: InteractiveTarget }[];
  dispose: () => void;
}

// Key widths in units, one array per row (15u wide, classic 60% layout).
const KEY_ROWS = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2],
  [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5],
  [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25],
  [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.75],
  [1.25, 1.25, 1.25, 6.25, 1.25, 1.25, 1.25, 1.25],
];

const KEY_LABELS = [
  ['esc', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', '⌫'],
  ['tab', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']', '\\'],
  ['caps', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', "'", 'enter'],
  ['shift', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/', 'shift'],
  ['ctrl', 'win', 'alt', '', 'alt', 'fn', 'menu', 'ctrl'],
];

const NOTE_COLORS = ['#F4DE78', '#F5C79C', '#CFE0F2', '#F4DE78'];

export function buildDeskObjects(): BuiltDeskScene {
  const root = new THREE.Group();
  const hitMeshes: BuiltDeskScene['hitMeshes'] = [];
  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  const rbox = (w: number, h: number, d: number, r: number, seg = 3) =>
    track(new RoundedBoxGeometry(w, h, d, seg, r));
  const std = (params: THREE.MeshStandardMaterialParameters) => track(new THREE.MeshStandardMaterial(params));
  const add = (geo: THREE.BufferGeometry, mat: THREE.Material, parent: THREE.Object3D, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const tag = (obj: THREE.Object3D, target: InteractiveTarget) =>
    obj.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) hitMeshes.push({ mesh: child, target });
    });
  const cable = (pts: [number, number, number][], radius: number, parent: THREE.Object3D, mat: THREE.Material) =>
    add(
      track(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), 40, radius, 8, false)),
      mat,
      parent
    );

  // ── Materials ─────────────────────────────────────────────────────────
  const oakMat = std({ map: track(createOakTexture()), roughness: 0.72, metalness: 0.02 });
  const oakTrimMat = std({ color: 0x3b3129, roughness: 0.7, metalness: 0.03 });
  const plasterTex = track(createPlasterWallTexture());
  const plasterMat = std({ map: plasterTex, bumpMap: plasterTex, bumpScale: 0.6, roughness: 0.94 });
  const feltMat = std({ color: 0x232220, roughness: 0.96 });
  const puttyMat = std({ color: 0xdfddd7, roughness: 0.5, metalness: 0.02 });
  const puttyDarkMat = std({ color: 0xc3c0b9, roughness: 0.55, metalness: 0.02 });
  const bezelMat = std({ color: 0x18191b, roughness: 0.4, metalness: 0.1 });
  const charcoalMat = std({ color: 0x2b2a28, roughness: 0.7 });
  const keycapMat = std({ color: 0xe9e7e1, roughness: 0.46 });
  const modKeyMat = std({ color: 0xbbb8b1, roughness: 0.5 });
  const escKeyMat = std({ color: 0xc86d2d, roughness: 0.45 });
  const enterKeyMat = std({ color: 0x2c58a0, roughness: 0.45 });
  const chromeMat = std({ color: 0xd5d8dd, roughness: 0.2, metalness: 0.9 });
  const ledMaterial = std({ color: 0xc86d2d, emissive: 0xc86d2d, emissiveIntensity: 1.5, roughness: 0.3 });

  // ── Room: plaster wall, wainscot, window with sunlight ─────────────────
  const room = new THREE.Group();
  root.add(room);

  add(track(new THREE.BoxGeometry(11.4, 6.8, 0.16)), plasterMat, room, 0, 2.45, -1.48).castShadow = false;

  // Framed portrait (the owner's own photo), matted gallery-style.
  const frame = new THREE.Group();
  frame.position.set(1.24, 1.74, -1.38);
  room.add(frame);
  add(rbox(0.66, 0.84, 0.04, 0.008, 2), oakTrimMat, frame);
  add(track(new THREE.PlaneGeometry(0.58, 0.76)), std({ color: 0xf1ece2, roughness: 0.9 }), frame, 0, 0, 0.021);
  const photoTex = track(new THREE.TextureLoader().load('/assets/harsha-portrait.jpg'));
  photoTex.colorSpace = THREE.SRGBColorSpace;
  // Crop the neighbour's sleeve on the left edge; keep a 3:4 portrait.
  photoTex.repeat.set(0.84, 0.84);
  photoTex.offset.set(0.16, 0.09);
  add(track(new THREE.PlaneGeometry(0.42, 0.56)), std({ map: photoTex, roughness: 0.55 }), frame, 0, 0.02, 0.022);
  tag(frame, 'portrait');

  // Right wall with a real window opening.
  const wx = 2.58;
  add(track(new THREE.BoxGeometry(0.18, 6.2, 1.4)), plasterMat, room, wx, 2.15, -1.58);
  add(track(new THREE.BoxGeometry(0.18, 6.2, 2.8)), plasterMat, room, wx, 2.15, 2.08);
  add(track(new THREE.BoxGeometry(0.18, 2.6, 1.6)), plasterMat, room, wx, 3.8, -0.1);
  add(track(new THREE.BoxGeometry(0.18, 1.68, 1.6)), plasterMat, room, wx, -0.12, -0.1);

  const sky = new THREE.Mesh(
    track(new THREE.PlaneGeometry(3.8, 3.4)),
    track(new THREE.MeshBasicMaterial({ map: track(createSkyBackdropTexture()), fog: false }))
  );
  sky.rotation.y = -Math.PI / 2;
  sky.position.set(3.05, 1.62, -0.1);
  room.add(sky);

  add(rbox(0.28, 0.055, 1.66, 0.012, 2), oakTrimMat, room, wx - 0.04, 0.72, -0.1);
  add(rbox(0.22, 0.055, 1.62, 0.012, 2), oakTrimMat, room, wx - 0.01, 2.5, -0.1);
  add(track(new THREE.BoxGeometry(0.06, 1.78, 0.045)), oakTrimMat, room, wx, 1.61, -0.1);
  for (const hy of [1.31, 1.9]) {
    add(track(new THREE.BoxGeometry(0.05, 0.036, 1.56)), oakTrimMat, room, wx, hy, -0.1);
  }
  for (let i = 0; i < 5; i++) {
    add(track(new THREE.BoxGeometry(0.065, 0.008, 1.52)), oakTrimMat, room, wx - 0.03, 2.41 - i * 0.075, -0.1).rotation.z = 0.42;
  }

  const beamMat = track(
    new THREE.MeshBasicMaterial({
      map: track(createSunbeamTexture()),
      color: 0xffd9a8,
      transparent: true,
      opacity: 0.05,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    })
  );
  const beam1 = new THREE.Mesh(track(new THREE.PlaneGeometry(2.4, 3.9)), beamMat);
  beam1.position.set(1.05, 1.25, -0.18);
  beam1.rotation.set(0.18, 0.25, 0.96);
  const beam2 = new THREE.Mesh(track(new THREE.PlaneGeometry(2.1, 3.6)), beamMat);
  beam2.position.set(0.95, 1.1, 0.24);
  beam2.rotation.set(-0.12, -0.2, 0.98);
  room.add(beam1, beam2);

  const floor = new THREE.Mesh(track(new THREE.PlaneGeometry(12, 8)), std({ color: 0x2a241e, roughness: 0.95 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, -1.05, 0);
  room.add(floor);

  // Dust only inside the window's light, never between the camera and the screen.
  const dustCount = 90;
  const positions = new Float32Array(dustCount * 3);
  const phases = new Float32Array(dustCount);
  const speeds = new Float32Array(dustCount);
  for (let i = 0; i < dustCount; i++) {
    const rand = (seed: number) => {
      const s = Math.sin(i * seed) * 43758.5453;
      return s - Math.floor(s);
    };
    positions[i * 3] = 0.8 + rand(12.9898) * 1.65;
    positions[i * 3 + 1] = 0.3 + rand(78.233) * 2.0;
    positions[i * 3 + 2] = -0.9 + rand(39.425) * 1.5;
    phases[i] = rand(12.9898) * Math.PI * 2;
    speeds[i] = 0.4 + rand(78.233) * 0.75;
  }
  const dustGeo = track(new THREE.BufferGeometry());
  dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const dustMat = track(
    new THREE.PointsMaterial({
      map: track(createDustSpriteTexture()),
      color: 0xfff6e5,
      size: 0.018,
      transparent: true,
      opacity: 0.32,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const dustPoints = new THREE.Points(dustGeo, dustMat);
  root.add(dustPoints);

  // ── Desk + felt mat ───────────────────────────────────────────────────
  add(rbox(7.2, 0.22, 4.2, 0.03), oakMat, root, 0, -0.11, 0).castShadow = false;
  add(rbox(2.9, 0.016, 1.85, 0.008, 2), feltMat, root, -0.26, 0.008, 0.12);

  // ── HK-01 workstation ────────────────────────────────────────────────
  const ws = new THREE.Group();
  ws.position.set(-0.22, 0, -0.44);
  ws.rotation.y = 0.06;
  root.add(ws);

  add(rbox(1.15, 0.08, 0.72, 0.03), puttyDarkMat, ws, 0, 0.04, 0);
  add(rbox(0.46, 0.24, 0.34, 0.03), puttyDarkMat, ws, 0, 0.17, -0.14);
  add(rbox(1.76, 1.24, 0.78, 0.045, 4), puttyMat, ws, 0, 0.86, -0.06);
  add(rbox(1.42, 0.92, 0.32, 0.09, 4), puttyDarkMat, ws, 0, 0.85, -0.52);
  add(rbox(1.58, 1.06, 0.06, 0.022), bezelMat, ws, 0, 0.88, 0.32);

  const screen = new THREE.Mesh(
    track(new THREE.PlaneGeometry(1.46, 0.96)),
    track(new THREE.MeshBasicMaterial({ color: 0x18191b }))
  );
  screen.position.set(0, 0.88, 0.353);
  ws.add(screen);

  const screenAnchor = new THREE.Object3D();
  screenAnchor.position.set(0, 0.88, 0.356);
  ws.add(screenAnchor);

  const badge = new THREE.Mesh(
    track(new THREE.PlaneGeometry(0.2, 0.05)),
    std({ map: track(createBadgeTexture('HK-01')), transparent: true, roughness: 0.6 })
  );
  badge.position.set(-0.6, 0.318, 0.332);
  ws.add(badge);

  // Keyboard: real keycaps, modifiers a shade darker, Esc + Enter as accents.
  const kb = new THREE.Group();
  kb.position.set(-0.14, 0.016, 0.66);
  kb.rotation.x = 0.05;
  ws.add(kb);
  add(rbox(1.14, 0.05, 0.44, 0.018), puttyMat, kb, 0, 0.025, 0);
  add(rbox(1.07, 0.01, 0.375, 0.004, 1), charcoalMat, kb, 0, 0.05, 0);

  const unit = 0.068;
  const keyGeos = new Map<number, THREE.BufferGeometry>();
  KEY_ROWS.forEach((row, r) => {
    let x = -7.5 * unit;
    row.forEach((w, c) => {
      if (!keyGeos.has(w)) keyGeos.set(w, rbox(w * unit - 0.012, 0.028, unit - 0.012, 0.007, 2));
      const isEsc = r === 0 && c === 0;
      const isEnter = r === 2 && c === row.length - 1;
      const mat = isEsc ? escKeyMat : isEnter ? enterKeyMat : w !== 1 && w !== 6.25 ? modKeyMat : keycapMat;
      add(keyGeos.get(w)!, mat, kb, x + (w * unit) / 2, 0.069, -2 * unit + r * unit);
      x += w * unit;
    });
  });
  const legends = new THREE.Mesh(
    track(new THREE.PlaneGeometry(15 * unit, 5 * unit)),
    std({
      map: track(createKeyLegendTexture(KEY_ROWS, KEY_LABELS, new Set(['0:0', '2:12']))),
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    })
  );
  legends.rotation.x = -Math.PI / 2;
  legends.position.set(0, 0.0836, 0);
  kb.add(legends);

  // Mouse + cables tucked behind the monitor foot.
  add(track(new THREE.SphereGeometry(1, 32, 20)), puttyMat, ws, 0.62, 0.016, 0.66).scale.set(0.075, 0.042, 0.125);
  add(track(new THREE.CylinderGeometry(0.012, 0.012, 0.012, 16)), charcoalMat, ws, 0.62, 0.056, 0.6).rotation.z = Math.PI / 2;
  cable([[0.62, 0.022, 0.535], [0.6, 0.02, 0.46], [0.5, 0.02, 0.4], [0.42, 0.022, 0.3]], 0.006, ws, puttyDarkMat);
  cable([[-0.14, 0.03, 0.44], [-0.12, 0.02, 0.4], [-0.02, 0.022, 0.34]], 0.006, ws, puttyDarkMat);

  tag(ws, 'workstation');

  const power = new THREE.Group();
  ws.add(power);
  add(rbox(0.06, 0.028, 0.02, 0.006, 1), bezelMat, power, 0.6, 0.318, 0.336);
  add(track(new THREE.SphereGeometry(0.015, 12, 12)), ledMaterial, power, 0.69, 0.318, 0.334);
  const powerHitPad = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.18, 0.08, 0.05)),
    track(new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }))
  );
  powerHitPad.position.set(0.645, 0.318, 0.34);
  power.add(powerHitPad);
  tag(power, 'powerbutton');

  // ── Sticky notes: two on the bezel (clear of the live screen), two on the wall ──
  const addNote = (parent: THREE.Object3D, i: number, size: number, x: number, y: number, z: number, rotZ: number) => {
    const text = PORTFOLIO.deskNotes[i];
    if (!text) return;
    const geo = track(new THREE.PlaneGeometry(size, size, 1, 6));
    const pos = geo.attributes.position;
    // Adhesive strip stays flat; the lower half lifts off the surface.
    for (let v = 0; v < pos.count; v++) {
      const t = Math.max(0, (size * 0.1 - pos.getY(v)) / (size * 0.6));
      pos.setZ(v, t * t * size * 0.13);
    }
    geo.computeVertexNormals();
    const mat = std({
      map: track(createStickyNoteTexture(text, NOTE_COLORS[i % NOTE_COLORS.length])),
      roughness: 0.92,
      side: THREE.DoubleSide,
    });
    add(geo, mat, parent, x, y, z).rotation.z = rotZ;
  };
  addNote(ws, 0, 0.19, 0.85, 1.3, 0.357, -0.07);
  addNote(ws, 1, 0.19, -0.85, 0.46, 0.357, 0.05);

  // ── Cork board (left of the monitor): the wall notes live here, room left for more ──
  const board = new THREE.Group();
  board.position.set(-1.78, 1.18, -1.4);
  room.add(board);
  add(rbox(1.02, 0.72, 0.03, 0.006, 2), oakTrimMat, board, 0, 0, 0.015);
  add(track(new THREE.PlaneGeometry(0.94, 0.64)), std({ map: track(createCorkTexture()), roughness: 0.96 }), board, 0, 0, 0.031);
  addNote(board, 2, 0.3, -0.2, 0.02, 0.033, 0.04);
  addNote(board, 3, 0.2, 0.27, 0.13, 0.033, -0.06);
  const pinGeo = track(new THREE.SphereGeometry(0.014, 12, 10));
  add(pinGeo, std({ color: 0xc0392b, roughness: 0.35 }), board, -0.2, 0.15, 0.05);
  add(pinGeo, std({ color: 0x2c58a0, roughness: 0.35 }), board, 0.27, 0.21, 0.05);
  tag(board, 'board');

  // ── Wall clock (right of the portrait): brass rim, Roman face, Hyderabad time ──
  const clock = new THREE.Group();
  clock.position.set(2.02, 1.72, -1.4);
  room.add(clock);
  const brass = std({ color: 0xb08d57, metalness: 0.85, roughness: 0.35 });
  add(track(new THREE.CylinderGeometry(0.21, 0.21, 0.04, 64)), brass, clock, 0, 0, 0.02).rotation.x = Math.PI / 2;
  add(track(new THREE.CircleGeometry(0.19, 64)), std({ map: track(createClockFaceTexture()), roughness: 0.6 }), clock, 0, 0, 0.0405);
  const hand = (w: number, len: number, z: number, mat: THREE.Material) => {
    const geo = track(new THREE.BoxGeometry(w, len, 0.004));
    geo.translate(0, len / 2 - 0.02, 0);
    return add(geo, mat, clock, 0, 0, z);
  };
  const handMat = std({ color: 0x141414, roughness: 0.5 });
  const clockHands = {
    hour: hand(0.013, 0.1, 0.046, handMat),
    minute: hand(0.008, 0.15, 0.05, handMat),
    second: hand(0.003, 0.17, 0.054, std({ color: 0x8b2a1e, roughness: 0.4 })),
  };
  add(track(new THREE.CylinderGeometry(0.011, 0.011, 0.012, 16)), brass, clock, 0, 0, 0.058).rotation.x = Math.PI / 2;
  tag(clock, 'clock');

  // ── Closed notebook, pen, sticky pad ──────────────────────────────────
  const kraftMat = std({ map: track(createKraftTexture()), roughness: 0.86 });
  const nb = new THREE.Group();
  nb.position.set(1.6, 0, 0.3);
  nb.rotation.y = -0.2;
  root.add(nb);
  add(rbox(0.9, 0.008, 1.22, 0.004, 1), kraftMat, nb, 0, 0.004, 0);
  add(rbox(0.87, 0.026, 1.19, 0.004, 1), std({ color: 0xece4d2, roughness: 0.9 }), nb, 0.008, 0.021, 0);
  add(rbox(0.9, 0.008, 1.22, 0.004, 1), kraftMat, nb, 0, 0.038, 0);
  add(track(new THREE.BoxGeometry(0.018, 0.046, 1.232)), std({ color: 0x2a2522, roughness: 0.8 }), nb, 0.34, 0.022, 0);

  const pen = new THREE.Group();
  pen.position.set(-0.05, 0.065, 0.05);
  pen.rotation.set(0, 0.62, Math.PI / 2);
  nb.add(pen);
  const penBody = std({ color: 0x3a4354, roughness: 0.36, metalness: 0.14 });
  const penBlue = std({ color: 0x1b4f9c, roughness: 0.32, metalness: 0.18 });
  add(track(new THREE.CylinderGeometry(0.022, 0.021, 0.62, 18)), penBody, pen);
  add(track(new THREE.CylinderGeometry(0.0225, 0.0225, 0.07, 18)), penBlue, pen, 0, -0.11, 0);
  add(track(new THREE.CylinderGeometry(0.023, 0.023, 0.09, 18)), penBlue, pen, 0, 0.28, 0);
  // Capped: the cap sits over the tip, clip on the cap.
  add(track(new THREE.CylinderGeometry(0.025, 0.024, 0.17, 18)), penBlue, pen, 0, -0.265, 0);
  add(track(new THREE.BoxGeometry(0.01, 0.13, 0.012)), chromeMat, pen, 0.027, -0.24, 0);

  add(rbox(0.19, 0.04, 0.19, 0.004, 1), std({ color: 0xf2da6c, roughness: 0.9 }), nb, 0.22, 0.062, -0.36).rotation.y = 0.35;

  // ── Pocket camera (rangefinder-style compact) ─────────────────────────
  const cam = new THREE.Group();
  cam.position.set(0.95, 0.016, 1.0);
  cam.rotation.y = -0.6;
  root.add(cam);
  const leather = std({ color: 0x1d1d1f, roughness: 0.88 });
  const silver = std({ color: 0xcfcdc8, roughness: 0.3, metalness: 0.85 });
  const glass = track(new THREE.MeshPhysicalMaterial({ color: 0x0a0c11, roughness: 0.05, metalness: 0.3, clearcoat: 1 }));
  add(rbox(0.44, 0.035, 0.15, 0.012), silver, cam, 0, 0.0175, 0);
  add(rbox(0.436, 0.17, 0.146, 0.01), leather, cam, 0, 0.12, 0);
  add(rbox(0.44, 0.05, 0.15, 0.014), silver, cam, 0, 0.23, 0);
  const lens = (r: number, len: number, z: number, mat: THREE.Material) => {
    add(track(new THREE.CylinderGeometry(r, r, len, 40)), mat, cam, 0.07, 0.12, z).rotation.x = Math.PI / 2;
  };
  lens(0.062, 0.07, 0.11, leather);
  lens(0.066, 0.014, 0.145, silver);
  lens(0.046, 0.006, 0.152, glass);
  add(rbox(0.07, 0.04, 0.01, 0.006, 1), glass, cam, -0.14, 0.23, 0.075);
  add(track(new THREE.CylinderGeometry(0.034, 0.034, 0.024, 32)), silver, cam, 0.1, 0.267, -0.02);
  add(track(new THREE.CylinderGeometry(0.027, 0.027, 0.02, 32)), silver, cam, 0.175, 0.265, -0.03);
  add(track(new THREE.CylinderGeometry(0.011, 0.011, 0.014, 16)), chromeMat, cam, 0.165, 0.262, 0.035);
  add(rbox(0.06, 0.012, 0.05, 0.003, 1), charcoalMat, cam, -0.04, 0.261, 0);
  tag(cam, 'camera');

  // ── Diet Coke on a cork coaster ───────────────────────────────────────
  const canGroup = new THREE.Group();
  canGroup.position.set(-1.74, 0.016, 0.32);
  root.add(canGroup);
  add(track(new THREE.CylinderGeometry(0.2, 0.2, 0.014, 48)), std({ color: 0xa27e54, roughness: 0.94 }), canGroup, 0, 0.007, 0);

  // Lathe profile of a 300 ml sleek can: domed base, straight wall, necked shoulder, rolled rim.
  const profile: [number, number][] = [
    [0, 0.026], [0.06, 0.012], [0.095, 0.0], [0.11, 0.004], [0.123, 0.024], [0.128, 0.05],
    [0.128, 0.53], [0.118, 0.565], [0.104, 0.585], [0.1, 0.598], [0.103, 0.605], [0.1, 0.611],
    [0.094, 0.606], [0.092, 0.594], [0, 0.594],
  ];
  const aluminium = track(
    new THREE.MeshPhysicalMaterial({ color: 0xdfe2e6, metalness: 1, roughness: 0.26, clearcoat: 0.4, clearcoatRoughness: 0.2 })
  );
  add(track(new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), 64)), aluminium, canGroup, 0, 0.014, 0);

  const ink = new THREE.Mesh(
    track(new THREE.CylinderGeometry(0.1288, 0.1288, 0.46, 64, 1, true)),
    std({ map: track(createDietCokeInkTexture()), transparent: true, roughness: 0.35, metalness: 0.2 })
  );
  ink.position.y = 0.014 + 0.29;
  ink.rotation.y = Math.PI + 0.32;
  canGroup.add(ink);

  add(track(new THREE.TorusGeometry(0.022, 0.0042, 8, 24)), aluminium, canGroup, 0, 0.611, -0.018).rotation.x = Math.PI / 2;
  add(rbox(0.03, 0.005, 0.05, 0.002, 1), aluminium, canGroup, 0, 0.61, 0.012);
  tag(canGroup, 'dietcoke');

  // ── Basketball resting on the window sill ─────────────────────────────
  const ball = add(
    track(new THREE.SphereGeometry(0.11, 40, 24)),
    std({ map: track(createBasketballTexture()), roughness: 0.78 }),
    root,
    wx - 0.06,
    0.7475 + 0.11,
    -0.5
  );
  ball.rotation.set(0.4, 0.9, 0.2);
  tag(ball, 'basketball');

  // ── Wired earphones (toggle desk audio) ───────────────────────────────
  const earphones = new THREE.Group();
  earphones.position.x = 0.28; // follows the monitor's jack
  root.add(earphones);
  const wireMat = std({ color: 0x161719, roughness: 0.52, metalness: 0.08 });
  add(track(new THREE.CylinderGeometry(0.015, 0.015, 0.07, 12)), wireMat, earphones, -1.39, 0.34, -0.22).rotation.z = Math.PI / 2;
  cable([[-1.42, 0.34, -0.22], [-1.48, 0.12, -0.06], [-1.45, 0.024, 0.28], [-1.36, 0.03, 0.64], [-1.28, 0.03, 0.92]], 0.009, earphones, wireMat);
  add(track(new THREE.CylinderGeometry(0.018, 0.018, 0.06, 12)), wireMat, earphones, -1.28, 0.03, 0.93).rotation.x = Math.PI / 2;
  cable([[-1.28, 0.03, 0.96], [-1.35, 0.03, 1.08], [-1.4, 0.031, 1.15]], 0.007, earphones, wireMat);
  cable([[-1.28, 0.03, 0.96], [-1.19, 0.03, 1.08], [-1.13, 0.031, 1.15]], 0.007, earphones, wireMat);
  const budGeo = track(new THREE.SphereGeometry(0.034, 16, 16));
  const stemGeo = track(new THREE.CylinderGeometry(0.012, 0.01, 0.065, 12));
  const nozzleGeo = track(new THREE.CylinderGeometry(0.02, 0.024, 0.02, 14));
  for (const [x, z, rotY] of [
    [-1.42, 1.18, 0.45],
    [-1.12, 1.17, -0.6],
  ]) {
    const bud = new THREE.Group();
    bud.position.set(x, 0.038, z);
    bud.rotation.y = rotY;
    earphones.add(bud);
    add(budGeo, wireMat, bud).scale.set(1.15, 0.85, 0.95);
    add(stemGeo, wireMat, bud, 0, -0.008, -0.04).rotation.x = Math.PI / 2.4;
    add(nozzleGeo, chromeMat, bud, 0.03, 0, 0).rotation.z = Math.PI / 2;
  }
  tag(earphones, 'earphones');

  return {
    root,
    screenAnchor,
    canGroup,
    ball,
    clockHands,
    focusables: { board, clock, portrait: frame },
    ledMaterial,
    dust: { points: dustPoints, material: dustMat, phases, speeds },
    hitMeshes,
    dispose: () => disposables.forEach((d) => d.dispose()),
  };
}
