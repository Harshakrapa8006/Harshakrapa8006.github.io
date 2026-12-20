import { useEffect, useRef } from 'react';
import { PORTFOLIO } from '../../data/portfolioData';
import type { ShowcaseChapter } from '../../types';
import { ExperienceCard, ProfileSummaryBlocks, ProjectDetail } from '../shared/PortfolioSections';
import { ContactApp } from './ContactApp';

interface ShowcaseAppProps {
  chapter: ShowcaseChapter;
  selectedProjectId: string;
  onSelectChapter: (chapter: ShowcaseChapter) => void;
  onSelectProject: (id: string) => void;
  onNotify: (msg: string) => void;
  onPlayClick: () => void;
}

export function ShowcaseApp({
  chapter,
  selectedProjectId,
  onSelectChapter,
  onSelectProject,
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
    <div className={`os-split ${chapter === 'home' ? 'is-home' : ''}`}>
      <aside className="os-sidebar" aria-label="Story chapters">
        <p className="os-sidebar-label">Contents</p>
        <nav className="os-list">
          <button
            type="button"
            className={`os-list-item ${chapter === 'home' ? 'is-active' : ''}`}
            onClick={() => goChapter('home')}
          >
            <span className="os-list-num">~</span>
            <span className="os-list-body">
              <span className="os-list-title">Home</span>
            </span>
          </button>
          <button
            type="button"
            className={`os-list-item ${chapter === 'about' ? 'is-active' : ''}`}
            onClick={() => goChapter('about')}
          >
            <span className="os-list-num">01</span>
            <span className="os-list-body">
              <span className="os-list-title">About</span>
              <span className="os-list-meta">Who I am</span>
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
              <span className="os-list-meta">Four picks, no filler</span>
            </span>
          </button>

          <button
            type="button"
            className={`os-list-item ${chapter === 'contact' ? 'is-active' : ''}`}
            onClick={() => goChapter('contact')}
          >
            <span className="os-list-num">04</span>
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
          resume.pdf ↓
        </a>
      </aside>

      <div className="os-detail" ref={detailRef}>
        {chapter === 'home' && (
          <div key="home" className="home-landing">
            <h1>{PORTFOLIO.owner.name}</h1>
            <p className="home-role">{PORTFOLIO.owner.roleLine}</p>
            <p className="home-hand">{PORTFOLIO.about.headline.toLowerCase()}</p>
            <nav className="home-nav" aria-label="Sections">
              {(['about', 'experience', 'work', 'contact'] as const).map((c) => (
                <button key={c} type="button" onClick={() => goChapter(c)}>
                  {c}
                </button>
              ))}
            </nav>
            {/* Phones only (CSS): the monitor is too small to read, so the whole screen opens Reader View. */}
            <p className="home-tap-hint" aria-hidden="true">
              tap to read →
            </p>
          </div>
        )}

        {chapter === 'about' && (
          <article key="about" className="story-chapter story">
            <header className="story-head">
              <div>
                <h1 className="story-title">Hello.</h1>
                <p className="story-sub">I&apos;m {PORTFOLIO.owner.shortName}.</p>
              </div>
              <a
                className="resume-callout"
                href={PORTFOLIO.owner.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                download="Krapa_Harsha_Vardhan_CV.pdf"
              >
                <span className="os-icon-glyph" aria-hidden="true">
                  CV
                </span>
                <span>
                  <strong>Looking for my CV?</strong>
                  <span className="resume-callout-link">Download it here ↓</span>
                </span>
              </a>
            </header>
            <p>{PORTFOLIO.about.intro}</p>


            {PORTFOLIO.about.sections.map((sec) => (
              <section key={sec.heading} className="story-section">
                <h3>{sec.heading}</h3>
                {sec.paragraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </section>
            ))}

            <section className="story-section lines-section">
              <h3>Lines I like</h3>
              {PORTFOLIO.about.linesILike.map((line) => (
                <blockquote key={line.text} className="pull-quote">
                  {line.text}
                  {line.author && <cite className="line-author">~ {line.author}</cite>}
                </blockquote>
              ))}
            </section>

            <aside className="closing-note">
              <p>{PORTFOLIO.about.closing}</p>
            </aside>

            <ProfileSummaryBlocks />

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
          </article>
        )}

        {chapter === 'experience' && (
          <div key="experience" className="story-chapter">
            <header className="pane-header">
              <p className="pane-kicker">Chapter 02 · Teams &amp; Products</p>
              <h2>Experience</h2>
              <p className="pane-lead">Where I&apos;m building right now.</p>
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
              <p className="pane-kicker">Chapter 03 · Selected work</p>
              <h2>Four things I&apos;d happily walk you through</h2>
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
                  <span>{p.title}</span>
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
                  onClick={() => goChapter('contact')}
                >
                  04 · Leave a Note -&gt;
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
