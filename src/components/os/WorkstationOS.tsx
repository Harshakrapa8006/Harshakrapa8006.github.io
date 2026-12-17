import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { PORTFOLIO } from '../../data/portfolioData';
import type { OsAppId, ShowcaseChapter } from '../HudOverlay';
import { ProfileSummaryBlocks } from '../shared/PortfolioSections';
import { ShowcaseApp } from './ShowcaseApp';
import { TerminalApp } from './TerminalApp';

export type MonitorPowerState = 'on' | 'off' | 'rebooting';

const POST_LINES = [
  'HK-01 WORKSTATION BIOS v2.6 — 32768 KB OK',
  'Display ........... Aperture Grille 1168x768 @ 60Hz',
  'Privacy Boundary .. MCP stdio (--network=none) SEALED',
  'Mounting .......... D:\\harsha\\desk\\Showcase.exe',
  'Booting HK/OS 2.6 ...',
];

interface WorkstationOSProps {
  activeApp: OsAppId;
  showcaseChapter: ShowcaseChapter;
  selectedProjectId: string;
  powerState: MonitorPowerState;
  onSelectApp: (app: OsAppId) => void;
  onSelectChapter: (chapter: ShowcaseChapter) => void;
  onSelectProject: (id: string) => void;
  onOpenNotebook: () => void;
  onOpenEditorial: () => void;
  onBackToDesk: () => void;
  onBoot: () => void;
  onReboot: () => void;
  onShutdown: () => void;
  onScreenEnter: () => void;
  onNotify: (msg: string) => void;
  onPlayClick: () => void;
}

const APP_TITLES: Record<OsAppId, string> = {
  showcase: 'Showcase.exe — Krapa Harsha Vardhan',
  terminal: 'pwsh.exe — HK/OS PowerShell',
  resume: 'Resume.pdf — Curriculum Vitae',
};

function getIstTime() {
  return new Intl.DateTimeFormat('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Kolkata',
  }).format(new Date());
}

export function WorkstationOS({
  activeApp,
  showcaseChapter,
  selectedProjectId,
  powerState,
  onSelectApp,
  onSelectChapter,
  onSelectProject,
  onOpenNotebook,
  onOpenEditorial,
  onBackToDesk,
  onBoot,
  onReboot,
  onShutdown,
  onScreenEnter,
  onNotify,
  onPlayClick,
}: WorkstationOSProps) {
  const [clock, setClock] = useState(getIstTime);
  const [maximized, setMaximized] = useState(false);
  const [powerMenuOpen, setPowerMenuOpen] = useState(false);
  const [bootStep, setBootStep] = useState(0);
  const powerWrapRef = useRef<HTMLDivElement | null>(null);
  const windowRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef({ x: 0, y: 0 });
  const dragStartRef = useRef<{ px: number; py: number; ox: number; oy: number } | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => setClock(getIstTime()), 20000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (powerState !== 'on') {
      setPowerMenuOpen(false);
    }
    if (powerState !== 'rebooting') {
      setBootStep(0);
      return;
    }
    setBootStep(1);
    const id = window.setInterval(() => {
      setBootStep((prev) => Math.min(POST_LINES.length, prev + 1));
    }, 260);
    return () => window.clearInterval(id);
  }, [powerState]);

  useEffect(() => {
    if (!powerMenuOpen) return;
    const onDocDown = (e: PointerEvent) => {
      if (!powerWrapRef.current?.contains(e.target as Node)) {
        setPowerMenuOpen(false);
      }
    };
    window.addEventListener('pointerdown', onDocDown);
    return () => window.removeEventListener('pointerdown', onDocDown);
  }, [powerMenuOpen]);

  useEffect(() => {
    if (maximized && windowRef.current) {
      offsetRef.current = { x: 0, y: 0 };
      windowRef.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
  }, [maximized]);

  const handleTitlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (maximized || (e.target as HTMLElement).closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = {
      px: e.clientX,
      py: e.clientY,
      ox: offsetRef.current.x,
      oy: offsetRef.current.y,
    };
  };

  const handleTitlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current || !windowRef.current) return;
    const dx = Math.max(-140, Math.min(140, dragStartRef.current.ox + (e.clientX - dragStartRef.current.px)));
    const dy = Math.max(-60, Math.min(90, dragStartRef.current.oy + (e.clientY - dragStartRef.current.py)));
    offsetRef.current = { x: dx, y: dy };
    windowRef.current.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  };

  const handleTitlePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStartRef.current) {
      dragStartRef.current = null;
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if capture already ended
      }
    }
  };

  const launchApp = (app: OsAppId) => {
    onPlayClick();
    onSelectApp(app);
  };

  return (
    <div
      className={`os-desktop monitor-live-screen is-power-${powerState}`}
      aria-label="HK/OS Live Monitor Screen"
      onPointerEnter={onScreenEnter}
    >
      {powerState === 'off' && (
        <div className="os-power-screen is-off" role="region" aria-label="Workstation powered off">
          <div className="crt-collapse-line" aria-hidden="true" />
          <div className="os-standby-card">
            <span className="os-standby-tag">HK-01 · STANDBY</span>
            <button
              type="button"
              className="os-boot-btn"
              onClick={() => {
                onBoot();
              }}
            >
              ⏻ Power On HK/OS
            </button>
          </div>
        </div>
      )}

      {powerState === 'rebooting' && (
        <div className="os-power-screen is-rebooting" role="status" aria-live="polite">
          <div className="os-post-box">
            <p className="os-post-header">HK-01 WORKSTATION · COLD BOOT SEQUENCE</p>
            <div className="os-post-lines">
              {POST_LINES.slice(0, bootStep).map((line) => (
                <div key={line} className="os-post-line">
                  {line}
                </div>
              ))}
              <span className="os-post-cursor" aria-hidden="true">
                █
              </span>
            </div>
          </div>
        </div>
      )}

      {powerState === 'on' && (
        <>
          <div className="os-menubar">
            <div className="os-menubar-left">
              <span className="os-brand">HK/OS 2.6</span>
              <span className="os-active-label">{APP_TITLES[activeApp]}</span>
            </div>
            <div className="os-menubar-right">
              <span className="os-clock">IST {clock}</span>
              <div className="os-power-wrap" ref={powerWrapRef}>
                <button
                  type="button"
                  className={`os-menubar-btn os-power-btn ${powerMenuOpen ? 'is-open' : ''}`}
                  aria-haspopup="menu"
                  aria-expanded={powerMenuOpen}
                  onClick={() => {
                    onPlayClick();
                    setPowerMenuOpen((o) => !o);
                  }}
                >
                  ⏻ Power
                </button>
                {powerMenuOpen && (
                  <div className="os-power-menu" role="menu">
                    <button
                      type="button"
                      role="menuitem"
                      className="os-power-item"
                      onClick={() => {
                        setPowerMenuOpen(false);
                        onReboot();
                      }}
                    >
                      ↻ Reboot HK/OS
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      className="os-power-item is-danger"
                      onClick={() => {
                        setPowerMenuOpen(false);
                        onShutdown();
                      }}
                    >
                      ⏻ Shut Down
                    </button>
                  </div>
                )}
              </div>
              <button
                type="button"
                className="os-menubar-btn os-menubar-exit"
                onClick={() => {
                  onPlayClick();
                  onBackToDesk();
                }}
              >
                &lt;- Desk
              </button>
            </div>
          </div>

          <div className="os-workspace">
            <aside className="os-icon-rail" aria-label="Desktop shortcuts">
              <button
                type="button"
                className={`os-icon-tile ${activeApp === 'showcase' ? 'is-selected' : ''}`}
                onClick={() => launchApp('showcase')}
              >
                <span className="os-icon-glyph" aria-hidden="true">HK</span>
                <span className="os-icon-name">Showcase</span>
              </button>

              <button
                type="button"
                className="os-icon-tile"
                onClick={() => {
                  onPlayClick();
                  onOpenNotebook();
                }}
              >
                <span className="os-icon-glyph os-icon-glyph-kraft" aria-hidden="true">NB</span>
                <span className="os-icon-name">Notebook ↗</span>
              </button>

              <button
                type="button"
                className={`os-icon-tile ${activeApp === 'terminal' ? 'is-selected' : ''}`}
                onClick={() => launchApp('terminal')}
              >
                <span className="os-icon-glyph" aria-hidden="true">PS</span>
                <span className="os-icon-name">pwsh.exe</span>
              </button>

              <button
                type="button"
                className={`os-icon-tile ${activeApp === 'resume' ? 'is-selected' : ''}`}
                onClick={() => launchApp('resume')}
              >
                <span className="os-icon-glyph" aria-hidden="true">CV</span>
                <span className="os-icon-name">Resume</span>
              </button>
            </aside>

            <div
              ref={windowRef}
              className={`os-window ${maximized ? 'is-maximized' : ''}`}
              role="region"
              aria-label={APP_TITLES[activeApp]}
            >
              <div
                className="os-window-titlebar"
                onPointerDown={handleTitlePointerDown}
                onPointerMove={handleTitlePointerMove}
                onPointerUp={handleTitlePointerUp}
              >
                <div className="os-window-dots">
                  <button
                    type="button"
                    className="win-btn win-btn-close"
                    aria-label="Step back to 3D desk"
                    onClick={() => {
                      onPlayClick();
                      onBackToDesk();
                    }}
                  />
                  <button
                    type="button"
                    className="win-btn win-btn-max"
                    aria-label={maximized ? 'Restore window size' : 'Maximize window'}
                    onClick={() => {
                      onPlayClick();
                      setMaximized((m) => !m);
                    }}
                  />
                </div>
                <span className="os-window-title">{APP_TITLES[activeApp]}</span>
                <span className="os-window-drag-hint">drag titlebar</span>
              </div>

              <div className="os-window-body">
                <div key={activeApp} className="os-app-stage">
                  {activeApp === 'showcase' && (
                    <ShowcaseApp
                      chapter={showcaseChapter}
                      selectedProjectId={selectedProjectId}
                      onSelectChapter={onSelectChapter}
                      onSelectProject={onSelectProject}
                      onOpenNotebook={onOpenNotebook}
                      onNotify={onNotify}
                      onPlayClick={onPlayClick}
                    />
                  )}

                  {activeApp === 'terminal' && (
                    <TerminalApp
                      onOpenShowcase={(chapter, proj) => {
                        onSelectApp('showcase');
                        onSelectChapter(chapter);
                        if (proj) onSelectProject(proj);
                      }}
                      onOpenNotebook={onOpenNotebook}
                      onOpenEditorial={onOpenEditorial}
                      onReboot={onReboot}
                      onShutdown={onShutdown}
                    />
                  )}

                  {activeApp === 'resume' && (
                    <div className="os-scroll-pane">
                      <header className="pane-header dossier-head">
                        <div>
                          <p className="pane-kicker">Curriculum Vitae</p>
                          <h2>{PORTFOLIO.owner.name}</h2>
                          <p className="pane-lead">{PORTFOLIO.owner.roleLine} · {PORTFOLIO.owner.location}</p>
                        </div>
                        <a
                          className="btn-primary"
                          href={PORTFOLIO.owner.cvPath}
                          target="_blank"
                          rel="noopener noreferrer"
                          download="Krapa_Harsha_Vardhan_CV.pdf"
                        >
                          Download PDF ↓
                        </a>
                      </header>
                      <ProfileSummaryBlocks />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
