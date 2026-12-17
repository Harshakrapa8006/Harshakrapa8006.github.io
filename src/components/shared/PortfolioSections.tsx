import { useState } from 'react';
import { PORTFOLIO, type ExperienceEntry, type ProjectEntry } from '../../data/portfolioData';

export function ProjectDetail({ project }: { project: ProjectEntry }) {
  const [omniTab, setOmniTab] = useState<'implemented' | 'proposed'>('implemented');
  const [zoomDiagram, setZoomDiagram] = useState(false);

  return (
    <article className="case-body">
      <div className="case-tags">
        <span className="tag tag-ink">{project.status}</span>
        <span className="tag">{project.timeline}</span>
      </div>
      <h3 className="case-title">{project.title}</h3>
      <p className="case-subtitle">{project.subtitle}</p>
      <blockquote className="case-hook">“{project.hook}”</blockquote>
      <p className="case-summary">{project.summary}</p>

      {(project.repoUrl || project.liveUrl) && (
        <div className="case-actions">
          {project.repoUrl && (
            <a className="btn-outline" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
              Source Repository ↗
            </a>
          )}
          {project.liveUrl && (
            <a className="btn-primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              Live Deployment ↗
            </a>
          )}
        </div>
      )}

      {project.diagramPath && (
        <div className="diagram-frame">
          <div className="diagram-head">
            <span>Architecture Schematic (Verified Stage 1 + Proposed Stage 2)</span>
            <button type="button" className="text-btn" onClick={() => setZoomDiagram((z) => !z)}>
              {zoomDiagram ? 'Fit width' : 'Inspect full scale'}
            </button>
          </div>
          <div className={`diagram-scroll ${zoomDiagram ? 'is-zoomed' : ''}`}>
            <img
              src={project.diagramPath}
              alt="OmniFlow privacy boundary and isolated MCP server architecture diagram"
              decoding="async"
            />
          </div>
        </div>
      )}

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
              Implemented (Stage 1 / v0.2)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={omniTab === 'proposed'}
              className={`boundary-tab ${omniTab === 'proposed' ? 'is-active' : ''}`}
              onClick={() => setOmniTab('proposed')}
            >
              Proposed &amp; Evolving (v2.0)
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
          <span key={tech} className="stack-chip">
            {tech}
          </span>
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
          <span key={tech} className="stack-chip">
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}

export function ProfileSummaryBlocks() {
  return (
    <>
      <div className="dossier-grid">
        <article className="mini-card">
          <p className="pane-kicker">Education</p>
          <h4>{PORTFOLIO.education.degree}</h4>
          <p className="mini-meta">{PORTFOLIO.education.institute}</p>
          <p className="edu-stats">
            <span>{PORTFOLIO.education.period}</span>
            <strong>CGPA {PORTFOLIO.education.cgpa}</strong>
          </p>
        </article>

        <article className="mini-card">
          <p className="pane-kicker">Achievements &amp; Certifications</p>
          <ul className="detail-list">
            {PORTFOLIO.achievements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </div>

      <div className="toolbox-grid">
        {PORTFOLIO.toolbox.map((group) => (
          <div key={group.group} className="toolbox-card">
            <h4>{group.group}</h4>
            <div className="stack-row">
              {group.items.map((item) => (
                <span key={item} className="stack-chip">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="leadership-grid">
        {PORTFOLIO.leadership.map((item) => (
          <article key={item.title} className="mini-card">
            <h4>{item.title}</h4>
            <p className="mini-meta">{item.org}</p>
            <p className="mini-copy">{item.detail}</p>
          </article>
        ))}
      </div>
    </>
  );
}
