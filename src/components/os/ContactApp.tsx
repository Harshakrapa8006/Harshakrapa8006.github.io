import { PORTFOLIO } from '../../data/portfolioData';

interface ContactAppProps {
  onNotify: (msg: string) => void;
}

export function ContactApp({ onNotify }: ContactAppProps) {
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO.owner.email);
      onNotify(`Copied ${PORTFOLIO.owner.email}`);
    } catch {
      onNotify(PORTFOLIO.owner.email);
    }
  };

  return (
    <div className="os-scroll-pane">
      <header className="pane-header">
        <p className="pane-kicker">Leave a Note</p>
        <h2>Say hello</h2>
        <p className="pane-lead">
          Open to software engineering, applied AI and mobile/iOS roles, and always up for a good technical conversation.
        </p>
      </header>

      <div className="contact-email-box">
        <div>
          <span className="mini-meta">Email</span>
          <p className="email-address">{PORTFOLIO.owner.email}</p>
        </div>
        <div className="case-actions">
          <button type="button" className="btn-primary" onClick={handleCopyEmail}>
            Copy email
          </button>
          <a className="btn-outline" href={`mailto:${PORTFOLIO.owner.email}?subject=Hello%20from%20krapaharsha.me`}>
            Write to me ↗
          </a>
        </div>
      </div>

      <div className="links-grid">
        {PORTFOLIO.owner.links.map((link) => (
          <a key={link.label} className="social-tile" href={link.href} target="_blank" rel="noopener noreferrer">
            <span>{link.label}</span>
            <span>↗</span>
          </a>
        ))}
      </div>
    </div>
  );
}
