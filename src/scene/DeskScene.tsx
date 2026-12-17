import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { CSS3DObject, CSS3DRenderer } from 'three/examples/jsm/renderers/CSS3DRenderer.js';
import type { MonitorPowerState } from '../components/os/WorkstationOS';
import { buildDeskObjects, type InteractiveTarget } from './buildObjects';

export type SceneCameraMode = 'desk' | 'workstation';

interface DeskSceneProps {
  mode: SceneCameraMode;
  powerState: MonitorPowerState;
  onSelectTarget: (target: InteractiveTarget) => void;
  onOpenEditorial: () => void;
  onWebGLUnsupported: () => void;
  children?: ReactNode;
}

const TARGET_LABEL: Record<InteractiveTarget, string> = {
  workstation: 'HK-01 · hover the screen to sit down',
  powerbutton: 'Power switch',
  dietcoke: 'Diet Coke · click to crack it open',
  earphones: 'Earphones · sound on / off',
  camera: 'Pocket camera · take a shot',
  basketball: 'Basketball · used to play properly, now just for fun',
};

export function DeskScene({
  mode,
  powerState,
  onSelectTarget,
  onOpenEditorial,
  onWebGLUnsupported,
  children,
}: DeskSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const cssHostRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef<SceneCameraMode>(mode);
  const powerStateRef = useRef<MonitorPowerState>(powerState);
  const canNudgeRef = useRef(0);
  const ballBounceRef = useRef(0);
  const onSelectRef = useRef(onSelectTarget);
  const onWebGLUnsupportedRef = useRef(onWebGLUnsupported);
  const [hovered, setHovered] = useState<InteractiveTarget | null>(null);
  const [screenPortalEl, setScreenPortalEl] = useState<HTMLDivElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    powerStateRef.current = powerState;
  }, [powerState]);

  useEffect(() => {
    onSelectRef.current = onSelectTarget;
  }, [onSelectTarget]);

  useEffect(() => {
    onWebGLUnsupportedRef.current = onWebGLUnsupported;
  }, [onWebGLUnsupported]);

  useEffect(() => {
    const container = mountRef.current;
    const cssHost = cssHostRef.current;
    if (!container || !cssHost) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      onWebGLUnsupportedRef.current();
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.95;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const cssRenderer = new CSS3DRenderer();
    cssRenderer.setSize(container.clientWidth, container.clientHeight);
    cssHost.appendChild(cssRenderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xb4b3af);
    scene.fog = new THREE.Fog(0xb4b3af, 6.5, 16.0);

    // Soft studio reflections so metal, glass and plastic read as materials.
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envMap = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envMap;
    scene.environmentIntensity = 0.3;

    const camera = new THREE.PerspectiveCamera(
      41,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      40
    );

    // Warm studio hemisphere + sunlight streaming through the right window
    const hemi = new THREE.HemisphereLight(0xe6e6e3, 0x4a4540, 0.55);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffe4c2, 2.2);
    keyLight.position.set(4.5, 3.15, 0.45);
    keyLight.target.position.set(-0.3, 0.45, 0.05);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 14;
    keyLight.shadow.camera.left = -4.2;
    keyLight.shadow.camera.right = 4.2;
    keyLight.shadow.camera.top = 3.2;
    keyLight.shadow.camera.bottom = -3.2;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);
    scene.add(keyLight.target);

    const fillLight = new THREE.DirectionalLight(0xc8d4e6, 0.55);
    fillLight.position.set(-2.8, 2.1, 2.8);
    scene.add(fillLight);

    const screenBounce = new THREE.PointLight(0xfff4e4, 0.28, 2.2);
    screenBounce.position.set(-0.45, 0.88, 0.15);
    scene.add(screenBounce);

    const canFill = new THREE.PointLight(0xffffff, 0.44, 2.5);
    canFill.position.set(-1.95, 0.85, 1.15);
    scene.add(canFill);

    const desk = buildDeskObjects();
    scene.add(desk.root);
    scene.updateMatrixWorld(true);

    const screenDom = document.createElement('div');
    screenDom.className = 'css3d-screen-surface';
    const cssScreenObj = new CSS3DObject(screenDom);
    cssScreenObj.scale.setScalar(1.46 / 1168);
    desk.screenAnchor.add(cssScreenObj);
    setScreenPortalEl(screenDom);

    const screenWorld = new THREE.Vector3();
    desk.screenAnchor.getWorldPosition(screenWorld);
    const screenQuat = new THREE.Quaternion();
    desk.screenAnchor.getWorldQuaternion(screenQuat);
    const screenForward = new THREE.Vector3(0, 0, 1).applyQuaternion(screenQuat).normalize();

    const deskCamPos = new THREE.Vector3(-0.08, 2.18, 4.18);
    const deskLookAt = new THREE.Vector3(0.06, 0.58, -0.02);

    const monitorCamPos = screenWorld.clone().addScaledVector(screenForward, 1.72);
    const monitorLookAt = screenWorld.clone();

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Arrival: start a step back and settle in, unless motion is reduced.
    const currentPos = reducedMotion ? deskCamPos.clone() : deskCamPos.clone().add(new THREE.Vector3(0.25, 0.4, 1.6));
    const currentTarget = deskLookAt.clone();
    const startTime = performance.now();
    camera.position.copy(currentPos);
    camera.lookAt(currentTarget);

    const pointer = new THREE.Vector2(0, 0);
    const pointerNDC = new THREE.Vector2(-99, -99);
    const downPoint = new THREE.Vector2(0, 0);
    const raycaster = new THREE.Raycaster();

    let currentHover: InteractiveTarget | null = null;

    const hitTest = (): InteractiveTarget | null => {
      raycaster.setFromCamera(pointerNDC, camera);
      const intersects = raycaster.intersectObjects(
        desk.hitMeshes.map((h) => h.mesh),
        false
      );
      if (intersects.length === 0) return null;
      const hitObj = intersects[0].object;
      const match = desk.hitMeshes.find((h) => h.mesh === hitObj);
      if (!match) return null;
      if (modeRef.current === 'workstation' && match.target !== 'powerbutton') {
        return null;
      }
      return match.target;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointer.set(nx, ny);
      pointerNDC.set(nx, ny);

      const found = hitTest();
      if (found !== currentHover) {
        currentHover = found;
        setHovered(found);
        renderer.domElement.style.cursor = found ? 'pointer' : 'default';
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      downPoint.set(e.clientX, e.clientY);
    };

    const onPointerUp = (e: PointerEvent) => {
      // Ignore drag releases
      if (Math.hypot(e.clientX - downPoint.x, e.clientY - downPoint.y) > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNDC.set(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      const found = hitTest();
      if (!found) return;
      if (modeRef.current === 'workstation' && found !== 'powerbutton') return;
      if (found === 'basketball') ballBounceRef.current = 1;
      if (found === 'dietcoke' || found === 'camera') {
        canNudgeRef.current = 1.0;
      }
      onSelectRef.current(found);
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    const resizeObserver = new ResizeObserver(() => {
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      cssRenderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    const dustAttr = desk.dust.points.geometry.getAttribute('position') as THREE.BufferAttribute;
    let rafId = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(Math.max((now - lastTime) / 1000, 0), 0.05);
      lastTime = now;

      let goalPos = deskCamPos;
      let goalLook = deskLookAt;

      if (modeRef.current === 'workstation') {
        goalPos = monitorCamPos;
        goalLook = monitorLookAt;
      } else if (!reducedMotion) {
        goalPos = deskCamPos.clone().add(new THREE.Vector3(pointer.x * 0.14, pointer.y * 0.06, 0));
      }

      const rate = now - startTime < 2400 ? 1.9 : 6.8;
      const factor = reducedMotion ? 1 : 1 - Math.exp(-rate * dt);
      currentPos.lerp(goalPos, factor);
      currentTarget.lerp(goalLook, factor);

      camera.position.copy(currentPos);
      camera.lookAt(currentTarget);

      // Gently drift floating dust motes inside the sunlit room
      if (!reducedMotion) {
        const arr = dustAttr.array as Float32Array;
        const { phases, speeds } = desk.dust;
        for (let i = 0; i < phases.length; i++) {
          const ix = i * 3;
          arr[ix] += Math.sin(now * 0.00045 + phases[i]) * 0.0004;
          arr[ix + 1] += speeds[i] * dt * 0.045;
          if (arr[ix + 1] > 2.3) {
            arr[ix + 1] = 0.3;
          }
        }
        dustAttr.needsUpdate = true;
      }

      const dustGoal = modeRef.current === 'desk' ? 0.32 : 0;
      desk.dust.material.opacity += (dustGoal - desk.dust.material.opacity) * Math.min(1, dt * 4);

      // A few decaying hops in place, then rest.
      const ballBaseY = 0.7475 + 0.11;
      if (ballBounceRef.current > 0.02) {
        ballBounceRef.current *= Math.exp(-1.6 * dt);
        desk.ball.position.y = ballBaseY + Math.abs(Math.sin(now * 0.011)) * 0.16 * ballBounceRef.current;
        desk.ball.rotation.z -= dt * 2.4 * ballBounceRef.current;
      } else {
        desk.ball.position.y = ballBaseY;
      }

      if (canNudgeRef.current > 0.001) {
        canNudgeRef.current *= Math.exp(-6.5 * dt);
        desk.canGroup.rotation.z = Math.sin(now * 0.022) * 0.055 * canNudgeRef.current;
      } else {
        desk.canGroup.rotation.z = 0;
      }

      // Sync physical power LED & CRT bounce intensity with OS power state
      if (powerStateRef.current === 'off') {
        desk.ledMaterial.color.setHex(0x3b2219);
        desk.ledMaterial.emissive.setHex(0x3b2219);
        desk.ledMaterial.emissiveIntensity = 0.12;
        screenBounce.intensity = 0.02;
      } else if (powerStateRef.current === 'rebooting') {
        desk.ledMaterial.color.setHex(0xd98a2b);
        desk.ledMaterial.emissive.setHex(0xd98a2b);
        desk.ledMaterial.emissiveIntensity = 1.6 + Math.sin(now * 0.02) * 0.4;
        screenBounce.intensity = 0.16;
      } else {
        desk.ledMaterial.color.setHex(0xc86d2d);
        desk.ledMaterial.emissive.setHex(0xc86d2d);
        desk.ledMaterial.emissiveIntensity = 1.5;
        screenBounce.intensity = 0.28;
      }

      renderer.render(scene, camera);
      cssRenderer.render(scene, camera);
      if (!firstFrame) {
        firstFrame = true;
        setReady(true);
      }
    };
    let firstFrame = false;
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      desk.screenAnchor.remove(cssScreenObj);
      setScreenPortalEl(null);
      desk.dispose();
      envMap.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      if (cssRenderer.domElement.parentNode === cssHost) {
        cssHost.removeChild(cssRenderer.domElement);
      }
    };
  }, []);

  const whisperText =
    hovered && TARGET_LABEL[hovered]
      ? TARGET_LABEL[hovered]
      : 'Hover the screen to sit down · most things on the desk click';

  return (
    <section
      className={`desk-stage ${ready ? 'is-ready' : ''}`}
      aria-label="Interactive 3D Desk Environment"
    >
      <div className="desk-canvas-host" ref={mountRef} />
      <div className="desk-css3d-host" ref={cssHostRef} />
      {screenPortalEl && children ? createPortal(children, screenPortalEl) : null}

      {mode === 'desk' && (
        <>
          <p className="desk-whisper" role="status" aria-live="polite">
            {whisperText}
          </p>

          {/* Keyboard & screen-reader accessible triggers matching 3D objects */}
          <nav className="sr-desk-actions" aria-label="Desk objects">
            <button type="button" className="sr-only-focusable" onClick={() => onSelectTarget('workstation')}>
              Sit at HK-01 Workstation
            </button>
            <button type="button" className="sr-only-focusable" onClick={() => onSelectTarget('powerbutton')}>
              Toggle Monitor Power
            </button>
            <button type="button" className="sr-only-focusable" onClick={() => onSelectTarget('earphones')}>
              Toggle Desk Audio
            </button>
            <button type="button" className="sr-only-focusable" onClick={onOpenEditorial}>
              Open Reader View
            </button>
          </nav>
        </>
      )}
    </section>
  );
}
