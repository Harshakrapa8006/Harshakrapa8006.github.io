import { useEffect, useState } from 'react';
import { PORTFOLIO } from '../data/portfolioData';

export type ViewMode = 'desk' | 'workstation' | 'notebook' | 'editorial';
export type OsAppId = 'showcase' | 'terminal' | 'resume';
export type ShowcaseChapter = 'about' | 'experience' | 'work' | 'contact';

interface HudOverlayProps {
  mode: Exclude<ViewMode, 'editorial'>;
  soundEnabled: boolean;
  freeCam: boolean;
  onToggleSound: () => void;
  onToggleFreeCam: () => void;
  onBackToDesk: () => void;
  onOpenEditorial: () => void;
}

function getIstClockSeconds() {
  return new Intl.DateTimeFormat('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZone: 'Asia/Kolkata',
  }).format(new Date());
}

export function HudOverlay({
  mode,
  soundEnabled,
  freeCam,
  onToggleSound,
  onToggleFreeCam,
  onBackToDesk,
  onOpenEditorial,
}: HudOverlayProps) {
  const [clock, setClock] = useState(getIstClockSeconds);

  useEffect(() => {
    const id = window.setInterval(() => setClock(getIstClockSeconds()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const hidden = mode === 'notebook';
  const tab = hidden ? -1 : undefined;

  return (
    <aside
      className={`hud-overlay is-${mode}`}
      aria-label="Workspace HUD"
      aria-hidden={hidden || undefined}
    >
      <div className="hud-accent-bar" aria-hidden="true" />

      <div className="hud-body">
        <div className="hud-identity">
          <p className="hud-name">{PORTFOLIO.owner.name}</p>
          <p className="hud-role">Software &amp; Applied AI Engineer</p>
          <p className="hud-clock">
            <span className="hud-status-dot" aria-hidden="true" />
            <span>IST {clock} · Hyderabad</span>
          </p>
        </div>

        <div className="hud-controls">
          {mode !== 'desk' && (
            <button type="button" className="hud-btn hud-btn-primary" tabIndex={tab} onClick={onBackToDesk}>
              &lt;- Step Back (Esc)
            </button>
          )}
          <button
            type="button"
            className={`hud-btn ${soundEnabled ? 'is-active' : ''}`}
            aria-pressed={soundEnabled}
            tabIndex={tab}
            onClick={onToggleSound}
          >
            Audio: {soundEnabled ? 'On' : 'Off'}
          </button>
          {mode === 'desk' && (
            <button
              type="button"
              className={`hud-btn ${freeCam ? 'is-active' : ''}`}
              aria-pressed={freeCam}
              tabIndex={tab}
              onClick={onToggleFreeCam}
            >
              Free Cam: {freeCam ? 'On' : 'Off'}
            </button>
          )}
          <button type="button" className="hud-btn" tabIndex={tab} onClick={onOpenEditorial}>
            Reader View
          </button>
        </div>
      </div>
    </aside>
  );
}
