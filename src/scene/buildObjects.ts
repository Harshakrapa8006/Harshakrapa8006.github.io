import * as THREE from 'three';
import {
  createDietCokeTexture,
  createDustSpriteTexture,
  createKeycapTexture,
  createKraftTexture,
  createOakTexture,
  createPlasterWallTexture,
  createRuledNotebookTexture,
  createSkyBackdropTexture,
  createSunbeamTexture,
  createWallArtTexture,
} from './textures';

export type InteractiveTarget = 'workstation' | 'powerbutton' | 'notebook' | 'dietcoke' | 'earphones';

export interface DustField {
  points: THREE.Points;
  phases: Float32Array;
  speeds: Float32Array;
}

export interface BuiltDeskScene {
  root: THREE.Group;
  screenAnchor: THREE.Object3D;
  notebookAnchor: THREE.Object3D;
  canGroup: THREE.Group;
  ledMaterial: THREE.MeshStandardMaterial;
  dust: DustField;
  hitMeshes: { mesh: THREE.Object3D; target: InteractiveTarget }[];
  dispose: () => void;
}

function tagSubtree(obj: THREE.Object3D, target: InteractiveTarget, list: BuiltDeskScene['hitMeshes']) {
  obj.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
      list.push({ mesh: child, target });
    }
  });
}

export function buildDeskObjects(): BuiltDeskScene {
  const root = new THREE.Group();
  const hitMeshes: BuiltDeskScene['hitMeshes'] = [];
  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  const oakTex = track(createOakTexture());
  const plasterTex = track(createPlasterWallTexture());
  const wallArtTex = track(createWallArtTexture());
  const skyTex = track(createSkyBackdropTexture());
  const beamTex = track(createSunbeamTexture());
  const dustTex = track(createDustSpriteTexture());
  const kraftTex = track(createKraftTexture());
  const cokeTex = track(createDietCokeTexture());
  const leftPageTex = track(createRuledNotebookTexture('left'));
  const rightPageTex = track(createRuledNotebookTexture('right'));
  const keycapTex = track(createKeycapTexture());

  // Materials
  const oakMat = track(
    new THREE.MeshStandardMaterial({
      map: oakTex,
      roughness: 0.78,
      metalness: 0.04,
    })
  );
  const oakTrimMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x3b3129,
      roughness: 0.74,
      metalness: 0.04,
    })
  );
  const plasterMat = track(
    new THREE.MeshStandardMaterial({
      map: plasterTex,
      roughness: 0.92,
      metalness: 0.0,
    })
  );
  const wainscotMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xb9b0a1,
      roughness: 0.9,
      metalness: 0.0,
    })
  );
  const deskMatCloth = track(
    new THREE.MeshStandardMaterial({
      color: 0x22211f,
      roughness: 0.92,
      metalness: 0.02,
    })
  );
  const puttyMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xdad4c7,
      roughness: 0.56,
      metalness: 0.06,
    })
  );
  const puttyDarkMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xbdb5a6,
      roughness: 0.62,
      metalness: 0.05,
    })
  );
  const bezelMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x17181a,
      roughness: 0.42,
      metalness: 0.12,
    })
  );
  const ledMaterial = track(
    new THREE.MeshStandardMaterial({
      color: 0xc86d2d,
      emissive: 0xc86d2d,
      emissiveIntensity: 1.5,
      roughness: 0.3,
    })
  );

  // ── 0. Architectural Studio Room & Sunlit Multi-Pane Window ─────────────
  const roomGroup = new THREE.Group();
  root.add(roomGroup);

  // Back plaster wall + wainscot + oak chair rail
  const backWall = new THREE.Mesh(track(new THREE.BoxGeometry(11.4, 6.8, 0.16)), plasterMat);
  backWall.position.set(0, 2.45, -1.48);
  backWall.receiveShadow = true;
  roomGroup.add(backWall);

  const wainscot = new THREE.Mesh(track(new THREE.BoxGeometry(11.4, 0.94, 0.03)), wainscotMat);
  wainscot.position.set(0, 0.45, -1.39);
  wainscot.receiveShadow = true;
  roomGroup.add(wainscot);

  const chairRail = new THREE.Mesh(track(new THREE.BoxGeometry(11.4, 0.055, 0.07)), oakTrimMat);
  chairRail.position.set(0, 0.92, -1.37);
  chairRail.castShadow = true;
  chairRail.receiveShadow = true;
  roomGroup.add(chairRail);

  // Framed architectural study positioned cleanly right of the HUD zone
  const frameOuter = new THREE.Mesh(track(new THREE.BoxGeometry(0.74, 0.92, 0.045)), oakTrimMat);
  frameOuter.position.set(1.22, 1.72, -1.38);
  frameOuter.castShadow = true;
  frameOuter.receiveShadow = true;
  roomGroup.add(frameOuter);

  const frameArt = new THREE.Mesh(
    track(new THREE.PlaneGeometry(0.65, 0.83)),
    track(new THREE.MeshStandardMaterial({ map: wallArtTex, roughness: 0.72 }))
  );
  frameArt.position.set(1.22, 1.72, -1.355);
  frameArt.receiveShadow = true;
  roomGroup.add(frameArt);

  // Right side wall with real open window aperture (z in [-0.88, 0.68], y in [0.72, 2.50])
  const wx = 2.58;
  const wallRearPier = new THREE.Mesh(track(new THREE.BoxGeometry(0.18, 6.2, 1.4)), plasterMat);
  wallRearPier.position.set(wx, 2.15, -1.58);
  wallRearPier.castShadow = true;
  wallRearPier.receiveShadow = true;
  roomGroup.add(wallRearPier);

  const wallFrontPier = new THREE.Mesh(track(new THREE.BoxGeometry(0.18, 6.2, 2.8)), plasterMat);
  wallFrontPier.position.set(wx, 2.15, 2.08);
  wallFrontPier.castShadow = true;
  wallFrontPier.receiveShadow = true;
  roomGroup.add(wallFrontPier);

  const wallHeader = new THREE.Mesh(track(new THREE.BoxGeometry(0.18, 2.6, 1.6)), plasterMat);
  wallHeader.position.set(wx, 3.8, -0.1);
  wallHeader.castShadow = true;
  wallHeader.receiveShadow = true;
  roomGroup.add(wallHeader);

  const wallApron = new THREE.Mesh(track(new THREE.BoxGeometry(0.18, 1.68, 1.6)), plasterMat);
  wallApron.position.set(wx, -0.12, -0.1);
  wallApron.castShadow = true;
  wallApron.receiveShadow = true;
  roomGroup.add(wallApron);

  // Exterior sunlit golden sky backdrop outside the window
  const skyPlane = new THREE.Mesh(
    track(new THREE.PlaneGeometry(3.8, 3.4)),
    track(new THREE.MeshBasicMaterial({ map: skyTex, fog: false }))
  );
  skyPlane.rotation.y = -Math.PI / 2;
  skyPlane.position.set(3.05, 1.62, -0.1);
  roomGroup.add(skyPlane);

  // Deep oak window sill, outer casing, mullions, and timber blind slats
  const windowSill = new THREE.Mesh(track(new THREE.BoxGeometry(0.28, 0.055, 1.66)), oakTrimMat);
  windowSill.position.set(wx - 0.04, 0.72, -0.1);
  windowSill.castShadow = true;
  windowSill.receiveShadow = true;
  roomGroup.add(windowSill);

  const windowTopFrame = new THREE.Mesh(track(new THREE.BoxGeometry(0.22, 0.055, 1.62)), oakTrimMat);
  windowTopFrame.position.set(wx - 0.01, 2.5, -0.1);
  windowTopFrame.castShadow = true;
  roomGroup.add(windowTopFrame);

  const vMullion = new THREE.Mesh(track(new THREE.BoxGeometry(0.06, 1.78, 0.045)), oakTrimMat);
  vMullion.position.set(wx, 1.61, -0.1);
  vMullion.castShadow = true;
  roomGroup.add(vMullion);

  for (const hy of [1.31, 1.9]) {
    const hMuntin = new THREE.Mesh(track(new THREE.BoxGeometry(0.05, 0.036, 1.56)), oakTrimMat);
    hMuntin.position.set(wx, hy, -0.1);
    hMuntin.castShadow = true;
    roomGroup.add(hMuntin);
  }

  // Angled upper timber Venetian blind slats casting soft sun stripes
  for (let i = 0; i < 5; i++) {
    const slat = new THREE.Mesh(track(new THREE.BoxGeometry(0.065, 0.008, 1.52)), oakTrimMat);
    slat.position.set(wx - 0.03, 2.41 - i * 0.075, -0.1);
    slat.rotation.z = 0.42;
    slat.castShadow = true;
    roomGroup.add(slat);
  }

  // Volumetric soft sunlight shafts entering from the right window
  const sunbeamMat = track(
    new THREE.MeshBasicMaterial({
      map: beamTex,
      color: 0xfff3d6,
      transparent: true,
      opacity: 0.07,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    })
  );
  const beam1 = new THREE.Mesh(track(new THREE.PlaneGeometry(2.4, 3.9)), sunbeamMat);
  beam1.position.set(1.05, 1.25, -0.18);
  beam1.rotation.set(0.18, 0.25, 0.96);
  roomGroup.add(beam1);

  const beam2 = new THREE.Mesh(track(new THREE.PlaneGeometry(2.1, 3.6)), sunbeamMat);
  beam2.position.set(0.95, 1.1, 0.24);
  beam2.rotation.set(-0.12, -0.2, 0.98);
  roomGroup.add(beam2);

  // Subtle ambient floor beneath desk
  const floorMesh = new THREE.Mesh(
    track(new THREE.PlaneGeometry(12, 8)),
    track(new THREE.MeshStandardMaterial({ color: 0x2a241e, roughness: 0.95 }))
  );
  floorMesh.rotation.x = -Math.PI / 2;
  floorMesh.position.set(0, -1.05, 0);
  roomGroup.add(floorMesh);

  // Floating sunlit dust motes (delicate scale & biased toward sunlit room volume)
  const dustCount = 135;
  const positions = new Float32Array(dustCount * 3);
  const phases = new Float32Array(dustCount);
  const speeds = new Float32Array(dustCount);
  for (let i = 0; i < dustCount; i++) {
    const s1 = Math.sin(i * 12.9898) * 43758.5453;
    const s2 = Math.sin(i * 78.233) * 29432.1234;
    const s3 = Math.sin(i * 39.425) * 19283.6712;
    const r1 = s1 - Math.floor(s1);
    const r2 = s2 - Math.floor(s2);
    const r3 = s3 - Math.floor(s3);
    positions[i * 3] = -1.2 + r1 * 3.55;
    positions[i * 3 + 1] = 0.22 + r2 * 2.05;
    positions[i * 3 + 2] = -0.95 + r3 * 2.15;
    phases[i] = r1 * Math.PI * 2;
    speeds[i] = 0.4 + r2 * 0.75;
  }
  const dustGeo = track(new THREE.BufferGeometry());
  dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const dustMat = track(
    new THREE.PointsMaterial({
      map: dustTex,
      color: 0xfff6e5,
      size: 0.019,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.36,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const dustPoints = new THREE.Points(dustGeo, dustMat);
  root.add(dustPoints);

  // ── 1. Smoked Oak Desk Surface & Mat ───────────────────────────────────
  const deskMesh = new THREE.Mesh(track(new THREE.BoxGeometry(7.2, 0.22, 4.2)), oakMat);
  deskMesh.position.set(0, -0.11, 0);
  deskMesh.receiveShadow = true;
  root.add(deskMesh);

  const matMesh = new THREE.Mesh(track(new THREE.BoxGeometry(2.9, 0.016, 1.85)), deskMatCloth);
  matMesh.position.set(-0.54, 0.008, 0.12);
  matMesh.receiveShadow = true;
  root.add(matMesh);

  // ── 2. HK-01 Compact Workstation (Center-Left) ─────────────────────────
  const workstationGroup = new THREE.Group();
  workstationGroup.position.set(-0.5, 0, -0.44);
  workstationGroup.rotation.y = 0.06;
  root.add(workstationGroup);

  const foot = new THREE.Mesh(track(new THREE.BoxGeometry(1.15, 0.09, 0.72)), puttyDarkMat);
  foot.position.set(0, 0.045, 0);
  workstationGroup.add(foot);

  const neck = new THREE.Mesh(track(new THREE.BoxGeometry(0.46, 0.22, 0.34)), puttyDarkMat);
  neck.position.set(0, 0.17, -0.14);
  workstationGroup.add(neck);

  const monitorBody = new THREE.Mesh(track(new THREE.BoxGeometry(1.76, 1.24, 0.78)), puttyMat);
  monitorBody.position.set(0, 0.86, -0.06);
  workstationGroup.add(monitorBody);

  const rearStep = new THREE.Mesh(track(new THREE.BoxGeometry(1.42, 0.92, 0.28)), puttyDarkMat);
  rearStep.position.set(0, 0.85, -0.52);
  workstationGroup.add(rearStep);

  const bezelFrame = new THREE.Mesh(track(new THREE.BoxGeometry(1.58, 1.06, 0.06)), bezelMat);
  bezelFrame.position.set(0, 0.88, 0.32);
  workstationGroup.add(bezelFrame);

  const screenMat = track(new THREE.MeshBasicMaterial({ color: 0x18191b }));
  const screenMesh = new THREE.Mesh(track(new THREE.PlaneGeometry(1.46, 0.96)), screenMat);
  screenMesh.position.set(0, 0.88, 0.353);
  workstationGroup.add(screenMesh);

  const screenAnchor = new THREE.Object3D();
  screenAnchor.position.set(0, 0.88, 0.356);
  workstationGroup.add(screenAnchor);

  const badgeSlot = new THREE.Mesh(track(new THREE.BoxGeometry(0.28, 0.025, 0.02)), bezelMat);
  badgeSlot.position.set(-0.56, 0.3, 0.332);
  workstationGroup.add(badgeSlot);

  const kbGroup = new THREE.Group();
  kbGroup.position.set(-0.14, 0.016, 0.66);
  workstationGroup.add(kbGroup);

  const kbCase = new THREE.Mesh(track(new THREE.BoxGeometry(1.14, 0.065, 0.44)), puttyMat);
  kbCase.position.set(0, 0.032, 0);
  kbCase.rotation.x = 0.06;
  kbGroup.add(kbCase);

  const keyPlateMat = track(
    new THREE.MeshStandardMaterial({
      map: keycapTex,
      roughness: 0.6,
      metalness: 0.05,
    })
  );
  const keyPlate = new THREE.Mesh(track(new THREE.BoxGeometry(1.06, 0.028, 0.37)), keyPlateMat);
  keyPlate.position.set(0, 0.068, 0);
  keyPlate.rotation.x = 0.06;
  kbGroup.add(keyPlate);

  const mouseBody = new THREE.Mesh(track(new THREE.BoxGeometry(0.18, 0.06, 0.3)), puttyMat);
  mouseBody.position.set(0.58, 0.045, 0.66);
  workstationGroup.add(mouseBody);

  const scrollWheel = new THREE.Mesh(track(new THREE.CylinderGeometry(0.016, 0.016, 0.025, 16)), bezelMat);
  scrollWheel.rotation.z = Math.PI / 2;
  scrollWheel.position.set(0.58, 0.073, 0.57);
  workstationGroup.add(scrollWheel);

  tagSubtree(workstationGroup, 'workstation', hitMeshes);

  const powerBtnGroup = new THREE.Group();
  workstationGroup.add(powerBtnGroup);

  const powerSwitchMesh = new THREE.Mesh(track(new THREE.BoxGeometry(0.055, 0.028, 0.024)), bezelMat);
  powerSwitchMesh.position.set(0.62, 0.3, 0.336);
  powerBtnGroup.add(powerSwitchMesh);

  const ledMesh = new THREE.Mesh(track(new THREE.SphereGeometry(0.017, 12, 12)), ledMaterial);
  ledMesh.position.set(0.69, 0.3, 0.335);
  powerBtnGroup.add(ledMesh);

  const powerHitPad = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.16, 0.08, 0.05)),
    track(new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }))
  );
  powerHitPad.position.set(0.65, 0.3, 0.34);
  powerBtnGroup.add(powerHitPad);

  tagSubtree(powerBtnGroup, 'powerbutton', hitMeshes);
  powerHitPad.castShadow = false;
  powerHitPad.receiveShadow = false;

  // ── 3. Flat Open Eco-Brown Notebook + Uni-ball Eye UB-150 Blue Pen ─────
  const notebookGroup = new THREE.Group();
  notebookGroup.position.set(1.3, 0.01, 0.34);
  notebookGroup.rotation.y = -0.12;
  root.add(notebookGroup);

  const kraftMat = track(
    new THREE.MeshStandardMaterial({
      map: kraftTex,
      roughness: 0.88,
      metalness: 0.02,
    })
  );
  const pageStackMat = track(new THREE.MeshStandardMaterial({ color: 0xe6decb, roughness: 0.85 }));
  const leftPageMat = track(new THREE.MeshStandardMaterial({ map: leftPageTex, roughness: 0.86 }));
  const rightPageMat = track(new THREE.MeshStandardMaterial({ map: rightPageTex, roughness: 0.86 }));

  const coverMesh = new THREE.Mesh(track(new THREE.BoxGeometry(1.76, 0.024, 1.24)), kraftMat);
  coverMesh.position.set(0, 0.012, 0);
  notebookGroup.add(coverMesh);

  const stackLeft = new THREE.Mesh(track(new THREE.BoxGeometry(0.82, 0.032, 1.17)), pageStackMat);
  stackLeft.position.set(-0.42, 0.038, 0);
  notebookGroup.add(stackLeft);

  const stackRight = new THREE.Mesh(track(new THREE.BoxGeometry(0.82, 0.032, 1.17)), pageStackMat);
  stackRight.position.set(0.42, 0.038, 0);
  notebookGroup.add(stackRight);

  const spineMesh = new THREE.Mesh(
    track(new THREE.CylinderGeometry(0.014, 0.014, 1.17, 12)),
    track(new THREE.MeshStandardMaterial({ color: 0x5c4731, roughness: 0.8 }))
  );
  spineMesh.rotation.x = Math.PI / 2;
  spineMesh.position.set(0, 0.036, 0);
  notebookGroup.add(spineMesh);

  const pageLeftTop = new THREE.Mesh(track(new THREE.PlaneGeometry(0.82, 1.17)), leftPageMat);
  pageLeftTop.rotation.x = -Math.PI / 2;
  pageLeftTop.position.set(-0.42, 0.055, 0);
  notebookGroup.add(pageLeftTop);

  const pageRightTop = new THREE.Mesh(track(new THREE.PlaneGeometry(0.82, 1.17)), rightPageMat);
  pageRightTop.rotation.x = -Math.PI / 2;
  pageRightTop.position.set(0.42, 0.055, 0);
  notebookGroup.add(pageRightTop);

  const notebookAnchor = new THREE.Object3D();
  notebookAnchor.position.set(0, 0.055, 0);
  notebookGroup.add(notebookAnchor);

  // Uni-ball Eye UB-150 Blue Pen
  const penGroup = new THREE.Group();
  penGroup.position.set(0.56, 0.078, 0.24);
  penGroup.rotation.set(0, 0.52, Math.PI / 2);
  notebookGroup.add(penGroup);

  const penBodyMat = track(new THREE.MeshStandardMaterial({ color: 0x3a4354, roughness: 0.36, metalness: 0.14 }));
  const penBlueMat = track(new THREE.MeshStandardMaterial({ color: 0x1b4f9c, roughness: 0.32, metalness: 0.18 }));
  const metalClipMat = track(new THREE.MeshStandardMaterial({ color: 0xd5d8dd, roughness: 0.22, metalness: 0.88 }));

  const penBarrel = new THREE.Mesh(track(new THREE.CylinderGeometry(0.022, 0.021, 0.62, 18)), penBodyMat);
  penGroup.add(penBarrel);

  const inkWindow = new THREE.Mesh(track(new THREE.CylinderGeometry(0.0225, 0.0225, 0.07, 18)), penBlueMat);
  inkWindow.position.y = -0.11;
  penGroup.add(inkWindow);

  const penCrown = new THREE.Mesh(track(new THREE.CylinderGeometry(0.023, 0.023, 0.09, 18)), penBlueMat);
  penCrown.position.y = 0.28;
  penGroup.add(penCrown);

  const penCone = new THREE.Mesh(track(new THREE.ConeGeometry(0.021, 0.1, 18)), metalClipMat);
  penCone.rotation.x = Math.PI;
  penCone.position.y = -0.35;
  penGroup.add(penCone);

  const penClip = new THREE.Mesh(track(new THREE.BoxGeometry(0.01, 0.24, 0.012)), metalClipMat);
  penClip.position.set(0.024, 0.16, 0);
  penGroup.add(penClip);

  tagSubtree(notebookGroup, 'notebook', hitMeshes);

  // ── 4. Latest Minimalist Silver Diet Coke Tin on Cork Coaster ───────────
  const canGroup = new THREE.Group();
  canGroup.position.set(-1.74, 0, 0.32);
  root.add(canGroup);

  const corkCoaster = new THREE.Mesh(
    track(new THREE.CylinderGeometry(0.27, 0.28, 0.02, 36)),
    track(new THREE.MeshStandardMaterial({ color: 0xa27e54, roughness: 0.92 }))
  );
  corkCoaster.position.y = 0.01;
  canGroup.add(corkCoaster);

  const aluminumMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xdce0e6,
      roughness: 0.18,
      metalness: 0.9,
    })
  );
  const canLabelMat = track(
    new THREE.MeshPhysicalMaterial({
      map: cokeTex,
      metalness: 0.24,
      roughness: 0.26,
      clearcoat: 0.45,
      clearcoatRoughness: 0.18,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: cokeTex,
      emissiveIntensity: 0.18,
    })
  );

  const canBody = new THREE.Mesh(track(new THREE.CylinderGeometry(0.172, 0.172, 0.56, 48, 1, true)), canLabelMat);
  canBody.position.y = 0.31;
  canBody.rotation.y = Math.PI + 0.24;
  canGroup.add(canBody);

  const canNeck = new THREE.Mesh(track(new THREE.CylinderGeometry(0.142, 0.172, 0.052, 48)), aluminumMat);
  canNeck.position.y = 0.616;
  canGroup.add(canNeck);

  const canChime = new THREE.Mesh(track(new THREE.TorusGeometry(0.141, 0.007, 12, 48)), aluminumMat);
  canChime.rotation.x = Math.PI / 2;
  canChime.position.y = 0.646;
  canGroup.add(canChime);

  const canTop = new THREE.Mesh(track(new THREE.CylinderGeometry(0.14, 0.14, 0.012, 48)), aluminumMat);
  canTop.position.y = 0.641;
  canGroup.add(canTop);

  const canBottom = new THREE.Mesh(track(new THREE.CylinderGeometry(0.172, 0.148, 0.028, 48)), aluminumMat);
  canBottom.position.y = 0.024;
  canGroup.add(canBottom);

  // Stay-on pull tab + center rivet on lid
  const pullRing = new THREE.Mesh(track(new THREE.TorusGeometry(0.024, 0.0045, 8, 24)), aluminumMat);
  pullRing.rotation.x = Math.PI / 2;
  pullRing.position.set(0, 0.651, -0.02);
  canGroup.add(pullRing);

  const tabBody = new THREE.Mesh(track(new THREE.BoxGeometry(0.032, 0.006, 0.055)), aluminumMat);
  tabBody.position.set(0, 0.65, 0.012);
  canGroup.add(tabBody);

  const tabRivet = new THREE.Mesh(track(new THREE.CylinderGeometry(0.008, 0.008, 0.008, 12)), aluminumMat);
  tabRivet.position.set(0, 0.652, 0.004);
  canGroup.add(tabRivet);

  tagSubtree(canGroup, 'dietcoke', hitMeshes);

  // ── 5. Classic Black Wired Earphones ───────────────────────────────────
  const earphonesGroup = new THREE.Group();
  root.add(earphonesGroup);

  const wireMat = track(new THREE.MeshStandardMaterial({ color: 0x161719, roughness: 0.52, metalness: 0.08 }));

  const jackPlug = new THREE.Mesh(track(new THREE.CylinderGeometry(0.015, 0.015, 0.07, 12)), wireMat);
  jackPlug.rotation.z = Math.PI / 2;
  jackPlug.position.set(-1.39, 0.34, -0.22);
  earphonesGroup.add(jackPlug);

  const mainCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.42, 0.34, -0.22),
    new THREE.Vector3(-1.48, 0.12, -0.06),
    new THREE.Vector3(-1.45, 0.018, 0.28),
    new THREE.Vector3(-1.36, 0.024, 0.64),
    new THREE.Vector3(-1.28, 0.024, 0.92),
  ]);
  earphonesGroup.add(new THREE.Mesh(track(new THREE.TubeGeometry(mainCurve, 44, 0.009, 8, false)), wireMat));

  const splitter = new THREE.Mesh(track(new THREE.CylinderGeometry(0.018, 0.018, 0.06, 12)), wireMat);
  splitter.rotation.x = Math.PI / 2;
  splitter.position.set(-1.28, 0.024, 0.93);
  earphonesGroup.add(splitter);

  const leftBudCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.28, 0.024, 0.96),
    new THREE.Vector3(-1.35, 0.024, 1.08),
    new THREE.Vector3(-1.4, 0.025, 1.15),
  ]);
  const rightBudCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.28, 0.024, 0.96),
    new THREE.Vector3(-1.19, 0.024, 1.08),
    new THREE.Vector3(-1.13, 0.025, 1.15),
  ]);
  earphonesGroup.add(
    new THREE.Mesh(track(new THREE.TubeGeometry(leftBudCurve, 20, 0.007, 8, false)), wireMat),
    new THREE.Mesh(track(new THREE.TubeGeometry(rightBudCurve, 20, 0.007, 8, false)), wireMat)
  );

  const makeEarbud = (x: number, z: number, rotY: number) => {
    const bud = new THREE.Group();
    bud.position.set(x, 0.032, z);
    bud.rotation.y = rotY;
    const head = new THREE.Mesh(track(new THREE.SphereGeometry(0.034, 16, 16)), wireMat);
    head.scale.set(1.15, 0.85, 0.95);
    const stem = new THREE.Mesh(track(new THREE.CylinderGeometry(0.012, 0.01, 0.065, 12)), wireMat);
    stem.rotation.x = Math.PI / 2.4;
    stem.position.set(0, -0.008, -0.04);
    const nozzle = new THREE.Mesh(track(new THREE.CylinderGeometry(0.02, 0.024, 0.02, 14)), metalClipMat);
    nozzle.rotation.z = Math.PI / 2;
    nozzle.position.set(0.03, 0, 0);
    bud.add(head, stem, nozzle);
    return bud;
  };

  earphonesGroup.add(makeEarbud(-1.42, 1.18, 0.45), makeEarbud(-1.12, 1.17, -0.6));
  tagSubtree(earphonesGroup, 'earphones', hitMeshes);

  return {
    root,
    screenAnchor,
    notebookAnchor,
    canGroup,
    ledMaterial,
    dust: {
      points: dustPoints,
      phases,
      speeds,
    },
    hitMeshes,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
