import { useState } from 'react';
import { PORTFOLIO } from '../../data/portfolioData';
import { NotebookView } from '../notebook/NotebookView';
import { ExperienceCard, ProfileSummaryBlocks, ProjectDetail } from '../shared/PortfolioSections';

interface EditorialViewProps {
  isDesktop3D: boolean;
  onReturnToDesk: () => void;
  onNotify: (msg: string) => void;
  onPlayClick: () => void;
}

const READER_NAV = [
  ['#sec-about', 'About'],
  ['#sec-experience', 'Experience'],
  ['#sec-work', 'Work'],
  ['#sec-notebook', 'Notebook'],
  ['#sec-contact', 'Contact'],
] as const;

export function EditorialView({
  isDesktop3D,
  onReturnToDesk,
  onNotify,
  onPlayClick,
}: EditorialViewProps) {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(PORTFOLIO.projects[0].id);
  const activeProject =
    PORTFOLIO.projects.find((p) => p.id === selectedProjectId) ?? PORTFOLIO.projects[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO.owner.email);
      onNotify(`Copied ${PORTFOLIO.owner.email}`);
    } catch {
      onNotify(PORTFOLIO.owner.email);
    }
  };

  const scrollTo = (selector: string) => {
    onPlayClick();
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="reader-shell">
      <header className="reader-bar">
        <div className="reader-bar-inner">
          <div className="reader-bar-left">
            <span className="brand-mark" aria-hidden="true">HK</span>
            <span className="reader-brand">{PORTFOLIO.owner.name}</span>
          </div>

          <nav className="reader-nav" aria-label="Story chapters">
            {READER_NAV.map(([target, label]) => (
              <button key={target} type="button" className="reader-link" onClick={() => scrollTo(target)}>
                {label}
              </button>
            ))}
          </nav>

          <div className="reader-bar-right">
            {isDesktop3D && (
              <button type="button" className="hud-btn hud-btn-primary" onClick={onReturnToDesk}>
                &lt;- 3D Desk
              </button>
            )}
            <a
              className="cv-btn"
              href={PORTFOLIO.owner.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              download="Krapa_Harsha_Vardhan_CV.pdf"
            >
              CV PDF ↓
            </a>
          </div>
        </div>
      </header>

      <main className="editorial-shell">
        <div className="editorial-container">
          <section id="sec-about" className="ed-hero">
            <div className="ed-hero-main">
              <p className="ed-eyebrow">
                {PORTFOLIO.owner.domain} · {PORTFOLIO.owner.roleLine}
              </p>
              <h1 className="ed-title">{PORTFOLIO.owner.name}</h1>
              <p className="ed-headline">{PORTFOLIO.about.headline}</p>
              <div className="ed-bio">
                {PORTFOLIO.about.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="case-actions">
                <a
                  className="btn-primary"
                  href={PORTFOLIO.owner.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Krapa_Harsha_Vardhan_CV.pdf"
                >
                  Download CV (PDF) ↓
                </a>
                <button type="button" className="btn-outline" onClick={handleCopyEmail}>
                  {PORTFOLIO.owner.email}
                </button>
                {isDesktop3D && (
                  <button type="button" className="btn-outline" onClick={onReturnToDesk}>
                    &lt;- Enter 3D Desk
                  </button>
                )}
              </div>
            </div>

            <aside className="ed-desk-card" aria-label="At a glance">
              <p className="pane-kicker">At a Glance</p>
              <ul className="ed-desk-list">
                {PORTFOLIO.about.atAGlance.map((item) => (
                  <li key={item.label}>
                    <strong>{item.label}</strong>
                    <span>{item.value}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </section>

          <section className="ed-section">
            <header className="ed-section-head">
              <p className="pane-kicker">01 · Baseline &amp; Toolbox</p>
              <h2>Education, Skills &amp; Campus</h2>
            </header>
            <ProfileSummaryBlocks />
          </section>

          <section id="sec-experience" className="ed-section">
            <header className="ed-section-head">
              <p className="pane-kicker">02 · Product &amp; Systems Teams</p>
              <h2>Experience</h2>
            </header>
            <div className="exp-stack">
              {PORTFOLIO.experience.map((exp) => (
                <ExperienceCard key={exp.id} exp={exp} />
              ))}
            </div>
          </section>

          <section id="sec-work" className="ed-section">
            <header className="ed-section-head">
              <p className="pane-kicker">03 · Things I&apos;ve Built</p>
              <h2>Selected Systems &amp; Projects</h2>
            </header>

            <div className="ed-work-box">
              <div className="project-pills" role="tablist" aria-label="Select project case study">
                {PORTFOLIO.projects.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={p.id === activeProject.id}
                    className={`project-pill ${p.id === activeProject.id ? 'is-active' : ''}`}
                    onClick={() => {
                      onPlayClick();
                      setSelectedProjectId(p.id);
                    }}
                  >
                    <span>0{idx + 1}</span>
                    <span>{p.id === 'gradeai' ? 'GradeAI RAG' : p.id === 'fastag' ? 'FASTag CV' : p.title}</span>
                  </button>
                ))}
              </div>

              <ProjectDetail key={activeProject.id} project={activeProject} />
            </div>
          </section>

          <section id="sec-notebook" className="ed-section">
            <header className="ed-section-head">
              <p className="pane-kicker">04 · Field Notes &amp; Workbench</p>
              <h2>Field Notes &amp; Sketches</h2>
            </header>
            <NotebookView embedded onPageTurn={onPlayClick} />
          </section>

          <section id="sec-contact" className="ed-section ed-contact-footer">
            <div>
              <p className="pane-kicker">05 · Leave a Note</p>
              <h2>Get in touch</h2>
              <p className="pane-lead">
                Email is the fastest way to reach me—happy to chat about systems engineering, applied AI, mobile/iOS work, or anything in my notebook.
              </p>
              <div className="case-actions">
                <a className="btn-primary" href={`mailto:${PORTFOLIO.owner.email}`}>
                  {PORTFOLIO.owner.email} ↗
                </a>
                <button type="button" className="btn-outline" onClick={handleCopyEmail}>
                  Copy Email
                </button>
              </div>
            </div>

            <div className="links-grid">
              {PORTFOLIO.owner.links.map((link) => (
                <a
                  key={link.label}
                  className="social-tile"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{link.label}</span>
                  <span>↗</span>
                </a>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
