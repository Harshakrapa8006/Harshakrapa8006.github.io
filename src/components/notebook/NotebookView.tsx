import { useEffect, useState } from 'react';
import { PORTFOLIO } from '../../data/portfolioData';
import { NotebookDiagram } from './NotebookDiagrams';

interface NotebookViewProps {
  onBackToDesk?: () => void;
  onOpenEditorial?: () => void;
  onPageTurn?: () => void;
  embedded?: boolean;
}

export function NotebookView({
  onBackToDesk,
  onOpenEditorial,
  onPageTurn,
  embedded = false,
}: NotebookViewProps) {
  const [spreadIndex, setSpreadIndex] = useState(0);
  const spread = PORTFOLIO.notebookSpreads[spreadIndex];

  const selectSpread = (idx: number) => {
    setSpreadIndex(idx);
    onPageTurn?.();
  };

  useEffect(() => {
    if (embedded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setSpreadIndex((i) => Math.min(PORTFOLIO.notebookSpreads.length - 1, i + 1));
        onPageTurn?.();
      } else if (e.key === 'ArrowLeft') {
        setSpreadIndex((i) => Math.max(0, i - 1));
        onPageTurn?.();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [embedded, onPageTurn]);

  return (
    <section
      className={embedded ? 'notebook-embedded' : 'notebook-overlay'}
      aria-label="Field Notebook"
      onClick={
        embedded
          ? undefined
          : (e) => {
              if (e.target === e.currentTarget) onBackToDesk?.();
            }
      }
    >
      <div className="notebook-toolbar">
        <div className="notebook-tabs" role="tablist" aria-label="Notebook spreads">
          {PORTFOLIO.notebookSpreads.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === spreadIndex}
              className={`nb-tab ${idx === spreadIndex ? 'is-active' : ''}`}
              onClick={() => selectSpread(idx)}
            >
              <span className="nb-tab-idx">{item.index}</span>
              <span className="nb-tab-title">{item.dateTag.split('·')[1]?.trim() ?? item.title}</span>
            </button>
          ))}
        </div>

        {!embedded && (onOpenEditorial || onBackToDesk) && (
          <div className="notebook-actions">
            {onOpenEditorial && (
              <button type="button" className="nb-action-btn" onClick={onOpenEditorial}>
                Reader View
              </button>
            )}
            {onBackToDesk && (
              <button type="button" className="nb-back-btn" onClick={onBackToDesk}>
                &lt;- Back to Desk (Esc)
              </button>
            )}
          </div>
        )}
      </div>

      <div className="kraft-cover">
        <div key={spread.id} className="notebook-spread">
          {/* Left Ruled Page */}
          <article className="ruled-page ruled-page-left">
            <div className="page-header-row">
              <span className="ink-tag">{spread.dateTag}</span>
              <span className="ink-page-num">p. {spreadIndex * 2 + 1}</span>
            </div>
            <h2 className="ink-title">{spread.title}</h2>
            <p className="ink-subtitle">{spread.subtitle}</p>

            <h3 className="ink-subheading">{spread.leftPage.heading}</h3>
            <ul className="ink-list">
              {spread.leftPage.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>

            <p className="ink-margin-note">Note: {spread.leftPage.marginNote}</p>
          </article>

          <div className="notebook-crease" aria-hidden="true" />

          {/* Right Ruled Page */}
          <article className="ruled-page ruled-page-right">
            <div className="page-header-row">
              <span className="ink-tag">Sketches &amp; Architecture</span>
              <span className="ink-page-num">p. {spreadIndex * 2 + 2}</span>
            </div>
            <h3 className="ink-subheading">{spread.rightPage.heading}</h3>

            <div className="ink-diagram-box">
              <NotebookDiagram id={spread.rightPage.diagramId} />
              <p className="ink-caption">{spread.rightPage.caption}</p>
            </div>

            <blockquote className="ink-closing">“{spread.rightPage.closingThought}”</blockquote>
          </article>
        </div>
      </div>
    </section>
  );
}
