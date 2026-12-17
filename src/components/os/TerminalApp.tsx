import { useState, type FormEvent } from 'react';
import { PORTFOLIO } from '../../data/portfolioData';
import type { ShowcaseChapter } from '../HudOverlay';

interface TerminalAppProps {
  onOpenShowcase: (chapter: ShowcaseChapter, projectId?: string) => void;
  onOpenNotebook: () => void;
  onOpenEditorial: () => void;
  onReboot: () => void;
  onShutdown: () => void;
}

const INITIAL_LINES = [
  'PowerShell 7.5 (HK/OS 2.6) — krapaharsha.me',
  "Type 'help', 'whoami', or 'Get-Work' to inspect modules.",
];

export function TerminalApp({
  onOpenShowcase,
  onOpenNotebook,
  onOpenEditorial,
  onReboot,
  onShutdown,
}: TerminalAppProps) {
  const [lines, setLines] = useState<string[]>(INITIAL_LINES);
  const [input, setInput] = useState('');

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    const next = [...lines, `PS D:\\harsha\\desk> ${raw}`];

    if (!cmd) return;

    if (cmd === 'clear' || cmd === 'cls' || cmd === 'clear-host') {
      setLines([]);
      return;
    }

    if (cmd === 'help' || cmd === 'get-help') {
      next.push(
        'Cmdlets / aliases:',
        '  whoami | Get-Profile       About me & academic baseline',
        '  ls | Get-Work              List featured projects',
        '  cat <id> | Open-Project    omniflow | gradeai | varchas-26 | fastag',
        '  cat nexo | Get-Experience  IQI Innovations (NEXO) & Flowtiq',
        '  notebook | Open-Notebook   Open field notebook & sketches',
        '  reader | Open-Reader       Continuous Editorial Reader',
        '  contact | Get-Contact      Email & profile links',
        '  cv | Get-CV                Download Krapa_Harsha_Vardhan_CV.pdf',
        '  reboot | Restart-Computer  Restart HK/OS 2.6',
        '  shutdown | Stop-Computer   Power off workstation screen',
        '  cls | Clear-Host           Clear terminal buffer'
      );
    } else if (cmd === 'whoami' || cmd === 'get-profile') {
      next.push(
        `${PORTFOLIO.owner.name} — ${PORTFOLIO.education.degree} (${PORTFOLIO.education.institute}, CGPA ${PORTFOLIO.education.cgpa}).`
      );
      onOpenShowcase('about');
    } else if (cmd === 'ls' || cmd === 'ls work' || cmd === 'get-work') {
      PORTFOLIO.projects.forEach((p, idx) =>
        next.push(`0${idx + 1}  ${p.id.padEnd(11)}  ${p.title} [${p.status}]`)
      );
    } else if (cmd.startsWith('cat ') || cmd.startsWith('open-project ')) {
      const arg = cmd.split(/\s+/)[1];
      if (arg === 'nexo' || arg === 'flowtiq') {
        next.push('Opening Chapter 02 — Experience...');
        onOpenShowcase('experience');
      } else {
        const match = PORTFOLIO.projects.find((p) => p.id === arg);
        if (match) {
          next.push(`Opening ${match.title} in Showcase...`);
          onOpenShowcase('work', match.id);
        } else {
          next.push(`Unknown module '${arg}'. Try: omniflow, gradeai, varchas-26, fastag, nexo, flowtiq.`);
        }
      }
    } else if (cmd === 'get-experience') {
      next.push('Opening Chapter 02 — Experience...');
      onOpenShowcase('experience');
    } else if (cmd === 'notebook' || cmd === 'open-notebook') {
      next.push('Opening field notebook...');
      onOpenNotebook();
    } else if (cmd === 'reader' || cmd === 'editorial' || cmd === 'open-reader') {
      next.push('Opening continuous Reader View...');
      onOpenEditorial();
    } else if (cmd === 'contact' || cmd === 'get-contact') {
      next.push(`Email: ${PORTFOLIO.owner.email}`);
      onOpenShowcase('contact');
    } else if (cmd === 'cv' || cmd === 'get-cv') {
      window.open(PORTFOLIO.owner.cvPath, '_blank', 'noopener,noreferrer');
      next.push(`Opening ${PORTFOLIO.owner.cvPath}`);
    } else if (cmd === 'reboot' || cmd === 'restart-computer') {
      next.push('Restarting HK-01 Workstation...');
      setLines(next);
      onReboot();
      return;
    } else if (cmd === 'shutdown' || cmd === 'poweroff' || cmd === 'stop-computer') {
      next.push('Shutting down HK/OS 2.6...');
      setLines(next);
      onShutdown();
      return;
    } else {
      next.push(`The term '${cmd}' is not recognized. Run 'help'.`);
    }

    setLines(next);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <div className="terminal-pane">
      <div className="terminal-log" role="log" aria-live="polite">
        {lines.map((line, idx) => (
          <div key={`${idx}-${line.slice(0, 12)}`} className="terminal-line">
            {line}
          </div>
        ))}
      </div>
      <form className="terminal-input-row" onSubmit={handleSubmit}>
        <span className="terminal-prompt" aria-hidden="true">
          PS D:\harsha\desk&gt;
        </span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="help"
          aria-label="PowerShell command input"
          autoCapitalize="none"
          autoCorrect="off"
        />
      </form>
    </div>
  );
}
