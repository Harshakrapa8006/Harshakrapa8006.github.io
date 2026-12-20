import { useState } from 'react';
import { PORTFOLIO, type AchievementEntry, type ExperienceEntry, type ProjectEntry } from '../../data/portfolioData';

function toolNote(name: string) {
  const notes = PORTFOLIO.toolNotes;
  // Chips like "Next.js 15" fall back to the unversioned name.
  return notes[name] ?? notes[name.replace(/ \d+$/, '')];
}

export function ToolChip({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  const note = toolNote(name);
  if (!note) return <span className="stack-chip">{name}</span>;
  return (
    <span
      className={`stack-chip tool-chip${open ? ' is-open' : ''}`}
      tabIndex={0}
      aria-expanded={open}
      onClick={() => setOpen((v) => !v)}
      onBlur={() => setOpen(false)}
    >
      {name}
      <span className="tool-note" role="tooltip">
        <strong>{note.what}</strong>
        {note.use}
      </span>
    </span>
  );
}

export function ProjectDetail({ project }: { project: ProjectEntry }) {
  const [omniTab, setOmniTab] = useState<'implemented' | 'proposed'>('implemented');

  return (
    <article className="case-body">
      <div className="case-tags">
        <span className="tag tag-ink">{project.status}</span>
        <span className="tag">{project.timeline}</span>
      </div>
      <h3 className="case-title">{project.title}</h3>
      <p className="case-subtitle">{project.subtitle}</p>
      <p className="case-why">
        <span>why it's here</span> {project.why}
      </p>
      <p className="case-summary">{project.summary}</p>
      {project.myPart && (
        <p className="case-mypart">
          <strong>My part</strong> {project.myPart}
        </p>
      )}

      <div className="case-actions">
        {project.repoUrl ? (
          <a className="btn-outline" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
            Source ↗
          </a>
        ) : (
          <span className="tag">Private repo · walkthrough on request</span>
        )}
        {project.liveUrl && (
          <a className="btn-primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
            Live site ↗
          </a>
        )}
      </div>

      {project.implementedVsProposed && (
        <div className="boundary-panel">
          <div className="boundary-tabs" role="tablist" aria-label="Implementation status">
            <button
              type="button"
              role="tab"
              aria-selected={omniTab === 'implemented'}
              className={`boundary-tab ${omniTab === 'implemented' ? 'is-active' : ''}`}
              onClick={() => setOmniTab('implemented')}
            >
              Built · Stage 1
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={omniTab === 'proposed'}
              className={`boundary-tab ${omniTab === 'proposed' ? 'is-active' : ''}`}
              onClick={() => setOmniTab('proposed')}
            >
              Designing · v2
            </button>
          </div>
          <ul key={omniTab} className="detail-list boundary-list-anim">
            {(omniTab === 'implemented'
              ? project.implementedVsProposed.implemented
              : project.implementedVsProposed.proposed
            ).map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      )}

      {project.sections.map((sec) => (
        <section key={sec.heading} className="detail-block">
          <h4>{sec.heading}</h4>
          <ul className="detail-list">
            {sec.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}

      <div className="stack-row" aria-label="Technologies used">
        {project.stack.map((tech) => (
          <ToolChip key={tech} name={tech} />
        ))}
      </div>
    </article>
  );
}

export function ExperienceCard({ exp }: { exp: ExperienceEntry }) {
  return (
    <article className="exp-card">
      <div className="exp-top">
        <div>
          <div className="exp-org-row">
            <h3>{exp.organization}</h3>
            {exp.product && <span className="tag tag-ink">{exp.product}</span>}
          </div>
          <p className="exp-role">{exp.role}</p>
        </div>
        <span className="exp-period">{exp.period}</span>
      </div>
      <p className="exp-summary">{exp.summary}</p>
      {exp.clientNote && <p className="client-callout">{exp.clientNote}</p>}
      <ul className="detail-list">
        {exp.contributions.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="stack-row">
        {exp.stack.map((tech) => (
          <ToolChip key={tech} name={tech} />
        ))}
      </div>
    </article>
  );
}

export function ProfileSummaryBlocks() {
  const edu = PORTFOLIO.education;
  return (
    <>
      <section className="profile-block">
        <p className="pane-kicker">Education</p>
        <div className="edu-row">
          <div>
            <h4>{edu.degree}</h4>
            <p className="mini-meta">
              {edu.institute} · {edu.period}
            </p>
          </div>
          <div className="edu-side">
            <strong className="edu-cgpa">CGPA {edu.cgpa}</strong>
            {edu.cgpaNote && <span className="cgpa-note">({edu.cgpaNote})</span>}
          </div>
        </div>
      </section>

      <section className="profile-block">
        <p className="pane-kicker">Tools</p>
        <div className="toolbox-grid">
          {PORTFOLIO.toolbox.map((group) => (
            <div key={group.group} className="toolbox-card">
              <h4>{group.group}</h4>
              <div className="stack-row">
                {group.items.map((item) => (
                  <ToolChip key={item} name={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="profile-block">
        <p className="pane-kicker">Campus</p>
        <div className="leadership-grid">
          {PORTFOLIO.leadership.map((item) => (
            <article key={item.title} className="mini-card">
              <h4>{item.title}</h4>
              <p className="mini-meta">{item.org}</p>
              <p className="mini-copy">{item.detail}</p>
              {item.links && (
                <p className="mini-links">
                  {item.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                      {l.label} ↗
                    </a>
                  ))}
                </p>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="profile-block">
        <p className="pane-kicker">Achievements</p>
        <ul className="detail-list ach-list">
          {PORTFOLIO.achievements.map((item) => (
            <li key={item.text}>
              <AchRow item={item} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function AchRow({ item }: { item: AchievementEntry }) {
  const inner = (
    <>
      <span className="ach-text">{item.text}</span>
      {item.image && (
        <span className="ach-peek" aria-hidden="true">
          <img src={item.image} alt="" loading="lazy" />
        </span>
      )}
    </>
  );
  return item.url ? (
    <a className="ach-row" href={item.url} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <span className="ach-row">{inner}</span>
  );
}
