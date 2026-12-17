import { useEffect, useRef } from 'react';
import { PORTFOLIO } from '../../data/portfolioData';
import type { ShowcaseChapter } from '../HudOverlay';
import { ExperienceCard, ProfileSummaryBlocks, ProjectDetail } from '../shared/PortfolioSections';
import { ContactApp } from './ContactApp';

interface ShowcaseAppProps {
  chapter: ShowcaseChapter;
  selectedProjectId: string;
  onSelectChapter: (chapter: ShowcaseChapter) => void;
  onSelectProject: (id: string) => void;
  onOpenNotebook: () => void;
  onNotify: (msg: string) => void;
  onPlayClick: () => void;
}

export function ShowcaseApp({
  chapter,
  selectedProjectId,
  onSelectChapter,
  onSelectProject,
  onOpenNotebook,
  onNotify,
  onPlayClick,
}: ShowcaseAppProps) {
  const projectIndex = Math.max(
    0,
    PORTFOLIO.projects.findIndex((p) => p.id === selectedProjectId)
  );
  const activeProject = PORTFOLIO.projects[projectIndex] ?? PORTFOLIO.projects[0];
  const nextProject = PORTFOLIO.projects[(projectIndex + 1) % PORTFOLIO.projects.length];
  const detailRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    detailRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [chapter, selectedProjectId]);

  const goChapter = (next: ShowcaseChapter) => {
    onPlayClick();
    onSelectChapter(next);
  };

  return (
    <div className="os-split">
      <aside className="os-sidebar" aria-label="Story chapters">
        <p className="os-sidebar-label">Showcase Chapters</p>
        <nav className="os-list">
          <button
            type="button"
            className={`os-list-item ${chapter === 'about' ? 'is-active' : ''}`}
            onClick={() => goChapter('about')}
          >
            <span className="os-list-num">01</span>
            <span className="os-list-body">
              <span className="os-list-title">Welcome &amp; About</span>
              <span className="os-list-meta">Who I am &amp; how I build</span>
            </span>
          </button>

          <button
            type="button"
            className={`os-list-item ${chapter === 'experience' ? 'is-active' : ''}`}
            onClick={() => goChapter('experience')}
          >
            <span className="os-list-num">02</span>
            <span className="os-list-body">
              <span className="os-list-title">Experience</span>
              <span className="os-list-meta">IQI (NEXO) &amp; Flowtiq</span>
            </span>
          </button>

          <button
            type="button"
            className={`os-list-item ${chapter === 'work' ? 'is-active' : ''}`}
            onClick={() => goChapter('work')}
          >
            <span className="os-list-num">03</span>
            <span className="os-list-body">
              <span className="os-list-title">Selected Work</span>
              <span className="os-list-meta">4 systems &amp; builds</span>
            </span>
          </button>

          <button
            type="button"
            className="os-list-item"
            onClick={() => {
              onPlayClick();
              onOpenNotebook();
            }}
          >
            <span className="os-list-num">04</span>
            <span className="os-list-body">
              <span className="os-list-title">Field Notebook ↗</span>
              <span className="os-list-meta">Look down at the desk</span>
            </span>
          </button>

          <button
            type="button"
            className={`os-list-item ${chapter === 'contact' ? 'is-active' : ''}`}
            onClick={() => goChapter('contact')}
          >
            <span className="os-list-num">05</span>
            <span className="os-list-body">
              <span className="os-list-title">Leave a Note</span>
              <span className="os-list-meta">Email &amp; profiles</span>
            </span>
          </button>
        </nav>

        <a
          className="os-sidebar-link"
          href={PORTFOLIO.owner.cvPath}
          target="_blank"
          rel="noopener noreferrer"
          download="Krapa_Harsha_Vardhan_CV.pdf"
        >
          Resume.pdf ↓
        </a>
      </aside>

      <div className="os-detail" ref={detailRef}>
        {chapter === 'about' && (
          <div key="about" className="story-chapter">
            <header className="pane-header">
              <p className="pane-kicker">PS&gt; HELLO, WELCOME TO MY DESK</p>
              <h2>{PORTFOLIO.owner.name}</h2>
              <p className="case-hook">“{PORTFOLIO.about.headline}”</p>
            </header>

            <div className="dossier-bio">
              {PORTFOLIO.about.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <section className="detail-block">
              <p className="pane-kicker">Academic Baseline, Toolbox &amp; Campus</p>
              <ProfileSummaryBlocks />
            </section>

            <footer className="chapter-handoff">
              <span>Next chapter: where I&apos;ve been building</span>
              <div className="case-actions">
                <button type="button" className="btn-primary" onClick={() => goChapter('experience')}>
                  02 · Experience -&gt;
                </button>
                <button type="button" className="btn-outline" onClick={() => goChapter('work')}>
                  Jump to Selected Work
                </button>
              </div>
            </footer>
          </div>
        )}

        {chapter === 'experience' && (
          <div key="experience" className="story-chapter">
            <header className="pane-header">
              <p className="pane-kicker">Chapter 02 · Teams &amp; Products</p>
              <h2>Experience</h2>
              <p className="pane-lead">
                Moving from architecture discussions and ingestion pipelines into live learning and operational workflows.
              </p>
            </header>

            <div className="exp-stack">
              {PORTFOLIO.experience.map((exp) => (
                <ExperienceCard key={exp.id} exp={exp} />
              ))}
            </div>

            <footer className="chapter-handoff">
              <span>Next chapter: systems and applied AI projects</span>
              <button type="button" className="btn-primary" onClick={() => goChapter('work')}>
                03 · Selected Work -&gt;
              </button>
            </footer>
          </div>
        )}

        {chapter === 'work' && (
          <div key="work" className="story-chapter">
            <header className="pane-header">
              <p className="pane-kicker">Chapter 03 · Things I&apos;ve Built</p>
              <h2>Selected Systems &amp; Projects</h2>
            </header>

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
                    onSelectProject(p.id);
                  }}
                >
                  <span>0{idx + 1}</span>
                  <span>{p.id === 'gradeai' ? 'GradeAI RAG' : p.id === 'fastag' ? 'FASTag CV' : p.title}</span>
                </button>
              ))}
            </div>

            <ProjectDetail key={activeProject.id} project={activeProject} />

            <footer className="chapter-handoff">
              <span>Continue exploring</span>
              <div className="case-actions">
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => {
                    onPlayClick();
                    onSelectProject(nextProject.id);
                  }}
                >
                  Next project: {nextProject.title} -&gt;
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    onPlayClick();
                    onOpenNotebook();
                  }}
                >
                  04 · Open Field Notebook ↗
                </button>
              </div>
            </footer>
          </div>
        )}

        {chapter === 'contact' && (
          <div key="contact" className="story-chapter">
            <ContactApp onNotify={onNotify} />
          </div>
        )}
      </div>
    </div>
  );
}
