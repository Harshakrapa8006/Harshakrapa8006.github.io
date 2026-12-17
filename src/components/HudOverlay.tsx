import { useEffect, useState } from 'react';
import { PORTFOLIO } from '../data/portfolioData';

export type ViewMode = 'desk' | 'workstation' | 'editorial';
export type OsAppId = 'showcase' | 'terminal' | 'resume';
export type ShowcaseChapter = 'home' | 'about' | 'experience' | 'work' | 'contact';

interface HudOverlayProps {
  mode: Exclude<ViewMode, 'editorial'>;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onBackToDesk: () => void;
  onOpenEditorial: () => void;
}

const hydTime = () =>
  new Intl.DateTimeFormat('en-GB', { timeStyle: 'medium', timeZone: 'Asia/Kolkata' }).format(new Date());

// Label-maker tape stuck in the corner: who, what, local time, and the only two controls.
// At the monitor it shrinks to the way back, so it never covers the screen.
export function HudOverlay({ mode, soundEnabled, onToggleSound, onBackToDesk, onOpenEditorial }: HudOverlayProps) {
  const [time, setTime] = useState(hydTime);

  useEffect(() => {
    const id = window.setInterval(() => setTime(hydTime()), 1000);
    return () => window.clearInterval(id);
  }, []);

  if (mode !== 'desk') {
    return (
      <aside className="hud" aria-label="Site controls">
        <button type="button" className="tape tape-back" onClick={onBackToDesk}>
          ← desk · esc
        </button>
      </aside>
    );
  }

  return (
    <aside className="hud" aria-label="Site controls">
      <p className="tape">{PORTFOLIO.owner.name}</p>
      <p className="tape">{PORTFOLIO.owner.roleLine}</p>
      <div className="tape-row">
        <p className="tape" aria-label={`Hyderabad time ${time}`}>
          HYD {time}
        </p>
        <button type="button" className="tape" aria-pressed={soundEnabled} onClick={onToggleSound}>
          sound {soundEnabled ? 'on' : 'off'}
        </button>
        <button type="button" className="tape" onClick={onOpenEditorial}>
          reader
        </button>
      </div>
    </aside>
  );
}
