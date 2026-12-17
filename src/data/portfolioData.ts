export interface ProjectEntry {
  id: string;
  title: string;
  subtitle: string;
  status: string;
  timeline: string;
  hook: string;
  summary: string;
  repoUrl?: string;
  liveUrl?: string;
  diagramPath?: string;
  stack: string[];
  sections: {
    heading: string;
    items: string[];
  }[];
  implementedVsProposed?: {
    implemented: string[];
    proposed: string[];
  };
}

export interface ExperienceEntry {
  id: string;
  organization: string;
  product?: string;
  role: string;
  period: string;
  summary: string;
  contributions: string[];
  clientNote?: string;
  stack: string[];
}

export interface NotebookSpread {
  id: string;
  index: string;
  dateTag: string;
  title: string;
  subtitle: string;
  leftPage: {
    heading: string;
    bullets: string[];
    marginNote: string;
  };
  rightPage: {
    heading: string;
    diagramId: 'omniflow-boundary' | 'handwriting-pipelines' | 'composition-cv';
    caption: string;
    closingThought: string;
  };
}

export const PORTFOLIO = {
  owner: {
    name: 'Krapa Harsha Vardhan',
    shortName: 'Harsha',
    monogram: 'HK',
    roleLine: 'Software, Applied AI & Systems Engineering',
    location: 'Hyderabad, India',
    domain: 'krapaharsha.me',
    email: 'harshavardhan.krapa@gmail.com',
    cvPath: '/Krapa_Harsha_Vardhan_CV.pdf',
    links: [
      { label: 'GitHub', href: 'https://github.com/Harshakrapa8006' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/krapa-harsha-vardhan/' },
      { label: 'Codolio', href: 'https://codolio.com/profile/harsha_8006' },
      {
        label: 'GeeksforGeeks',
        href: 'https://www.geeksforgeeks.org/profile/harshavardg6yh?tab=activity',
      },
    ],
  },

  about: {
    headline: 'Still building. Still curious.',
    paragraphs: [
      "I'm a software engineer who tends to get curious about things that are a little more complicated than they first appear.",
      'Somewhere between building products, exploring AI systems, and getting lost in architecture diagrams, I found that I enjoy the process of turning an interesting idea into something that actually works.',
      'I work across software engineering, applied AI, and systems research—from fail-closed privacy boundaries and retrieval pipelines to cross-platform mobile interfaces—with a growing pull toward native iOS development and computer vision.',
      "This quiet corner of the internet is where I keep some of the things I've built, the problems I've explored, and a few ideas still sitting open on my desk.",
    ],
    atAGlance: [
      {
        label: 'Education',
        value: 'B.Tech in CSE (Data Science) · CR Rao AIMSCS, Hyderabad (2023 – 2027)',
      },
      {
        label: 'Academic Standing',
        value: 'CGPA 9.34 / 10.0 · Institute Rank 2 on GeeksforGeeks',
      },
      {
        label: 'Current Roles',
        value: 'SWE Intern @ IQI Innovations (NEXO) · Software Dev Intern @ Flowtiq',
      },
      {
        label: 'Focus Areas',
        value: 'Privacy-preserving AI, hybrid RAG, full-stack & mobile / native iOS systems',
      },
    ],
  },

  education: {
    degree: 'B.Tech in Computer Science & Engineering (Data Science)',
    institute: 'CR Rao AIMSCS, Hyderabad',
    period: '2023 – 2027',
    cgpa: '9.34 / 10.0',
  },

  toolbox: [
    {
      group: 'Languages',
      items: ['Python', 'TypeScript', 'Java', 'C', 'SQL'],
    },
    {
      group: 'Applied AI & Retrieval',
      items: ['PyTorch', 'DINOv2', 'OpenCV', 'FAISS', 'pgvector', 'LangChain', 'Hugging Face', 'Groq / Gemini'],
    },
    {
      group: 'Product & Systems',
      items: ['FastAPI', 'Next.js', 'React', 'React Native (Expo)', 'Streamlit', 'Gradio', 'MySQL', 'Docker'],
    },
    {
      group: 'Exploring Next',
      items: ['Native iOS Development', 'Composition-Aware CV', 'Fintech Systems'],
    },
  ],

  leadership: [
    {
      title: 'Executive Member (Core Team), Programming Club',
      org: 'CR Rao AIMSCS · 2023 – Present',
      detail:
        'Built and shipped the VARCHAS 2026 championship site, organized Udbhav 2026 (2-day hackathon) and TechFest 2025 ideathon, and coordinated 100 Days of Code for 200+ participants.',
    },
    {
      title: 'Class Representative & Planning Committee',
      org: 'CR Rao AIMSCS · 2023 – Present',
      detail:
        'Academic coordination between faculty and students alongside organizing Maths & Computing Club contests and Annual Sports Fest 2024 & 2025 (300+ participants).',
    },
  ],

  achievements: [
    'Institute Rank 2 — GeeksforGeeks Coding Platform',
    'Introduction to Generative AI — Google Cloud Skills Boost (2024)',
    'Google AI Essentials — Coursera (2024)',
    'Python Certification — HackerRank (2024)',
    'Merit Awards — NSO, SIMO & SISO Olympiads',
  ],

  experience: [
    {
      id: 'iqi-nexo',
      organization: 'IQI Innovations',
      product: 'NEXO',
      role: 'Software Engineering Intern',
      period: 'July 2026 – Present',
      summary:
        'Building core learning and knowledge workflows on NEXO, an AI-powered educational technology platform designed to turn textbooks and study material into structured, verifiable learning experiences.',
      contributions: [
        'Worked on the Master It learning workflow, connecting structured curriculum concepts with student practice loops.',
        'Contributed to upstream data ingestion pipelines turning educational source material into indexed, curriculum-scoped chunks.',
        'Worked across the fail-closed RAG pipeline (FastAPI, single PostgreSQL + pgvector store, hybrid vector/keyword search, RRF & reranking) that grounds answers in textbook scope.',
        'Built React Native (Expo) mobile interfaces and UI/UX flows—with native iOS development lined up next as NEXO evolves.',
      ],
      stack: ['FastAPI', 'PostgreSQL + pgvector', 'Hybrid RAG', 'Next.js', 'React Native (Expo)', 'UI/UX'],
    },
    {
      id: 'flowtiq',
      organization: 'Flowtiq India Private Limited',
      product: 'Ed-Tech Platform & Client POS Systems',
      role: 'Software Development Intern',
      period: 'March 2026 – Present',
      summary:
        'Early product and systems engineering internship spanning Flowtiq’s educational technology platform and commercial POS work for café-chain client La Caffeine.',
      clientNote:
        'La Caffeine is a client engagement under Flowtiq—focused on operational café counter workflows rather than a standalone personal project.',
      contributions: [
        'Took part in early system-design discussions and architecture reviews to keep iterative feature work maintainable.',
        'Shipped end-to-end web and cross-platform Expo mobile features in close collaboration with product and engineering teams.',
        'Contributed to ed-tech learning product workflows alongside operational POS requirements tailored for La Caffeine.',
        'Engineered prompts and integrated LLM capabilities into practical, user-facing workflows.',
      ],
      stack: ['React Native (Expo)', 'Web Applications', 'System Design', 'LLM Integration', 'Product Workflows'],
    },
  ] satisfies ExperienceEntry[],

  projects: [
    {
      id: 'omniflow',
      title: 'OmniFlow',
      subtitle: 'Privacy-Preserving Agentic Analytics & AutoML',
      status: 'Stage 1 Complete · v2.0 Evolving',
      timeline: '2026',
      hook: 'What if you could ask your data a plain-language question, get an audit-verified answer, and never send a single raw row to an LLM?',
      summary:
        'An on-premises agentic AutoML architecture where language models plan and narrate using strictly typed aggregate metadata, while deterministic code inside isolated MCP subprocesses authorizes, splits, trains, and fails closed on every release check.',
      repoUrl: 'https://github.com/tanmaysai9/omniflow-system',
      diagramPath: '/assets/omniflow-architecture-v6.png',
      stack: ['Python', 'MCP (stdio)', 'Pydantic BoundaryModel', 'FLAML AutoML', 'Hybrid RAG', 'Cerbos / OIDC (v2)', 'SHA-256 Audit Log'],
      implementedVsProposed: {
        implemented: [
          'Isolated Data Server: per-run MCP subprocess (--network=none, stripped env secrets, ephemeral scratch purged post-run).',
          'Frozen Pydantic BoundaryModel (extra="forbid") + synchronous pre-flight PHI/PII scan before any outbound LLM call.',
          'Deterministic Guardrail pinning user parameters, FLAML AutoML paired with a mandatory logistic-regression baseline, and a sealed once-only test split.',
          'Fail-closed release verification (57/57 & 54/54 checks on clinical proof-of-concept benchmarks: 0.886 & 0.906 sealed AUROC) + SHA-256 hash-chained SQLite audit trail.',
          'Reviewed 82-note Healthcare (0.963 Recall@5) and 82-note Finance (1.00 Recall@5) knowledge packs after fixing duplicate tail-chunking and query crowding.',
        ],
        proposed: [
          '4-step Intelligent Domain-Aware MCP Broker (hard pin -> column ontology match -> ambiguity gate -> cross-domain split).',
          'Enterprise B2B ingress with OIDC JWT verification and Cerbos PDP pre-LLM table pruning + compiled SQL WHERE / column masks.',
          'Active executable policy.toml + SHA-256 plan_hash locking across multi-domain servers and a non-row-joining Results Combiner.',
        ],
      },
      sections: [
        {
          heading: 'Why the boundary matters',
          items: [
            'Most LLM data assistants either upload sensitive CSVs outside the organization or let unchecked model prose invent metrics.',
            'OmniFlow treats the LLM strictly as a planner and narrator over sanitized schemas and recomputed aggregates—never as a compute engine or data viewer.',
          ],
        },
      ],
    },
    {
      id: 'gradeai',
      title: 'RAG-Based Augmented Grading System',
      subtitle: 'Handwritten Answer OCR + Rubric-Grounded Evaluation (GradeAI)',
      status: 'Shipped v1',
      timeline: 'January 2026',
      hook: 'Giving subjective handwritten answers a little more rubric context before giving them a score.',
      summary:
        'An applied multi-stage evaluation pipeline that transcribes scanned handwritten exam scripts with vision models, indexes model answer keys in FAISS, and generates question-wise marks and audit-ready Excel workbooks.',
      repoUrl: 'https://github.com/Harshakrapa8006/RAG-based-Augmented-Grading-System',
      stack: ['Llama 4 Scout Vision', 'GPT-OSS-120B', 'FAISS', 'all-MiniLM-L6-v2', 'Poppler + PyMuPDF', 'Streamlit'],
      sections: [
        {
          heading: 'Pipeline Architecture',
          items: [
            'Dual PDF rasterizer using Poppler (pdf2image) with automatic PyMuPDF (fitz) 2x fallback when Poppler binaries are unavailable.',
            'Llama 4 Scout Vision (17B-16E, temperature 0.0) transcribes question papers, answer keys, and messy handwritten student sheets verbatim without silently "correcting" student errors.',
            'GPT-OSS-120B parses raw OCR into normalized JSON schemas with resilient multi-key payload extraction.',
            'FAISS semantic retrieval (all-MiniLM-L6-v2, 300-word chunks with 50-word overlap, top-3 matches) anchors rubric evaluation in the exact answer-key context.',
            'Batch PDF workflow exports question-level scores, constructive feedback, and retrieval logs to Excel.',
          ],
        },
      ],
    },
    {
      id: 'varchas-26',
      title: 'VARCHAS 2026',
      subtitle: 'Official Annual Technical Championship Platform',
      status: 'Deployed & Live',
      timeline: '2026',
      hook: 'Seven events, twelve teams, one season-long leaderboard—shipped cleanly for the Programming Club.',
      summary:
        'Designed, built, and deployed the official championship web platform for VARCHAS 2026 at CR Rao AIMSCS, pairing fast static public routes with a fail-closed committee scoring console.',
      liveUrl: 'https://varchas-26.vercel.app',
      repoUrl: 'https://github.com/Harshakrapa8006/VARCHAS-PC-CRRAO',
      stack: ['Next.js 15', 'TypeScript', 'Tailwind CSS v4', 'Framer Motion', 'Node Crypto (scrypt + HMAC)'],
      sections: [
        {
          heading: 'Engineering & Delivery',
          items: [
            'Static-generated public routes (/, /leaderboard, /teams, /events/[slug], /rules, /about) tuned for instant campus access during event days.',
            'Authenticated /admin console built directly on Node’s native crypto module (scrypt salted hashes + HMAC-signed session cookies) with fail-closed startup checks.',
            'Event scoring writes trigger targeted revalidatePath() updates so live standings refresh without manual rebuilds.',
          ],
        },
      ],
    },
    {
      id: 'fastag',
      title: 'FASTag Vehicle Classification & Gantry Pipeline',
      subtitle: 'Two-Head DINOv2 Vision Transformer + Multi-Frame Tracking',
      status: 'Ongoing',
      timeline: '2026',
      hook: 'Teaching a Vision Transformer to tell toll vehicle classes apart across live gantry frames without leaking training splits.',
      summary:
        'A computer vision pipeline mapping five gantry vehicle types onto NETC FASTag toll classes alongside vehicle color recognition, tracking, confidence-gated human review, and ONNX export.',
      stack: ['PyTorch', 'DINOv2 (ViT-B/14 + LoRA)', 'ByteTrack', 'OpenCV', 'Gradio', 'ONNX'],
      sections: [
        {
          heading: 'Key Engineering Decisions',
          items: [
            'Sequential two-head architecture sharing one DINOv2 backbone: vehicle-type head trains first, then the color head trains with the backbone frozen so type accuracy cannot regress under disjoint labels.',
            'Manifest splits deduplicated by vehicle identity, car model, and camera view so evaluation stays leak-free.',
            'Gantry video stage combines detection, ByteTrack ID tracking, sharp best-frame scoring, multi-frame prediction aggregation, Gradio manual-review queues, and ONNX export.',
          ],
        },
      ],
    },
  ] satisfies ProjectEntry[],

  notebookSpreads: [
    {
      id: 'spread-omniflow',
      index: '01 / 03',
      dateTag: 'Architecture · OmniFlow',
      title: 'Never trust an LLM with raw rows (or unchecked math)',
      subtitle: 'Notes on why the privacy boundary and deterministic verifier do the real work.',
      leftPage: {
        heading: 'Boundary notes',
        bullets: [
          '1. Policy before prompts: Cerbos PDP / owner checks prune unauthorized tables before an LLM even hears the question.',
          '2. MCP subprocess isolation (--network=none) keeps raw records off the network; outbound payloads are frozen Pydantic BoundaryModels.',
          '3. Multi-retrieval beats single-vector RAG: executable rules (policy.toml) + exact column ontology matches + hybrid BM25/vector RRF.',
          '4. Sealed test split scored once; deterministic verifier cross-checks every prose number back to recomputed aggregates.',
        ],
        marginNote: 'Drafting v2 broker flow — keep plan_hash immutable once Guardrail locks.',
      },
      rightPage: {
        heading: 'Trust boundary schematic',
        diagramId: 'omniflow-boundary',
        caption: 'Fig 1 — Only sanitized schemas & aggregate metrics cross right.',
        closingThought: 'The hardest part isn’t prompting—it’s designing the walls around the prompt.',
      },
    },
    {
      id: 'spread-handwriting',
      index: '02 / 03',
      dateTag: 'Observation · Handwriting & Ink',
      title: 'Two completely different worlds of handwritten text',
      subtitle: 'What broke when moving from scanned answer sheets (GradeAI) to live stylus ink (NEXO).',
      leftPage: {
        heading: 'Scanned pages vs. live strokes',
        bullets: [
          'On paper (GradeAI): you only get flat pixels. Vision models like Llama 4 Scout work well when instructed NOT to clean up or fix student mistakes—paired with Poppler + PyMuPDF fallback so rendering never stalls.',
          'On a digital pad (NEXO): pixels throw away pressure & stroke order. Decoding raw BLE frames onto Skia and running on-device ML Kit turns ink into searchable DocumentChunk records right on the phone.',
          'Fail-closed rule from NEXO: if a synced ink page arrives without a valid reading, keep it out of the index instead of fabricating OCR.',
        ],
        marginNote: 'Same goal ("understand handwriting"), opposite data contracts.',
      },
      rightPage: {
        heading: 'Pixels vs. Stroke vectors',
        diagramId: 'handwriting-pipelines',
        caption: 'Fig 2 — GradeAI raster pipeline vs. NEXO stroke-to-index flow.',
        closingThought: 'Always match the retrieval pipeline to the physical medium you capture from.',
      },
    },
    {
      id: 'spread-workbench',
      index: '03 / 03',
      dateTag: 'Workbench · Next Explorations',
      title: 'Composition-aware photography & native iOS craft',
      subtitle: 'Open engineering threads and questions I am exploring right now.',
      leftPage: {
        heading: 'Open threads',
        bullets: [
          'Composition-aware photography CV: instead of editing a photo after it is taken, evaluate framing cues live—horizon tilt, subject balance, negative space, leading lines—and nudge composition gently.',
          'Native iOS development: after shipping cross-platform flows in React Native / Expo, moving closer to Apple’s native stack (Swift / Metal / CoreML) for NEXO and camera-driven tooling.',
          'Fintech systems curiosity: clean ledgers, idempotent state machines, and deterministic auditability share a lot of DNA with OmniFlow.',
        ],
        marginNote: 'Test edge latency on-device before trusting any CV model.',
      },
      rightPage: {
        heading: 'Viewfinder geometry notes',
        diagramId: 'composition-cv',
        caption: 'Fig 3 — Real-time subject weight + rule-of-thirds balance check.',
        closingThought: 'Good software—like good framing—knows what to leave out.',
      },
    },
  ] satisfies NotebookSpread[],
} as const;
