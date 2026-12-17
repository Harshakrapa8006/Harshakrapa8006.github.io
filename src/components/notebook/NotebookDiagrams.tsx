interface DiagramProps {
  id: 'omniflow-boundary' | 'handwriting-pipelines' | 'composition-cv';
}

export function NotebookDiagram({ id }: DiagramProps) {
  if (id === 'omniflow-boundary') {
    return (
      <svg
        className="ink-svg"
        viewBox="0 0 420 250"
        role="img"
        aria-label="Hand-sketched OmniFlow privacy boundary schematic"
      >
        <rect x="14" y="24" width="166" height="84" rx="4" fill="none" stroke="#1B4F9C" strokeWidth="1.8" />
        <text x="26" y="50" fill="#1B4F9C" fontSize="12" fontWeight="600" fontFamily="Cascadia Mono, IBM Plex Mono, monospace">
          MCP Data Vault
        </text>
        <text x="26" y="70" fill="#1B4F9C" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
          --network=none
        </text>
        <text x="26" y="88" fill="#1B4F9C" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
          FLAML + LR · Sealed test
        </text>

        <rect x="14" y="138" width="166" height="80" rx="4" fill="none" stroke="#1B4F9C" strokeWidth="1.8" />
        <text x="26" y="164" fill="#1B4F9C" fontSize="11.5" fontWeight="600" fontFamily="Cascadia Mono, IBM Plex Mono, monospace">
          Verifier + SHA-256
        </text>
        <text x="26" y="184" fill="#1B4F9C" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
          57/57 fail-closed checks
        </text>
        <text x="26" y="202" fill="#1B4F9C" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
          PHI scan + audit chain
        </text>

        <line x1="210" y1="14" x2="210" y2="234" stroke="#C8102E" strokeWidth="1.6" strokeDasharray="6 5" />
        <text x="218" y="28" fill="#C8102E" fontSize="10" fontWeight="600" fontFamily="Cascadia Mono, IBM Plex Mono, monospace">
          PRIVACY BOUNDARY (0 ROWS)
        </text>

        <rect x="242" y="78" width="162" height="96" rx="4" fill="none" stroke="#1B4F9C" strokeWidth="1.8" />
        <text x="254" y="106" fill="#1B4F9C" fontSize="12" fontWeight="600" fontFamily="Cascadia Mono, IBM Plex Mono, monospace">
          LLM Gateway
        </text>
        <text x="254" y="128" fill="#1B4F9C" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
          BoundaryModel JSON
        </text>
        <text x="254" y="146" fill="#1B4F9C" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
          schemas + aggregates
        </text>

        <path d="M180 62 L238 104" stroke="#1B4F9C" strokeWidth="1.6" fill="none" />
        <polygon points="238,104 229,102 233,95" fill="#1B4F9C" />
        <path d="M238 148 L180 176" stroke="#1B4F9C" strokeWidth="1.6" fill="none" />
        <polygon points="180,176 188,169 190,177" fill="#1B4F9C" />
      </svg>
    );
  }

  if (id === 'handwriting-pipelines') {
    return (
      <svg
        className="ink-svg"
        viewBox="0 0 420 250"
        role="img"
        aria-label="Comparison sketch between GradeAI Vision OCR and NEXO live stroke capture"
      >
        <text x="16" y="30" fill="#1B4F9C" fontSize="11.5" fontWeight="600" fontFamily="Cascadia Mono, IBM Plex Mono, monospace">
          A. Paper Scans (GradeAI)
        </text>
        <rect x="16" y="42" width="110" height="44" rx="4" fill="none" stroke="#1B4F9C" strokeWidth="1.7" />
        <text x="24" y="68" fill="#1B4F9C" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
          PDF -&gt; 2x JPG
        </text>

        <path d="M126 64 L154 64" stroke="#1B4F9C" strokeWidth="1.6" />
        <rect x="154" y="42" width="122" height="44" rx="4" fill="none" stroke="#1B4F9C" strokeWidth="1.7" />
        <text x="160" y="68" fill="#1B4F9C" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
          Llama 4 Scout
        </text>

        <path d="M276 64 L302 64" stroke="#1B4F9C" strokeWidth="1.6" />
        <rect x="302" y="42" width="102" height="44" rx="4" fill="none" stroke="#1B4F9C" strokeWidth="1.7" />
        <text x="310" y="68" fill="#1B4F9C" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
          FAISS Top-3
        </text>

        <line x1="16" y1="114" x2="404" y2="114" stroke="#1B4F9C" strokeWidth="1" strokeDasharray="4 4" />

        <text x="16" y="146" fill="#1B4F9C" fontSize="11.5" fontWeight="600" fontFamily="Cascadia Mono, IBM Plex Mono, monospace">
          B. Digital Ink (NEXO)
        </text>
        <rect x="16" y="158" width="110" height="52" rx="4" fill="none" stroke="#1B4F9C" strokeWidth="1.7" />
        <text x="24" y="182" fill="#1B4F9C" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          BLE Pen Strokes
        </text>
        <text x="24" y="198" fill="#1B4F9C" fontSize="9.5" fontFamily="Cascadia Mono, IBM Plex Mono, monospace">
          (x, y, pressure)
        </text>

        <path d="M126 184 L154 184" stroke="#1B4F9C" strokeWidth="1.6" />
        <rect x="154" y="158" width="122" height="52" rx="4" fill="none" stroke="#1B4F9C" strokeWidth="1.7" />
        <text x="162" y="182" fill="#1B4F9C" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          Skia + On-Dev
        </text>
        <text x="162" y="198" fill="#1B4F9C" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          ML Kit OCR
        </text>

        <path d="M276 184 L302 184" stroke="#1B4F9C" strokeWidth="1.6" />
        <rect x="302" y="158" width="102" height="52" rx="4" fill="none" stroke="#1B4F9C" strokeWidth="1.7" />
        <text x="310" y="182" fill="#1B4F9C" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          Owner-scoped
        </text>
        <text x="310" y="198" fill="#1B4F9C" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          pgvector RAG
        </text>
      </svg>
    );
  }

  return (
    <svg
      className="ink-svg"
      viewBox="0 0 420 250"
      role="img"
      aria-label="Viewfinder rule-of-thirds and framing balance sketch"
    >
      <rect x="46" y="24" width="248" height="168" rx="4" fill="none" stroke="#1B4F9C" strokeWidth="2" />
      <line x1="128" y1="24" x2="128" y2="192" stroke="#1B4F9C" strokeWidth="1.1" strokeDasharray="4 4" />
      <line x1="212" y1="24" x2="212" y2="192" stroke="#1B4F9C" strokeWidth="1.1" strokeDasharray="4 4" />
      <line x1="46" y1="80" x2="294" y2="80" stroke="#1B4F9C" strokeWidth="1.1" strokeDasharray="4 4" />
      <line x1="46" y1="136" x2="294" y2="136" stroke="#1B4F9C" strokeWidth="1.1" strokeDasharray="4 4" />

      {/* Horizon line & subject anchor */}
      <line x1="46" y1="134" x2="294" y2="128" stroke="#C8102E" strokeWidth="1.3" />
      <circle cx="212" cy="80" r="18" fill="none" stroke="#1B4F9C" strokeWidth="2" />
      <circle cx="212" cy="80" r="4" fill="#1B4F9C" />

      {/* Nudge arrow */}
      <path d="M212 108 L212 152" stroke="#1B4F9C" strokeWidth="1.4" />
      <text x="304" y="64" fill="#1B4F9C" fontSize="10.5" fontFamily="Cascadia Mono, IBM Plex Mono, monospace">
        1. Horizon tilt
      </text>
      <text x="304" y="92" fill="#1B4F9C" fontSize="10.5" fontFamily="Cascadia Mono, IBM Plex Mono, monospace">
        2. Subject mass
      </text>
      <text x="304" y="120" fill="#1B4F9C" fontSize="10.5" fontFamily="Cascadia Mono, IBM Plex Mono, monospace">
        3. Edge bleed
      </text>
      <text x="304" y="148" fill="#1B4F9C" fontSize="10.5" fontFamily="Cascadia Mono, IBM Plex Mono, monospace">
        4. Negative space
      </text>

      <text x="46" y="218" fill="#1B4F9C" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
        Target: real-time framing cues, zero clutter
      </text>
    </svg>
  );
}
