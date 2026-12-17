import { useCallback, useEffect, useRef, useState } from 'react';
import { DeskToast } from './components/DeskToast';
import { HudOverlay, type OsAppId, type ShowcaseChapter, type ViewMode } from './components/HudOverlay';
import { EditorialView } from './components/editorial/EditorialView';
import { NotebookView } from './components/notebook/NotebookView';
import { WorkstationOS, type MonitorPowerState } from './components/os/WorkstationOS';
import { PORTFOLIO } from './data/portfolioData';
import { DeskScene, type SceneCameraMode } from './scene/DeskScene';
import type { InteractiveTarget } from './scene/buildObjects';
import { deskAudio } from './utils/sound';

function isPointNearMonitor(x: number, y: number, padPx = 0): boolean {
  const el = document.querySelector('.monitor-live-screen');
  if (!el) return false;
  const rect = el.getBoundingClientRect();
  if (rect.width < 20 || rect.height < 20) return false;
  return (
    x >= rect.left - padPx &&
    x <= rect.right + padPx &&
    y >= rect.top - padPx &&
    y <= rect.bottom + padPx
  );
}

function parseHashRoute(): {
  mode?: ViewMode;
  app?: OsAppId;
  chapter?: ShowcaseChapter;
  projectId?: string;
  section?: string;
} {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (!hash) return {};
  if (hash === 'editorial' || hash === 'reader') return { mode: 'editorial' };
  if (hash === 'notebook' || hash === 'sec-notebook') return { mode: 'notebook', section: '#sec-notebook' };
  if (hash === 'about' || hash === 'sec-about') {
    return { mode: 'workstation', app: 'showcase', chapter: 'about', section: '#sec-about' };
  }
  if (hash === 'experience' || hash === 'sec-experience') {
    return { mode: 'workstation', app: 'showcase', chapter: 'experience', section: '#sec-experience' };
  }
  if (hash === 'contact' || hash === 'sec-contact') {
    return { mode: 'workstation', app: 'showcase', chapter: 'contact', section: '#sec-contact' };
  }
  if (hash === 'resume' || hash === 'profile' || hash === 'dossier') {
    return { mode: 'workstation', app: 'resume', section: '#sec-about' };
  }
  if (hash === 'terminal' || hash === 'pwsh') {
    return { mode: 'workstation', app: 'terminal' };
  }
  if (hash.startsWith('work')) {
    const [, slug] = hash.split('/');
    const matched = PORTFOLIO.projects.find((p) => p.id === slug)?.id;
    return { mode: 'workstation', app: 'showcase', chapter: 'work', projectId: matched, section: '#sec-work' };
  }
  return {};
}

export function App() {
  const [isWideDesktop, setIsWideDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 900 : true
  );
  const [webglBroken, setWebglBroken] = useState(false);

  const initialRoute = typeof window !== 'undefined' ? parseHashRoute() : {};
  const canUse3D = isWideDesktop && !webglBroken;

  const [mode, setMode] = useState<ViewMode>(() => {
    if (!canUse3D) return 'editorial';
    return initialRoute.mode ?? 'desk';
  });
  const [activeApp, setActiveApp] = useState<OsAppId>(initialRoute.app ?? 'showcase');
  const [showcaseChapter, setShowcaseChapter] = useState<ShowcaseChapter>(initialRoute.chapter ?? 'about');
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    initialRoute.projectId ?? PORTFOLIO.projects[0].id
  );
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [freeCam, setFreeCam] = useState(false);
  const [powerState, setPowerState] = useState<MonitorPowerState>('on');
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const rebootTimerRef = useRef<number | null>(null);
  const hoverInTimerRef = useRef<number | null>(null);
  const hoverOutTimerRef = useRef<number | null>(null);
  const isPointerOnScreenRef = useRef(false);
  const suppressHoverUntilLeaveRef = useRef(false);
  const lastPointerRef = useRef<{ x: number; y: number } | null>(null);
  const pointerFocusedMonitorRef = useRef(false);

  const modeRef = useRef<ViewMode>(mode);
  const freeCamRef = useRef<boolean>(freeCam);
  const powerStateRef = useRef<MonitorPowerState>(powerState);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    freeCamRef.current = freeCam;
  }, [freeCam]);

  useEffect(() => {
    powerStateRef.current = powerState;
  }, [powerState]);

  const handleWebGLUnsupported = useCallback(() => setWebglBroken(true), []);
  const handlePlayClick = useCallback(() => deskAudio.play('click'), []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2800);
  }, []);

  useEffect(() => {
    const onResize = () => setIsWideDesktop(window.innerWidth >= 900);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const route = parseHashRoute();
      if (route.app) setActiveApp(route.app);
      if (route.chapter) setShowcaseChapter(route.chapter);
      if (route.projectId) setSelectedProjectId(route.projectId);
      if (route.mode && canUse3D) {
        if (route.mode !== 'desk') setFreeCam(false);
        setMode(route.mode);
      }
      if (route.section) {
        window.setTimeout(() => {
          document.querySelector(route.section!)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [canUse3D]);

  useEffect(() => {
    if (initialRoute.section && (mode === 'editorial' || !canUse3D)) {
      window.setTimeout(() => {
        document.querySelector(initialRoute.section!)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (rebootTimerRef.current) window.clearTimeout(rebootTimerRef.current);
      if (hoverInTimerRef.current) window.clearTimeout(hoverInTimerRef.current);
      if (hoverOutTimerRef.current) window.clearTimeout(hoverOutTimerRef.current);
    };
  }, []);

  const effectiveMode: ViewMode = canUse3D ? mode : 'editorial';

  const changeMode = useCallback(
    (next: ViewMode) => {
      if (hoverInTimerRef.current) {
        window.clearTimeout(hoverInTimerRef.current);
        hoverInTimerRef.current = null;
      }
      if (hoverOutTimerRef.current) {
        window.clearTimeout(hoverOutTimerRef.current);
        hoverOutTimerRef.current = null;
      }

      if (!canUse3D) {
        setMode('editorial');
        return;
      }
      if (next !== 'desk') {
        setFreeCam(false);
      } else {
        pointerFocusedMonitorRef.current = false;
        const pt = lastPointerRef.current;
        if ((pt && isPointNearMonitor(pt.x, pt.y, 32)) || isPointerOnScreenRef.current) {
          suppressHoverUntilLeaveRef.current = true;
        }
      }
      deskAudio.play(next === 'notebook' ? 'paper' : 'click');
      setMode(next);
    },
    [canUse3D]
  );

  const handleShutdown = useCallback(() => {
    if (rebootTimerRef.current) window.clearTimeout(rebootTimerRef.current);
    deskAudio.play('powerdown');
    setPowerState('off');
  }, []);

  const handleBoot = useCallback(() => {
    if (rebootTimerRef.current) window.clearTimeout(rebootTimerRef.current);
    deskAudio.play('boot');
    setPowerState('rebooting');
    rebootTimerRef.current = window.setTimeout(() => {
      setPowerState('on');
    }, 1450);
  }, []);

  const handleReboot = useCallback(() => {
    if (rebootTimerRef.current) window.clearTimeout(rebootTimerRef.current);
    deskAudio.play('powerdown');
    setPowerState('rebooting');
    setActiveApp('showcase');
    setShowcaseChapter('about');
    rebootTimerRef.current = window.setTimeout(() => {
      deskAudio.play('boot');
      setPowerState('on');
    }, 1450);
  }, []);

  const handleTogglePowerButton = useCallback(() => {
    if (powerState === 'off') {
      handleBoot();
    } else if (powerState === 'on') {
      handleShutdown();
    }
  }, [handleBoot, handleShutdown, powerState]);

  const handleScreenEnter = useCallback(() => {
    isPointerOnScreenRef.current = true;
    if (hoverOutTimerRef.current) {
      window.clearTimeout(hoverOutTimerRef.current);
      hoverOutTimerRef.current = null;
    }
    if (!canUse3D || freeCamRef.current || suppressHoverUntilLeaveRef.current) return;
    if (modeRef.current === 'desk' && !hoverInTimerRef.current) {
      hoverInTimerRef.current = window.setTimeout(() => {
        hoverInTimerRef.current = null;
        if (freeCamRef.current || suppressHoverUntilLeaveRef.current || modeRef.current !== 'desk') return;
        pointerFocusedMonitorRef.current = true;
        setFreeCam(false);
        setMode('workstation');
      }, 80);
    }
  }, [canUse3D]);

  useEffect(() => {
    if (!canUse3D || effectiveMode === 'editorial') return;

    const onPointerMove = (e: PointerEvent) => {
      lastPointerRef.current = { x: e.clientX, y: e.clientY };

      if (suppressHoverUntilLeaveRef.current) {
        if (!isPointNearMonitor(e.clientX, e.clientY, 36)) {
          suppressHoverUntilLeaveRef.current = false;
          isPointerOnScreenRef.current = false;
        }
        return;
      }

      if (freeCamRef.current || modeRef.current === 'notebook') return;

      if (modeRef.current === 'desk') {
        if (isPointNearMonitor(e.clientX, e.clientY, 0)) {
          isPointerOnScreenRef.current = true;
          if (!hoverInTimerRef.current) {
            hoverInTimerRef.current = window.setTimeout(() => {
              hoverInTimerRef.current = null;
              const pt = lastPointerRef.current;
              if (
                !pt ||
                !isPointNearMonitor(pt.x, pt.y, 12) ||
                freeCamRef.current ||
                suppressHoverUntilLeaveRef.current ||
                modeRef.current !== 'desk'
              ) {
                return;
              }
              pointerFocusedMonitorRef.current = true;
              setFreeCam(false);
              setMode('workstation');
            }, 80);
          }
        } else {
          isPointerOnScreenRef.current = false;
          if (hoverInTimerRef.current) {
            window.clearTimeout(hoverInTimerRef.current);
            hoverInTimerRef.current = null;
          }
        }
        return;
      }

      if (modeRef.current === 'workstation' && pointerFocusedMonitorRef.current) {
        const insideBezelZone = isPointNearMonitor(e.clientX, e.clientY, 72);
        if (insideBezelZone) {
          isPointerOnScreenRef.current = true;
          if (hoverOutTimerRef.current) {
            window.clearTimeout(hoverOutTimerRef.current);
            hoverOutTimerRef.current = null;
          }
        } else if (!hoverOutTimerRef.current) {
          hoverOutTimerRef.current = window.setTimeout(() => {
            hoverOutTimerRef.current = null;
            const pt = lastPointerRef.current;
            if (!pt || isPointNearMonitor(pt.x, pt.y, 72)) return;
            if (powerStateRef.current === 'rebooting' || freeCamRef.current) return;
            const active = document.activeElement as HTMLElement | null;
            const editingInsideMonitor =
              active &&
              (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA') &&
              Boolean(active.closest('.monitor-live-screen'));
            if (editingInsideMonitor) return;
            isPointerOnScreenRef.current = false;
            pointerFocusedMonitorRef.current = false;
            setMode((m) => (m === 'workstation' ? 'desk' : m));
          }, 320);
        }
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [canUse3D, effectiveMode]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      deskAudio.setEnabled(next);
      showToast(next ? 'Desk acoustics enabled — key & paper clicks' : 'Desk acoustics muted');
      return next;
    });
  }, [showToast]);

  const toggleFreeCam = useCallback(() => {
    setFreeCam((prev) => {
      const next = !prev;
      deskAudio.play('click');
      showToast(next ? 'Free Cam enabled — drag to orbit, scroll to zoom' : 'Camera anchored to desk');
      return next;
    });
  }, [showToast]);

  const handleSelectObject = useCallback(
    (target: InteractiveTarget) => {
      if (target === 'workstation') {
        deskAudio.play('key');
        suppressHoverUntilLeaveRef.current = false;
        setFreeCam(false);
        setMode('workstation');
      } else if (target === 'powerbutton') {
        handleTogglePowerButton();
      } else if (target === 'notebook') {
        deskAudio.play('paper');
        setFreeCam(false);
        setMode('notebook');
      } else if (target === 'dietcoke') {
        deskAudio.play('can');
      } else if (target === 'earphones') {
        toggleSound();
      }
    },
    [handleTogglePowerButton, toggleSound]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'Escape' && canUse3D && effectiveMode !== 'desk') {
        changeMode('desk');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [canUse3D, changeMode, effectiveMode]);

  const cameraMode: SceneCameraMode =
    effectiveMode === 'workstation' || effectiveMode === 'notebook' ? effectiveMode : 'desk';

  return (
    <div className={`app-root mode-${effectiveMode}`}>
      {effectiveMode !== 'editorial' && (
        <HudOverlay
          mode={effectiveMode}
          soundEnabled={soundEnabled}
          freeCam={freeCam}
          onToggleSound={toggleSound}
          onToggleFreeCam={toggleFreeCam}
          onBackToDesk={() => changeMode('desk')}
          onOpenEditorial={() => changeMode('editorial')}
        />
      )}

      {canUse3D && effectiveMode !== 'editorial' && (
        <DeskScene
          mode={cameraMode}
          freeCam={freeCam}
          powerState={powerState}
          onSelectTarget={handleSelectObject}
          onOpenEditorial={() => changeMode('editorial')}
          onWebGLUnsupported={handleWebGLUnsupported}
        >
          <WorkstationOS
            activeApp={activeApp}
            showcaseChapter={showcaseChapter}
            selectedProjectId={selectedProjectId}
            powerState={powerState}
            onSelectApp={setActiveApp}
            onSelectChapter={setShowcaseChapter}
            onSelectProject={setSelectedProjectId}
            onOpenNotebook={() => changeMode('notebook')}
            onOpenEditorial={() => changeMode('editorial')}
            onBackToDesk={() => changeMode('desk')}
            onBoot={handleBoot}
            onReboot={handleReboot}
            onShutdown={handleShutdown}
            onScreenEnter={handleScreenEnter}
            onNotify={showToast}
            onPlayClick={handlePlayClick}
          />
        </DeskScene>
      )}

      {effectiveMode === 'notebook' && (
        <NotebookView
          onBackToDesk={() => changeMode('desk')}
          onOpenEditorial={() => changeMode('editorial')}
          onPageTurn={() => deskAudio.play('paper')}
        />
      )}

      {effectiveMode === 'editorial' && (
        <EditorialView
          isDesktop3D={canUse3D}
          onReturnToDesk={() => changeMode('desk')}
          onNotify={showToast}
          onPlayClick={() => deskAudio.play('click')}
        />
      )}

      <DeskToast message={toast} />
    </div>
  );
}

export default App;
