import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const scratchDir = process.env.VERIFY_OUT_DIR || path.join(os.tmpdir(), 'portfolio-verify');
fs.mkdirSync(scratchDir, { recursive: true });
console.log('Output dir:', scratchDir);

const chromeBin = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
if (!fs.existsSync(chromeBin)) {
  throw new Error('Chrome binary not found');
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.pdf': 'application/pdf',
  '.json': 'application/json',
};

const failedResponses = [];

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  let filePath = path.join(distDir, rel);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(distDir, 'index.html');
  }
  const ext = path.extname(filePath);
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();
const baseUrl = `http://127.0.0.1:${port}`;
console.log(`Serving dist on ${baseUrl}`);

const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'verify-chrome-'));
const cdpPort = 9333 + Math.floor(Math.random() * 400);

const chrome = spawn(
  chromeBin,
  [
    '--headless=new',
    '--use-angle=swiftshader',
    '--enable-webgl',
    '--ignore-gpu-blocklist',
    `--remote-debugging-port=${cdpPort}`,
    `--user-data-dir=${userDataDir}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--window-size=1440,900',
    baseUrl,
  ],
  { stdio: 'ignore' }
);

async function waitForTargets() {
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${cdpPort}/json/list`);
      const list = await r.json();
      const page = list.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
      if (page) return page.webSocketDebuggerUrl;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error('Timed out waiting for Chrome CDP target');
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 1;
    this.pending = new Map();
    this.consoleErrors = [];
    this.exceptions = [];
  }

  async connect() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
        this.consoleErrors.push(msg.params.args.map((a) => a.value || a.description).join(' '));
      } else if (msg.method === 'Runtime.exceptionThrown') {
        this.exceptions.push(msg.params.exceptionDetails.text);
      } else if (msg.method === 'Network.responseReceived' && msg.params.response.status >= 400) {
        failedResponses.push(`${msg.params.response.status} ${msg.params.response.url}`);
      }
    });
  }

  send(method, params = {}) {
    const id = this.id++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    this.ws.close();
  }
}

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

try {
  const wsUrl = await waitForTargets();
  const cdp = new CDPClient(wsUrl);
  await cdp.connect();
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('Network.enable');

  const setViewport = async (width, height, mobile = false) => {
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor: 2,
      mobile,
    });
  };

  const snap = async (filename, waitMs = 1100) => {
    await delay(waitMs);
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(scratchDir, filename), Buffer.from(data, 'base64'));
    console.log(`Saved ${filename}`);
  };

  const evalJs = async (expression, awaitPromise = false) => {
    const res = await cdp.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise,
    });
    return res.result?.value;
  };

  // 1. 3D Room & Desk Hero with live CSS3D screen (1440x900)
  await setViewport(1440, 900, false);
  await cdp.send('Page.navigate', { url: baseUrl });
  await snap('01-desk-3d.png', 1800);
  const deskOverflow = await evalJs('document.documentElement.scrollWidth > window.innerWidth');
  const liveScreenInDesk = await evalJs(`Boolean(document.querySelector('.css3d-screen-surface .monitor-live-screen'))`);

  // 2. Real mouse hover-to-focus on the 3D monitor screen (NO click!) -> zoom into HK/OS Welcome
  const deskMonitorCenter = await evalJs(`(() => {
    const r = document.querySelector('.monitor-live-screen')?.getBoundingClientRect();
    return r ? { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) } : null;
  })()`);
  await cdp.send('Input.dispatchMouseEvent', {
    type: 'mouseMoved',
    x: deskMonitorCenter.x,
    y: deskMonitorCenter.y,
  });
  await snap('02-workstation-hover.png', 2400);
  const settledInfo = await evalJs(`(() => {
    const r = document.querySelector('.css3d-screen-surface')?.getBoundingClientRect();
    return {
      mode: document.querySelector('.app-root')?.className,
      settledWidth: r ? r.width : 0,
      centerX: r ? Math.round(r.left + r.width / 2) : 0,
      centerY: r ? Math.round(r.top + r.height / 2) : 0,
    };
  })()`);

  // Move mouse to inside settled monitor before sequential clicks
  await cdp.send('Input.dispatchMouseEvent', {
    type: 'mouseMoved',
    x: settledInfo.centerX,
    y: settledInfo.centerY,
  });

  // Sequential page clicks inside the monitor while checking for zero zoom bounce
  const clickSamples = [];
  const clickAndSample = async (selectorJs) => {
    await evalJs(selectorJs);
    for (let i = 0; i < 4; i++) {
      await delay(65);
      const sample = await evalJs(`(() => {
        const r = document.querySelector('.css3d-screen-surface')?.getBoundingClientRect();
        return {
          mode: document.querySelector('.app-root')?.className,
          width: r ? r.width : 0,
        };
      })()`);
      clickSamples.push(sample);
    }
  };

  await clickAndSample(`Array.from(document.querySelectorAll('.os-list-item')).find(b => b.textContent.includes('Experience'))?.click()`);
  await clickAndSample(`Array.from(document.querySelectorAll('.os-list-item')).find(b => b.textContent.includes('Selected Work'))?.click()`);
  await clickAndSample(`Array.from(document.querySelectorAll('.project-pill')).find(b => b.textContent.includes('GradeAI'))?.click()`);
  await clickAndSample(`Array.from(document.querySelectorAll('.project-pill')).find(b => b.textContent.includes('OmniFlow'))?.click()`);
  await clickAndSample(`Array.from(document.querySelectorAll('.os-icon-tile')).find(b => b.textContent.includes('pwsh.exe'))?.click()`);
  await clickAndSample(`Array.from(document.querySelectorAll('.os-icon-tile')).find(b => b.textContent.includes('Showcase'))?.click()`);

  const maxDriftPx = Math.max(...clickSamples.map((s) => Math.abs(s.width - settledInfo.settledWidth)));
  const allWorkstationMode = clickSamples.every((s) => s.mode === 'app-root mode-workstation');
  const zoomBounceDetected = maxDriftPx > 2.0 || !allWorkstationMode;

  await snap('03-workstation-projects.png', 500);
  const activeWorkCheck = await evalJs(`(() => {
    const activeTab = document.querySelector('.os-list-item.is-active')?.textContent || '';
    const img = document.querySelector('.diagram-scroll img');
    return {
      activeTab: activeTab.replace(/\\s+/g, ' ').trim(),
      diagramLoaded: Boolean(img && img.complete && img.naturalWidth > 0),
    };
  })()`);

  // 3a. Open Power menu -> Shut Down -> verify standby screen, then Boot back up
  await evalJs(`document.querySelector('.os-power-btn')?.click()`);
  await delay(180);
  await evalJs(`Array.from(document.querySelectorAll('.os-power-item')).find(b => b.textContent.includes('Shut Down'))?.click()`);
  await snap('03a-workstation-poweroff.png', 500);
  const standbyVisible = await evalJs(`Boolean(document.querySelector('.os-standby-card'))`);

  await evalJs(`document.querySelector('.os-boot-btn')?.click()`);
  await delay(1750);

  // Move mouse clearly outside the monitor bezel zone -> verify return to desk mode
  await cdp.send('Input.dispatchMouseEvent', {
    type: 'mouseMoved',
    x: 30,
    y: 650,
  });
  await delay(900);
  const modeAfterLeave = await evalJs(`document.querySelector('.app-root')?.className`);

  // 4. Open Field Notebook at 1280x720 (shorter laptop viewport -> verify zero HUD overlap)
  await setViewport(1280, 720, false);
  await evalJs(`Array.from(document.querySelectorAll('.sr-desk-actions button')).find(b => b.textContent.includes('Notebook'))?.click()`);
  await snap('04-notebook-spread.png', 900);
  const hudOverlapCheck = await evalJs(`(() => {
    const hud = document.querySelector('.hud-overlay');
    const toolbar = document.querySelector('.notebook-toolbar');
    return {
      hudHidden: hud ? getComputedStyle(hud).opacity === '0' && getComputedStyle(hud).visibility === 'hidden' : null,
      toolbarTop: toolbar ? Math.round(toolbar.getBoundingClientRect().top) : null,
      notebookText: document.querySelector('.notebook-overlay')?.innerText || ''
    };
  })()`);

  // 5. Switch to Reader View via notebook toolbar button -> Desktop & Mobile (390x844)
  await evalJs(`Array.from(document.querySelectorAll('.nb-action-btn')).find(b => b.textContent.includes('Reader View'))?.click()`);
  await delay(500);
  const readerOverflow = await evalJs('document.documentElement.scrollWidth > window.innerWidth');

  await setViewport(390, 844, true);
  await snap('05-mobile-reader.png', 700);
  const mobileOverflow = await evalJs('document.documentElement.scrollWidth > window.innerWidth');

  const bodyText = await evalJs('document.body.innerText');
  const hasPhoneLeak = /\+91\s?\d{5}/.test(bodyText || '');
  const hasPropLabelLeak = /Uni-ball|Around My Desk|Around This Desk/i.test(bodyText || '') ||
    /Uni-ball|Around My Desk|Around This Desk/i.test(hudOverlapCheck?.notebookText || '');
  const assetCheck = await evalJs(
    `(async () => {
      const a = await fetch('/assets/omniflow-architecture-v6.png');
      const b = await fetch('/Krapa_Harsha_Vardhan_CV.pdf');
      const c = await fetch('/CNAME');
      return { arch: a.status, pdf: b.status, cname: c.status };
    })()`,
    true
  );

  console.log('Verification metrics:', JSON.stringify({
    deskOverflow,
    liveScreenInDesk,
    modeAfterHover: settledInfo.mode,
    settledWidth: Number(settledInfo.settledWidth.toFixed(2)),
    zoomBounceDetected,
    maxDriftPx: Number(maxDriftPx.toFixed(3)),
    allWorkstationMode,
    activeWorkCheck,
    standbyVisible,
    modeAfterLeave,
    hudHiddenInNotebook: hudOverlapCheck?.hudHidden,
    notebookToolbarTop: hudOverlapCheck?.toolbarTop,
    readerOverflow,
    mobileOverflow,
    hasPhoneLeak,
    hasPropLabelLeak,
    assetCheck,
    consoleErrors: cdp.consoleErrors,
    exceptions: cdp.exceptions,
    failedResponses,
  }, null, 2));

  cdp.close();
} finally {
  chrome.kill();
  server.close();
  await delay(400);
  try {
    fs.rmSync(userDataDir, { recursive: true, force: true });
  } catch {
    // Ignore transient Windows file lock
  }
}
