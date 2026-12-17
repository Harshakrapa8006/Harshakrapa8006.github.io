import { useState, type FormEvent } from 'react';
import { PORTFOLIO } from '../../data/portfolioData';

interface ContactAppProps {
  onNotify: (msg: string) => void;
}

export function ContactApp({ onNotify }: ContactAppProps) {
  const [subject, setSubject] = useState('Hello from krapaharsha.me');
  const [body, setBody] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO.owner.email);
      onNotify(`Copied ${PORTFOLIO.owner.email}`);
    } catch {
      onNotify(PORTFOLIO.owner.email);
    }
  };

  const handleCompose = (e: FormEvent) => {
    e.preventDefault();
    const mailto = `mailto:${PORTFOLIO.owner.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    onNotify('Opening default mail client…');
  };

  return (
    <div className="os-scroll-pane">
      <header className="pane-header">
        <p className="pane-kicker">Leave a Note</p>
        <h2>Direct Contact</h2>
        <p className="pane-lead">
          Open to software engineering, applied AI/ML, and mobile/iOS product roles, as well as thoughtful technical conversations.
        </p>
      </header>

      <div className="contact-email-box">
        <div>
          <span className="mini-meta">Primary Email</span>
          <p className="email-address">{PORTFOLIO.owner.email}</p>
        </div>
        <div className="case-actions">
          <button type="button" className="btn-primary" onClick={handleCopyEmail}>
            Copy Email
          </button>
          <a
            className="btn-outline"
            href={`mailto:${PORTFOLIO.owner.email}`}
          >
            Open Mail App ↗
          </a>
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

      <form className="mailto-form" onSubmit={handleCompose}>
        <h3>Compose in your mail client</h3>
        <label className="field-label">
          <span>Subject</span>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />
        </label>
        <label className="field-label">
          <span>Message</span>
          <textarea
            rows={4}
            placeholder="Write a quick note about a role, system, or idea…"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
          />
        </label>
        <button type="submit" className="btn-outline">
          Draft in Mail Client ↗
        </button>
      </form>
    </div>
  );
}
