export interface ProjectEntry {
  id: string;
  title: string;
  subtitle: string;
  status: string;
  timeline: string;
  summary: string;
  /** What I personally did. Omit to hide the line. */
  myPart?: string;
  /** Why it made the cut; rendered in handwriting. */
  why: string;
  repoUrl?: string;
  liveUrl?: string;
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

export interface LeadershipEntry {
  title: string;
  org: string;
  detail: string;
  links?: { label: string; href: string }[];
}

export interface AchievementEntry {
  text: string;
  /** Verification link, opened on click. */
  url?: string;
  /** Preview image shown on hover. */
  image?: string;
}

export interface ToolNote {
  /** What the tool is, one clause. */
  what: string;
  /** Where I actually use it. */
  use: string;
}

const DISCIPLINE_QUOTE =
  'The curse of discipline is that every day looks the same, but the curse of indiscipline is that every year looks the same.';

export const PORTFOLIO = {
  owner: {
    name: 'Krapa Harsha Vardhan',
    shortName: 'Harsha',
    monogram: 'HK',
    roleLine: 'Software & Applied AI Engineer',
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

  // Handwritten on the cork board's sticky notes, in order: board (large), board (small).
  deskNotes: [
    DISCIPLINE_QUOTE,
    'fail closed.',
  ],

  about: {
    headline: 'Still building. Still curious.',
    intro:
      "I'm a software engineer who tends to get curious about things that are a little more complicated than they first appear. Somewhere between building products, exploring AI systems and getting lost in architecture diagrams, I found that I enjoy turning an interesting idea into something that actually works.",
    sections: [
      {
        heading: 'What I work on',
        paragraphs: [
          'I work across software engineering, applied AI and systems research, from fail-closed privacy boundaries and retrieval pipelines to cross-platform mobile apps, with a growing pull toward native iOS and computer vision.',
          "Right now that means studying Data Science at CR Rao AIMSCS in Hyderabad, and interning at IQI Innovations on NEXO and at Flowtiq.",
        ],
      },
      {
        heading: 'How things should feel',
        paragraphs: [
          "I care a lot about how things feel. I'm the person who notices how an iOS sheet settles into place, or the extra frames nobody asked for that make a transition feel right. Apple's obsession with that level of detail, and Steve Jobs' stubbornness about it, is a big part of why I care how something feels, not just whether it works.",
        ],
      },
      {
        heading: 'Off the keyboard',
        paragraphs: [
          "On campus I've been on the core team of the Programming Club (the VARCHAS site came out of that) and the Maths & Computing Club, and I've been the sports club's design-and-planning person from day one.",
          "I used to play basketball properly. These days it's the occasional game, played mostly for fun and only slightly for the score. Somewhere along the way there was also an Institute Rank 2 on GeeksforGeeks and a few olympiad merit awards from school.",
        ],
      },
    ],
    // Quotes for the "Lines I like" section. Add one object per line; author is optional.
    linesILike: [{ text: DISCIPLINE_QUOTE, author: 'Hemant Mohapatra' }],    closing:
      "This quiet corner of the internet is where I keep some of the things I've built, the problems I've explored, and a few ideas still stuck to my monitor. Have a look around; most things on the desk click.",
    atAGlance: [
      { label: 'Studying', value: 'B.Tech CSE (Data Science) · CR Rao AIMSCS · 2023 – 2027 · CGPA 9.34' },
      { label: 'Now', value: 'Intern at IQI Innovations (NEXO) and Flowtiq' },
      { label: 'Into', value: 'Privacy-preserving AI, retrieval, mobile, native iOS next' },
    ],
  },

  education: {
    degree: 'B.Tech in Computer Science & Engineering (Data Science)',
    institute: 'CR Rao AIMSCS, Hyderabad',
    period: '2023 – 2027',
    cgpa: '9.34 / 10.0',
    cgpaNote: 'hard work, mostly the scheduled kind',
  },

  toolbox: [
    {
      group: 'Languages',
      items: ['Python', 'TypeScript', 'Java', 'C', 'SQL'],
    },
    {
      group: 'Applied AI & Retrieval',
      items: ['PyTorch', 'FAISS', 'pgvector', 'LangChain', 'Hugging Face', 'Groq / Gemini'],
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

  // Hover or tap a tool chip to see this. Keyed by the exact chip text.
  toolNotes: {    Python: {
      what: 'The language that owns the AI ecosystem.',
      use: 'Runs OmniFlow end to end, orchestrator to audit chain.',
    },
    TypeScript: {
      what: 'JavaScript with types that catch mistakes before runtime.',
      use: 'This portfolio and the VARCHAS console are typed throughout.',
    },
    Java: {
      what: 'The classic class-based language for long-running systems.',
      use: 'My DSA and OOP grounding.',
    },
    C: {
      what: 'No runtime, no excuses. The machine as it is.',
      use: 'Where I learned memory, pointers and what a program costs.',
    },
    SQL: {
      what: 'The 50-year-old language databases still answer to.',
      use: 'Schemas and queries across MySQL and Postgres work.',
    },
    PyTorch: {
      what: 'The framework most ML research is written in.',
      use: 'Training and fine-tuning runs, exported for inference.',
    },
    FAISS: {
      what: 'Vector similarity search at scale.',
      use: 'GradeAI indexes answer keys so every score is grounded.',
    },
    pgvector: {
      what: 'Embedding search inside Postgres itself.',
      use: 'NEXO stores and queries vectors next to the rows.',
    },
    LangChain: {
      what: 'Wiring kit for LLM pipelines: retrieval, tools, chains.',
      use: 'RAG ingestion and retrieval experiments.',
    },
    'Hugging Face': {
      what: 'The model hub and transformers library everything stands on.',
      use: 'Model downloads and inference pipelines.',
    },
    'Groq / Gemini': {
      what: 'Hosted LLM APIs: Groq for raw speed, Gemini for multimodal.',
      use: 'The language layer in my retrieval projects.',
    },
    FastAPI: {
      what: 'Python web framework where type hints become validation.',
      use: 'NEXO backend services.',
    },
    'Next.js': {
      what: 'React with server rendering, routing and caching built in.',
      use: 'VARCHAS 2026, statically generated for event-day traffic.',
    },
    React: {
      what: 'UI as components. Describe the screen, reconcile the DOM.',
      use: 'This site, including the OS you are reading this in.',
    },
    'React Native (Expo)': {
      what: 'React that renders real native views on iOS and Android.',
      use: 'NEXO and Flowtiq apps from one codebase.',
    },
    Streamlit: {
      what: 'A Python script becomes a shareable web app.',
      use: 'GradeAI’s interface.',
    },
    Gradio: {
      what: 'Fast demo UIs for models.',
      use: 'Prototypes and review queues.',
    },
    MySQL: {
      what: 'The relational database everyone starts with.',
      use: 'Coursework and club data.',
    },
    Docker: {
      what: 'Ships the app and its environment together.',
      use: 'Reproducible services across machines.',
    },
    MCP: {
      what: 'Model Context Protocol: the standard way models call tools safely.',
      use: 'OmniFlow runs data work in an isolated MCP subprocess.',
    },
    Pydantic: {
      what: 'Data validation straight from Python type hints.',
      use: 'OmniFlow’s closed LLM-call schemas.',
    },
    FLAML: {
      what: 'Lightweight AutoML that finds a strong, cheap model fast.',
      use: 'OmniFlow’s baseline and candidate training.',
    },
    'Llama 4 Scout (vision)': {
      what: 'Open-weights multimodal LLM that reads images.',
      use: 'GradeAI’s verbatim transcription at temperature 0.',
    },
    'GPT-OSS-120B': {
      what: 'Open-weights 120B language model.',
      use: 'Turns raw OCR into structured question JSON.',
    },
    'all-MiniLM-L6-v2': {
      what: 'Small, fast sentence-embedding model.',
      use: 'Embeds GradeAI’s answer keys for retrieval.',
    },
    'Poppler / PyMuPDF': {
      what: 'PDF rendering libraries: pages to pixels.',
      use: 'Rasterises exam scripts before OCR.',
    },
    'Tailwind CSS v4': {
      what: 'Utility-first CSS without leaving the markup.',
      use: 'VARCHAS 2026 styling.',
    },
    'Framer Motion': {
      what: 'Declarative React animation with springs.',
      use: 'VARCHAS 2026 motion.',
    },
  } as Record<string, ToolNote>,

  leadership: [
    {
      title: 'Executive Member (Core Team), Programming Club',
      org: 'CR Rao AIMSCS · 2023 – Present',
      detail:
        'Built and shipped the VARCHAS 2026 championship site, organised Udbhav 2026 (a 2-day hackathon) and the TechFest 2025 ideathon, and coordinated 100 Days of Code for 200+ participants.',
      links: [
        { label: 'Instagram', href: 'https://www.instagram.com/programmingclub_aimscs/' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/company/programming-club-crraoaimscs/home/' },
      ],
    },
    {
      title: 'Core Member, Maths & Computing Club',
      org: 'CR Rao AIMSCS · 2023 – Present',
      detail: 'Organising the club’s contests.',
    },
    {
      title: 'Design & Planning, Sports Club',
      org: 'CR Rao AIMSCS · 2023 – Present',
      detail: 'The creative side from the start: designs, plus much of the planning behind the Annual Sports Fest 2024 and 2025 (300+ participants).',
    },
    {
      title: 'Class Representative',
      org: 'CR Rao AIMSCS · 2023 – Present',
      detail: 'Coordination between faculty and students.',
    },
  ] satisfies LeadershipEntry[],

  achievements: [
    {
      text: 'Institute Rank 2 — GeeksforGeeks Coding Platform',
      url: 'https://www.geeksforgeeks.org/profile/harshavardg6yh?tab=activity',
      image: '/certs/gfg-rank.png',
    },
    {
      text: 'Introduction to Generative AI — Google Cloud Skills Boost (2024)',
      url: 'https://www.skills.google/public_profiles/40337065-161e-40cd-84ae-500252e79473/badges/9572092',
      image: '/certs/google-genai-badge.png',
    },
    {
      text: 'Google AI Essentials — Coursera (2024)',
      url: 'https://www.coursera.org/account/accomplishments/verify/6J9QE1UF0CAI',
      image: '/certs/coursera-ai-essentials.png',
    },
    {
      text: 'Python Certification — HackerRank (2024)',
      image: '/certs/hackerrank-python.png',
    },
    {
      text: 'Merit Awards — NSO, SIMO & SISO Olympiads',
    },
  ] satisfies AchievementEntry[],

  experience: [
    {
      id: 'iqi-nexo',
      organization: 'IQI Innovations',
      product: 'NEXO',
      role: 'Software Engineering Intern',
      period: 'July 2026 – Present',
      summary:
        'NEXO is an AI learning platform built around hardware: students keep writing by hand, on paper, and NEXO turns those handwritten notes into structured, searchable study material and practice.',
      contributions: [
        'Hardware integration: getting handwriting from the writing device into the app as searchable notes',
        'Curriculum-scoped retrieval (RAG) over textbook content',
        'Ingestion: turning source material into indexed, curriculum-tagged chunks',
        'The "Master It" practice workflow',
        'React Native (Expo) screens and UI/UX, with native iOS next',
      ],
      stack: ['FastAPI', 'PostgreSQL + pgvector', 'Hybrid search', 'Next.js', 'React Native (Expo)'],
    },
    {
      id: 'flowtiq',
      organization: 'Flowtiq India',
      product: 'Ed-tech & POS',
      role: 'Software Development Intern',
      period: 'March 2026 – Present',
      summary: "Product engineering across Flowtiq's ed-tech platform and a point-of-sale system for café-chain client La Caffeine.",
      contributions: [
        'End-to-end features across web and cross-platform Expo apps',
        'LLM features: prompt design and integration into user-facing flows',
        'System-design discussions and architecture reviews',
      ],
      stack: ['React Native (Expo)', 'Web apps', 'LLM integration', 'System design'],
    },
  ] satisfies ExperienceEntry[],

  projects: [
    {
      id: 'omniflow',
      title: 'OmniFlow',
      subtitle: 'Privacy-preserving agentic analytics & AutoML',
      status: 'Stage 1 built · v2 in design',
      timeline: 'Sep 2026 – now',
      summary:
        'Ask a dataset a question in plain language and get an audited answer, without a single raw row reaching the LLM. The model only plans and narrates over schemas and aggregates; deterministic code trains, verifies and logs every result to a hash-chained audit trail.',
      myPart:
        'Architecture and system design, including the v2 direction; the healthcare and finance knowledge packs and the retrieval-quality fixes; the web UI and most of the docs.',
      why: "The hardest part wasn't prompting. It was designing the walls around the prompt.",
      stack: ['Python', 'MCP', 'Pydantic', 'FLAML', 'Hybrid RAG', 'SQLite audit chain'],
      implementedVsProposed: {
        implemented: [
          'The LLM never sees a raw row. It plans and narrates over schemas and aggregates; plain code does the actual work.',
          'One gateway for every LLM call: a closed Pydantic schema and a PHI/PII scan before anything leaves.',
          'Data lives and models train inside an isolated MCP subprocess, away from the orchestrator.',
          'Every model is checked against a simple baseline, and the test split is sealed and used exactly once.',
          'Results ship only if every release check passes, and each run is written to a tamper-evident, hash-chained audit log.',
          'Reviewed healthcare and finance knowledge packs ground the plan in domain rules.',
        ],
        proposed: [
          'Serve solo users and organisations alike: OIDC sign-in, and a Cerbos policy check that prunes tables before the LLM even hears the question.',
          'A four-step domain broker that routes each question to the right isolated data vault, and stops to ask when the match is ambiguous.',
          'Three falsifiable privacy guarantees instead of "100% private": zero rows across the LLM boundary, k ≥ 10 suppression on aggregates (optional differential privacy), and red-team tests of access rules.',
        ],
      },
      sections: [
        {
          heading: 'A bug I liked',
          items: [
            "A run on a clinical follow-up dataset looked suspiciously good. The culprit was a time column (days of follow-up, only known after the outcome) quietly carrying the prediction, and nothing flagged it.",
            "Now uploads flag columns that are only known after the outcome, and the report warns when one field dominates the model. It warns instead of blocking, because dominance alone doesn't prove leakage.",
          ],
        },
      ],
    },
    {
      id: 'gradeai',
      title: 'GradeAI',
      subtitle: 'Grading handwritten answers with OCR + RAG',
      status: 'Shipped v1',
      timeline: 'Jan 2026',
      summary:
        'Takes scanned handwritten exam scripts, transcribes them with a vision model, and grades each answer against the retrieved answer key, then exports marks and feedback to Excel.',
      why: "The rule I'm proudest of: the OCR must copy the student's mistakes, not fix them.",
      repoUrl: 'https://github.com/Harshakrapa8006/RAG-based-Augmented-Grading-System',
      stack: ['Llama 4 Scout (vision)', 'GPT-OSS-120B', 'FAISS', 'all-MiniLM-L6-v2', 'Poppler / PyMuPDF', 'Streamlit'],
      sections: [
        {
          heading: 'How it works',
          items: [
            "PDFs are rasterised with Poppler, falling back to PyMuPDF when Poppler isn't installed.",
            'Llama 4 Scout (vision, temperature 0) transcribes question papers, keys and handwritten sheets verbatim, and is told not to correct student errors.',
            'GPT-OSS-120B turns the raw OCR into structured JSON, one entry per question.',
            'Answer keys are indexed in FAISS (all-MiniLM-L6-v2, 300-word chunks, 50 overlap). The top 3 matches ground every score.',
            'Batch mode exports question-level marks, feedback and retrieval logs to Excel.',
          ],
        },
      ],
    },
    {
      id: 'varchas-26',
      title: 'VARCHAS 2026',
      subtitle: "Championship site for the college's Programming Club",
      status: 'Live',
      timeline: '2026',
      summary:
        'The official site for VARCHAS 2026 at CR Rao AIMSCS: seven events, twelve teams and one season-long leaderboard, plus a console the committee uses to enter scores.',
      myPart:
        'Most of the interface (events, rules, editorial pages, the admin console UI) and the API routes.',
      why: 'Real users, a real deadline, and a leaderboard only the committee could touch.',
      liveUrl: 'https://varchas-26.vercel.app',
      stack: ['Next.js 15', 'TypeScript', 'Tailwind CSS v4', 'Framer Motion', 'Node crypto (scrypt + HMAC)'],
      sections: [
        {
          heading: 'Engineering',
          items: [
            'Public pages are statically generated, so they stay fast on event days.',
            "Committee login runs on Node's own crypto: scrypt password hashes and HMAC-signed session cookies. The server won't start without its session secret.",
            'Saving a score revalidates only the affected pages, so standings update live without a rebuild.',
          ],
        },
      ],
    },
  ] satisfies ProjectEntry[],
} as const;
