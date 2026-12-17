import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outPdf = path.join(rootDir, 'public', 'Krapa_Harsha_Vardhan_CV.pdf');
const tempHtml = path.join(rootDir, 'scripts', '.cv-print.html');
const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cv-chrome-'));

const chromeCandidates = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
];
const browserBin = chromeCandidates.find((p) => fs.existsSync(p));
if (!browserBin) {
  throw new Error('Could not find Chrome or Edge binary for PDF generation.');
}

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Krapa Harsha Vardhan — CV</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 0.38in 0.5in;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      color: #111111;
      font-family: Georgia, "Times New Roman", serif;
      font-size: 9.15pt;
      line-height: 1.25;
      -webkit-print-color-adjust: exact;
    }
    a { color: #111111; text-decoration: none; border-bottom: 0.5pt solid #777777; }
    header { text-align: center; margin-bottom: 6pt; }
    header h1 {
      margin: 0 0 2.5pt;
      font-size: 15.5pt;
      letter-spacing: 0.04em;
      font-weight: 700;
    }
    .contact-line { font-size: 8.9pt; color: #222222; }
    section { margin-top: 6.5pt; }
    h2 {
      margin: 0 0 3.5pt;
      font-size: 9.8pt;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      border-bottom: 0.75pt solid #111111;
      padding-bottom: 1.2pt;
    }
    .row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 10pt;
    }
    .row > :last-child {
      white-space: nowrap;
      flex-shrink: 0;
    }
    .entry { margin-bottom: 4.5pt; }
    .sub-line {
      display: flex;
      justify-content: space-between;
      font-size: 8.9pt;
      color: #222222;
      margin-top: 0.5pt;
    }
    ul {
      margin: 2pt 0 0 12pt;
      padding: 0;
    }
    li {
      margin-bottom: 1.4pt;
      text-align: left;
    }
    .skills-grid p {
      margin: 0 0 2pt;
    }
    .cert-list p {
      margin: 0 0 2pt;
    }
  </style>
</head>
<body>
  <header>
    <h1>KRAPA HARSHA VARDHAN</h1>
    <div class="contact-line">
      <a href="mailto:harshavardhan.krapa@gmail.com">harshavardhan.krapa@gmail.com</a> &nbsp;|&nbsp;
      <a href="https://krapaharsha.me">krapaharsha.me</a> &nbsp;|&nbsp;
      <a href="https://www.linkedin.com/in/krapa-harsha-vardhan/">LinkedIn</a> &nbsp;|&nbsp;
      <a href="https://github.com/Harshakrapa8006">GitHub</a> &nbsp;|&nbsp;
      <a href="https://codolio.com/profile/harsha_8006">Codolio</a> &nbsp;|&nbsp;
      <a href="https://www.geeksforgeeks.org/profile/harshavardg6yh?tab=activity">GeeksforGeeks</a>
    </div>
  </header>

  <section>
    <h2>Education</h2>
    <div class="entry">
      <div class="row">
        <strong>Bachelor of Technology in Computer Science &amp; Engineering (Data Science)</strong>
        <strong>2023 &ndash; 2027</strong>
      </div>
      <div class="sub-line">
        <span>CR Rao AIMSCS, Hyderabad</span>
        <span>CGPA: 9.34/10.0</span>
      </div>
    </div>
  </section>

  <section>
    <h2>Experience</h2>
    <div class="entry">
      <div class="row">
        <span><strong>Software Engineering Intern</strong>, IQI Innovations (NEXO)</span>
        <em>July 2026 &ndash; Present</em>
      </div>
      <ul>
        <li>Contributing to NEXO, an AI-powered educational technology and learning operating system, across Master It learning workflows, data ingestion, and UI/UX.</li>
        <li>Working on the fail-closed curriculum-scoped RAG pipeline (FastAPI, PostgreSQL + pgvector, hybrid retrieval with reranking) and structured syllabus knowledge workflows.</li>
        <li>Building cross-platform mobile capabilities with React Native (Expo), with native iOS engineering planned next.</li>
      </ul>
    </div>
    <div class="entry">
      <div class="row">
        <span><strong>Software Development Intern</strong>, Flowtiq India Private Limited</span>
        <em>March 2026 &ndash; Present</em>
      </div>
      <ul>
        <li>Participate in system-design discussions and architecture reviews while shipping end-to-end features across an ed-tech platform and café-chain POS workflows (including client La Caffeine).</li>
        <li>Build web and cross-platform mobile workflows using Expo and integrate LLM capabilities into user-facing features.</li>
      </ul>
    </div>
  </section>

  <section>
    <h2>Skills</h2>
    <div class="skills-grid">
      <p><strong>Languages:</strong> Python, TypeScript, Java, C, SQL</p>
      <p><strong>AI / ML:</strong> PyTorch, DINOv2, OpenCV, LangChain, FAISS, pgvector, Hugging Face, Groq API, Gemini API</p>
      <p><strong>Frameworks &amp; Tools:</strong> FastAPI, Next.js, React, React Native, Expo, Streamlit, Gradio, Git, GitHub, MySQL</p>
      <p><strong>Core:</strong> Retrieval-Augmented Generation (RAG), Privacy-Preserving Agentic Systems, Computer Vision, OOP, DSA</p>
    </div>
  </section>

  <section>
    <h2>Projects</h2>
    <div class="entry">
      <div class="row">
        <span><strong>OmniFlow</strong> &middot; <a href="https://github.com/tanmaysai9/omniflow-system">github.com/tanmaysai9/omniflow-system</a></span>
        <em>Stage 1 Built / v2.0 Evolving</em>
      </div>
      <ul>
        <li>Implemented Stage 1 isolation architecture running data prep, FLAML AutoML, logistic-regression baselines, and sealed single-use test scoring inside a network-disabled MCP subprocess without exposing raw rows to the LLM.</li>
        <li>Added typed Pydantic boundary contracts, synchronous PHI scanning, fail-closed verification gates, SHA-256 hash-chained SQLite audit logging, and reviewed Healthcare &amp; Finance knowledge packs; designing v2.0 domain brokering and Cerbos policy routing.</li>
      </ul>
    </div>
    <div class="entry">
      <div class="row">
        <span><strong>RAG-Based Augmented Grading System</strong> &middot; <a href="https://github.com/Harshakrapa8006/RAG-based-Augmented-Grading-System">Harshakrapa8006/RAG-based-Augmented-Grading-System</a></span>
        <em>January 2026</em>
      </div>
      <ul>
        <li>Built an automated subjective-answer grading pipeline using Llama 4 Scout Vision for handwritten OCR and GPT-OSS-120B for structured JSON parsing and evaluation.</li>
        <li>Implemented a FAISS RAG retriever (all-MiniLM-L6-v2, 300-word chunking, top-3 semantic lookup) with rubric-based scoring, batch PDF processing, and Excel audit exports.</li>
      </ul>
    </div>
    <div class="entry">
      <div class="row">
        <span><strong>VARCHAS 2026 &mdash; Annual Technical Championship Website</strong> &middot; <a href="https://varchas-26.vercel.app">varchas-26.vercel.app</a></span>
        <em>2026</em>
      </div>
      <ul>
        <li>Built and deployed the official Programming Club championship platform (7 events, 12 teams, weighted leaderboard) with Next.js 15, TypeScript, Tailwind CSS v4, and Framer Motion.</li>
        <li>Implemented a fail-closed committee admin console using Node crypto (scrypt hashing + HMAC cookies) and on-demand static route revalidation.</li>
      </ul>
    </div>
    <div class="entry">
      <div class="row">
        <strong>FASTag Vehicle Classification &amp; Gantry Pipeline</strong>
        <em>Ongoing</em>
      </div>
      <ul>
        <li>Developing a sequential two-head DINOv2 (ViT-B/14 + LoRA) model classifying five vehicle classes mapped to NETC FASTag toll tiers alongside vehicle color prediction, leak-free splits, ByteTrack multi-frame aggregation, Gradio review, and ONNX export.</li>
      </ul>
    </div>
  </section>

  <section>
    <h2>Leadership &amp; Achievements</h2>
    <div class="cert-list">
      <p><strong>Executive Member (Core Team), Programming Club</strong> &amp; <strong>Class Representative</strong>, CR Rao AIMSCS (2023 &ndash; Present) &mdash; Organized Udbhav 2026 hackathon, TechFest 2025 ideathon, 100 Days of Code (200+ participants), and Maths/Sports committee events.</p>
      <p><strong>Certifications &amp; Honors:</strong> Institute Rank 2 on GeeksforGeeks &middot; Introduction to Generative AI (Google Cloud, 2024) &middot; Google AI Essentials (Coursera, 2024) &middot; Python Certification (HackerRank, 2024) &middot; Merit Awards in NSO, SIMO &amp; SISO Olympiads.</p>
    </div>
  </section>
</body>
</html>`;

fs.mkdirSync(path.dirname(outPdf), { recursive: true });
fs.writeFileSync(tempHtml, html, 'utf8');

try {
  execFileSync(
    browserBin,
    [
      '--headless=new',
      '--disable-gpu',
      `--user-data-dir=${userDataDir}`,
      '--no-first-run',
      '--no-default-browser-check',
      '--no-pdf-header-footer',
      `--print-to-pdf=${outPdf}`,
      `file:///${tempHtml.replace(/\\/g, '/')}`,
    ],
    { stdio: 'pipe' }
  );
  const stat = fs.statSync(outPdf);
  console.log(`Generated ${outPdf} (${stat.size} bytes)`);
} finally {
  if (fs.existsSync(tempHtml)) {
    fs.unlinkSync(tempHtml);
  }
  fs.rmSync(userDataDir, { recursive: true, force: true });
}
