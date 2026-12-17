import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { PORTFOLIO } from '../../data/portfolioData';
import type { ShowcaseChapter } from '../../types';

interface TerminalAppProps {
  onOpenShowcase: (chapter: ShowcaseChapter, projectId?: string) => void;
  onOpenEditorial: () => void;
  onExit: () => void;
  onReboot: () => void;
  onShutdown: () => void;
}

type Line = { text: string; kind?: 'cmd' | 'err' | 'dim' };

const PROMPT = 'PS D:\\harsha\\desk>';
const PROJECT_IDS = PORTFOLIO.projects.map((p) => p.id);
const SECTIONS: ShowcaseChapter[] = ['home', 'about', 'experience', 'work', 'contact'];
const COMMANDS = [
  'help', 'whoami', 'ls', 'cat', 'open', 'experience', 'contact', 'notes', 'cv', 'reader',
  'date', 'echo', 'history', 'clear', 'exit', 'reboot', 'shutdown', 'neofetch', 'about-this-site',
];

const HELP: Line[] = [
  { text: 'whoami               who is at this desk' },
  { text: 'ls                   projects on the desk' },
  { text: `cat <project>        read one   (${PROJECT_IDS.join(' | ')})` },
  { text: 'open <project|section>  view it in harsha.exe' },
  { text: 'experience           where I work now' },
  { text: 'contact              email + profiles' },
  { text: 'notes                read the sticky notes' },
  { text: 'cv                   download the CV' },
  { text: 'reader               plain reading view' },
  { text: 'neofetch             system info' },
  { text: 'cat about-this-site.txt  how this site is built' },
  { text: 'date · echo · history · clear · exit' },
  { text: '↑/↓ history · Tab completes · Ctrl+L clears', kind: 'dim' },
];

const LOGO = [' _   _ _  __', '| | | | |/ /', "| |_| | ' / ", '|  _  | . \\ ', '|_| |_|_|\\_\\'];
const FETCH = [
  'OS: HK/OS 2.6',
  'Host: krapaharsha.me',
  'Uptime: since 2023',
  'Shell: pwsh',
  'Resolution: 1168x768',
  'Theme: paper-cream',
  'Fonts: Courier Prime, IBM Plex Mono',
  `Projects: ${PORTFOLIO.projects.length}`,
];
const NEOFETCH: Line[] = FETCH.map((v, i) => ({ text: `${(LOGO[i] ?? '').padEnd(16)}${v}` }));

const ABOUT_SITE: Line[] = [
  { text: 'React 19 + TypeScript + Vite.' },
  { text: 'The desk is procedural three.js: every object is built in code, no 3D model files.' },
  { text: 'The monitor is live HTML in a CSS3D layer.' },
  { text: 'Sounds are synthesized with the Web Audio API. No audio files.' },
  { text: 'No trackers, no analytics, no cookies.' },
  { text: 'Hosted on GitHub Pages.' },
];

const istNow =() =>
  new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'medium', timeZone: 'Asia/Kolkata' }).format(new Date());

export function TerminalApp({ onOpenShowcase, onOpenEditorial, onExit, onReboot, onShutdown }: TerminalAppProps) {
  const [lines, setLines] = useState<Line[]>([
    { text: 'HK/OS PowerShell 7.5 · krapaharsha.me', kind: 'dim' },
    { text: "Type 'help' to look around. Try 'ls', then 'cat omniflow'.", kind: 'dim' },
  ]);
  const [input, setInput] = useState('');
  const historyRef = useRef<string[]>([]);
  const cursorRef = useRef(-1);
  const logRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [lines]);

  const run = (raw: string): Line[] | 'clear' => {
    const [head = '', ...rest] = raw.trim().split(/\s+/);
    const cmd = head.toLowerCase();
    const arg = rest.join(' ').toLowerCase();
    const project = PORTFOLIO.projects.find((p) => p.id === arg || p.title.toLowerCase() === arg);

    switch (cmd) {
      case '':
        return [];
      case 'help':
      case 'get-help':
      case '?':
        return HELP;
      case 'clear':
      case 'cls':
      case 'clear-host':
        return 'clear';
      case 'whoami':
        return [
          { text: `${PORTFOLIO.owner.name} · ${PORTFOLIO.owner.roleLine}` },
          { text: `${PORTFOLIO.education.degree}, ${PORTFOLIO.education.institute} (${PORTFOLIO.education.period})` },
          { text: PORTFOLIO.about.headline, kind: 'dim' },
        ];
      case 'ls':
      case 'dir':
      case 'get-childitem':
        return PORTFOLIO.projects.map((p) => ({ text: `${p.id.padEnd(12)}${p.title.padEnd(14)}${p.status}` }));
      case 'cat':
      case 'type':
      case 'get-content':
        if (arg === 'notes') return run('notes') as Line[];
        if (arg === 'about-this-site.txt') return ABOUT_SITE;
        if (!project) return [{ text: `cat: '${arg || '?'}' not found. Try: ${PROJECT_IDS.join(', ')}`, kind: 'err' }];
        return [
          { text: `${project.title} — ${project.subtitle}` },
          { text: project.summary },
          ...(project.myPart ? [{ text: `my part: ${project.myPart}` }] : []),
          { text: `stack: ${project.stack.join(', ')}`, kind: 'dim' },
          { text: `why it's here: ${project.why}`, kind: 'dim' },
          { text: `open ${project.id} to see it properly.`, kind: 'dim' },
        ];
      case 'open':
      case 'start':
        if (project) {
          onOpenShowcase('work', project.id);
          return [{ text: `opening ${project.title}…`, kind: 'dim' }];
        }
        if (SECTIONS.includes(arg as ShowcaseChapter)) {
          onOpenShowcase(arg as ShowcaseChapter);
          return [{ text: `opening ${arg}…`, kind: 'dim' }];
        }
        return [{ text: `open: nothing called '${arg || '?'}'. Try a project or about | experience | work | contact`, kind: 'err' }];
      case 'experience':
      case 'get-experience':
        return PORTFOLIO.experience.flatMap((e) => [
          { text: `${e.organization}${e.product ? ` (${e.product})` : ''} · ${e.role} · ${e.period}` },
          { text: `  ${e.summary}`, kind: 'dim' as const },
        ]);
      case 'contact':
      case 'get-contact':
        return [
          { text: `email     ${PORTFOLIO.owner.email}` },
          ...PORTFOLIO.owner.links.map((l) => ({ text: `${l.label.toLowerCase().padEnd(10)}${l.href}` })),
        ];
      case 'notes':
        return PORTFOLIO.deskNotes.map((n) => ({ text: `▪ ${n.replace(/\n/g, ' ')}` }));
      case 'cv':
      case 'resume':
        window.open(PORTFOLIO.owner.cvPath, '_blank', 'noopener,noreferrer');
        return [{ text: `opening ${PORTFOLIO.owner.cvPath}`, kind: 'dim' }];
      case 'reader':
        onOpenEditorial();
        return [];
      case 'date':
      case 'get-date':
        return [{ text: `${istNow()} IST · Hyderabad` }];
      case 'echo':
      case 'write-output':
        return [{ text: rest.join(' ') }];
      case 'history':
        return historyRef.current.map((h, i) => ({ text: `${String(i + 1).padStart(3)}  ${h}`, kind: 'dim' as const }));
      case 'neofetch':
        return NEOFETCH;
      case 'about-this-site':
        return ABOUT_SITE;
      case 'exit':
        onExit();
        return [];
      case 'reboot':
      case 'restart-computer':
        onReboot();
        return [{ text: 'restarting…', kind: 'dim' }];
      case 'shutdown':
      case 'stop-computer':
        onShutdown();
        return [{ text: 'shutting down…', kind: 'dim' }];
      case 'sudo':
      case 'rm':
      case 'remove-item':
        return [{ text: 'Access denied. This desk fails closed.', kind: 'err' }];
      default:
        return [{ text: `${head}: not a command here. Try 'help'.`, kind: 'err' }];
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const raw = input;
    if (raw.trim()) historyRef.current.push(raw.trim());
    cursorRef.current = -1;
    setInput('');
    const out = run(raw);
    if (out === 'clear') {
      setLines([]);
      return;
    }
    setLines((prev) => [...prev, { text: `${PROMPT} ${raw}`, kind: 'cmd' }, ...out]);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    const hist = historyRef.current;
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      if (!hist.length) return;
      e.preventDefault();
      const cur = cursorRef.current === -1 ? hist.length : cursorRef.current;
      const next = Math.min(hist.length, Math.max(0, cur + (e.key === 'ArrowUp' ? -1 : 1)));
      cursorRef.current = next === hist.length ? -1 : next;
      setInput(next === hist.length ? '' : hist[next]);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const parts = input.split(' ');
      const pool = parts.length > 1 ? [...PROJECT_IDS, ...SECTIONS, 'notes', 'about-this-site.txt'] : COMMANDS;
      const last = parts[parts.length - 1].toLowerCase();
      const hits = pool.filter((w) => w.startsWith(last));
      if (hits.length === 1) setInput([...parts.slice(0, -1), hits[0]].join(' ') + ' ');
      else if (hits.length > 1) setLines((prev) => [...prev, { text: hits.join('   '), kind: 'dim' }]);
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <div className="terminal-pane" onClick={() => inputRef.current?.focus({ preventScroll: true })}>
      <div className="terminal-log" ref={logRef} role="log" aria-live="polite">
        {lines.map((line, idx) => (
          <div key={idx} className={`terminal-line ${line.kind ? `is-${line.kind}` : ''}`}>
            {line.text}
          </div>
        ))}
      </div>
      <form className="terminal-input-row" onSubmit={submit}>
        <span className="terminal-prompt" aria-hidden="true">
          {PROMPT}
        </span>
        {/* Drawn cursor: the native caret renders as a giant block inside the 3D-transformed screen. */}
        <span className="terminal-typed" aria-hidden="true">
          {input}
          <span className="terminal-cursor" />
        </span>
        <input
          ref={inputRef}
          className="terminal-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          aria-label="Terminal command"
          autoCapitalize="none"
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
        />
      </form>
    </div>
  );
}
