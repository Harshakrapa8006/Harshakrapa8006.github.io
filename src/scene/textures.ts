import * as THREE from 'three';

export function createOakTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#38302A';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < 420; i++) {
    const y = (i / 420) * canvas.height;
    const tone = 42 + Math.floor(Math.sin(i * 0.27) * 7 + (i % 5) * 2);
    ctx.strokeStyle = `rgba(${tone + 12}, ${tone + 5}, ${tone}, 0.28)`;
    ctx.lineWidth = 1 + (i % 3);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(
      340,
      y + Math.sin(i * 0.35) * 4,
      680,
      y - Math.cos(i * 0.25) * 4,
      canvas.width,
      y + ((i % 7) - 3) * 0.5
    );
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function createPlasterWallTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  const baseGrad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  baseGrad.addColorStop(0, '#D4CCB9');
  baseGrad.addColorStop(0.5, '#C9C1B2');
  baseGrad.addColorStop(1, '#BEB6A6');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle architectural lime-plaster mottling and grain
  for (let i = 0; i < 3500; i++) {
    const x = (i * 197) % canvas.width;
    const y = (i * 313) % canvas.height;
    const r = 1 + (i % 3);
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 250, 240, 0.045)' : 'rgba(78, 70, 58, 0.04)';
    ctx.fillRect(x, y, r, r);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function createWallArtTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext('2d')!;

  // Warm off-white matboard
  ctx.fillStyle = '#EFEADF';
  ctx.fillRect(0, 0, 512, 640);

  // Recessed inner print sheet
  ctx.fillStyle = '#F7F3EA';
  ctx.fillRect(54, 58, 404, 524);
  ctx.strokeStyle = 'rgba(38, 37, 35, 0.25)';
  ctx.lineWidth = 2;
  ctx.strokeRect(54, 58, 404, 524);

  // Clean technical geometric schematic study (muted slate + Uni-ball blue)
  ctx.strokeStyle = '#1B4F9C';
  ctx.lineWidth = 2.2;
  ctx.strokeRect(108, 128, 296, 178);
  ctx.beginPath();
  ctx.arc(256, 217, 68, 0, Math.PI * 2);
  ctx.moveTo(108, 217);
  ctx.lineTo(404, 217);
  ctx.moveTo(256, 128);
  ctx.lineTo(256, 306);
  ctx.stroke();

  ctx.strokeStyle = '#3B3936';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(108, 344, 134, 96);
  ctx.strokeRect(270, 344, 134, 96);
  ctx.beginPath();
  ctx.moveTo(242, 392);
  ctx.lineTo(270, 392);
  ctx.stroke();

  ctx.fillStyle = '#3B3936';
  ctx.font = '600 16px "Courier Prime", Consolas, monospace';
  ctx.fillText('SYSTEM BOUNDARIES · HYD', 108, 500);
  ctx.fillStyle = '#736D63';
  ctx.font = '400 13px "IBM Plex Mono", Consolas, monospace';
  ctx.fillText('FIG. 01 — ISOLATION & VERIFICATION', 108, 526);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSkyBackdropTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const sky = ctx.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, '#FFFDF7');
  sky.addColorStop(0.45, '#FCE7C2');
  sky.addColorStop(1, '#E8D5B7');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  // Soft golden sun glow near upper center
  const glow = ctx.createRadialGradient(256, 160, 20, 256, 160, 240);
  glow.addColorStop(0, 'rgba(255, 252, 240, 0.95)');
  glow.addColorStop(1, 'rgba(255, 242, 210, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSunbeamTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const vGrad = ctx.createLinearGradient(0, 0, 0, 512);
  vGrad.addColorStop(0, 'rgba(255, 246, 224, 0)');
  vGrad.addColorStop(0.18, 'rgba(255, 246, 224, 0.85)');
  vGrad.addColorStop(0.85, 'rgba(255, 240, 210, 0.25)');
  vGrad.addColorStop(1, 'rgba(255, 240, 210, 0)');
  ctx.fillStyle = vGrad;
  ctx.fillRect(0, 0, 256, 512);

  // Feathered horizontal falloff
  ctx.globalCompositeOperation = 'destination-in';
  const hGrad = ctx.createLinearGradient(0, 0, 256, 0);
  hGrad.addColorStop(0, 'rgba(0,0,0,0)');
  hGrad.addColorStop(0.3, 'rgba(0,0,0,1)');
  hGrad.addColorStop(0.7, 'rgba(0,0,0,1)');
  hGrad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = hGrad;
  ctx.fillRect(0, 0, 256, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createDustSpriteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, 'rgba(255, 250, 236, 1)');
  grad.addColorStop(0.45, 'rgba(255, 244, 214, 0.55)');
  grad.addColorStop(1, 'rgba(255, 244, 214, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createKraftTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#9A7853';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 1800; i++) {
    const x = (i * 73) % 512;
    const y = (i * 137) % 512;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(65, 44, 24, 0.10)' : 'rgba(225, 198, 165, 0.10)';
    ctx.fillRect(x, y, 2, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function drawDietScript(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
  // Calligraphic red Spencerian "Diet" tilted gently upward-right above "Coke"
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.11);
  ctx.strokeStyle = '#E40022';
  ctx.fillStyle = '#E40022';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Capital sweeping D stem + flourish loop
  ctx.lineWidth = 10.5;
  ctx.beginPath();
  ctx.moveTo(-102, -38);
  ctx.bezierCurveTo(-126, -56, -68, -74, -48, -48);
  ctx.bezierCurveTo(-22, -18, -40, 34, -108, 28);
  ctx.bezierCurveTo(-128, 26, -126, 4, -104, -4);
  ctx.stroke();

  ctx.lineWidth = 11.5;
  ctx.beginPath();
  ctx.moveTo(-76, -54);
  ctx.bezierCurveTo(-84, -22, -92, 6, -98, 24);
  ctx.stroke();

  // Flowing lowercase "iet" in bold italic serif/script
  ctx.font = 'italic 700 96px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('iet', -34, 22);

  // Signature red crossbar flourish off the 't'
  ctx.lineWidth = 6.5;
  ctx.beginPath();
  ctx.moveTo(28, -32);
  ctx.bezierCurveTo(60, -38, 86, -40, 110, -36);
  ctx.stroke();

  ctx.restore();
}

export function createDietCokeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  // Gleaming brushed platinum-silver aluminum base (One-Brand minimalist tin)
  const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
  grad.addColorStop(0, '#D9DFE6');
  grad.addColorStop(0.24, '#F5F7FA');
  grad.addColorStop(0.5, '#E4E8EE');
  grad.addColorStop(0.76, '#F7F9FB');
  grad.addColorStop(1, '#D9DFE6');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Ultra-fine spun-aluminum horizontal micro-sheen
  for (let y = 0; y < canvas.height; y += 3) {
    ctx.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(68,74,82,0.03)';
    ctx.fillRect(0, y, canvas.width, 1);
  }

  // Subtle chilled condensation micro-beads scattered lightly
  for (let i = 0; i < 42; i++) {
    const bx = (i * 421 + 113) % canvas.width;
    const by = 140 + ((i * 257 + 71) % 740);
    const br = 2 + (i % 3);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.36)';
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fill();
  }

  // Uplifted all-red Diet Coke lockup (cx = 1024 faces directly toward camera)
  const drawTinFace = (cx: number) => {
    ctx.save();
    drawDietScript(ctx, cx - 14, 248);

    // Bold heavy crimson "Coke" wordmark right below "Diet"
    ctx.fillStyle = '#E40022';
    ctx.font = '900 144px "Arial Black", "Segoe UI Black", Impact, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';

    const letters = [
      { ch: 'C', dx: -130 },
      { ch: 'o', dx: -46 },
      { ch: 'k', dx: 38 },
      { ch: 'e', dx: 118 },
    ];
    letters.forEach(({ ch, dx }) => {
      ctx.fillText(ch, cx + dx, 412);
    });

    // Subtle tiny ® beside 'e'
    ctx.font = '700 18px sans-serif';
    ctx.fillText('®', cx + 170, 340);

    // Quiet minimalist bottom packaging text near base rim
    ctx.fillStyle = '#4E545D';
    ctx.font = '600 19px "IBM Plex Mono", Consolas, monospace';
    ctx.fillText('NO SUGAR · NO CALORIES · 300 ml', cx, 905);

    ctx.restore();
  };

  drawTinFace(1024);
  drawTinFace(220);
  drawTinFace(1828);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function createRuledNotebookTexture(side: 'left' | 'right'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#F6F1E3';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const bindGrad =
    side === 'left'
      ? ctx.createLinearGradient(canvas.width - 70, 0, canvas.width, 0)
      : ctx.createLinearGradient(0, 0, 70, 0);
  if (side === 'left') {
    bindGrad.addColorStop(0, 'rgba(72, 54, 34, 0)');
    bindGrad.addColorStop(1, 'rgba(72, 54, 34, 0.18)');
    ctx.fillStyle = bindGrad;
    ctx.fillRect(canvas.width - 70, 0, 70, canvas.height);
  } else {
    bindGrad.addColorStop(0, 'rgba(72, 54, 34, 0.18)');
    bindGrad.addColorStop(1, 'rgba(72, 54, 34, 0)');
    ctx.fillStyle = bindGrad;
    ctx.fillRect(0, 0, 70, canvas.height);
  }

  ctx.strokeStyle = '#C9D4DF';
  ctx.lineWidth = 1.6;
  for (let y = 132; y < canvas.height - 54; y += 44) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }

  const marginX = side === 'left' ? 92 : 84;
  ctx.strokeStyle = 'rgba(217, 138, 124, 0.72)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(marginX, 0);
  ctx.lineTo(marginX, canvas.height);
  ctx.stroke();

  ctx.fillStyle = '#1B4F9C';
  ctx.strokeStyle = '#1B4F9C';

  if (side === 'left') {
    ctx.font = '700 26px "Courier Prime", Georgia, serif';
    ctx.fillText('OmniFlow // Privacy Boundary', 112, 118);

    ctx.font = '500 19px "IBM Plex Mono", Consolas, monospace';
    const notes = [
      '1. Policy before prompts (Cerbos PDP)',
      '2. MCP server runs --network=none',
      '3. Frozen Pydantic BoundaryModel',
      '4. Sealed test split scored ONCE',
      '5. Recompute every report number',
      '',
      'Handwriting insight:',
      '  Paper = Vision OCR (Scout 17B)',
      '  Digital pad = BLE -> Skia -> ML Kit',
      '',
      'Open thread:',
      '  Composition-aware photo CV',
      '  Native iOS path for NEXO',
    ];
    notes.forEach((line, idx) => {
      ctx.fillText(line, 112, 168 + idx * 44);
    });
  } else {
    ctx.font = '700 25px "Courier Prime", Georgia, serif';
    ctx.fillText('Trust Boundary Schematic', 108, 118);

    ctx.lineWidth = 2.4;
    ctx.strokeRect(120, 190, 220, 110);
    ctx.strokeRect(120, 360, 220, 110);
    ctx.strokeRect(430, 265, 220, 130);

    ctx.save();
    ctx.setLineDash([10, 8]);
    ctx.strokeStyle = '#C8102E';
    ctx.beginPath();
    ctx.moveTo(385, 160);
    ctx.lineTo(385, 530);
    ctx.stroke();
    ctx.restore();

    ctx.font = '600 17px "Cascadia Mono", Consolas, monospace';
    ctx.fillText('MCP Vault', 142, 236);
    ctx.fillText('0 raw rows out', 142, 270);
    ctx.fillText('Verifier Gates', 142, 405);
    ctx.fillText('57/57 checked', 142, 439);
    ctx.fillText('LLM Planner', 452, 318);
    ctx.fillText('schemas only', 452, 352);

    ctx.beginPath();
    ctx.moveTo(340, 245);
    ctx.lineTo(426, 305);
    ctx.moveTo(426, 355);
    ctx.lineTo(340, 410);
    ctx.stroke();

    ctx.strokeRect(140, 580, 280, 180);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(233, 580);
    ctx.lineTo(233, 760);
    ctx.moveTo(326, 580);
    ctx.lineTo(326, 760);
    ctx.moveTo(140, 640);
    ctx.lineTo(420, 640);
    ctx.moveTo(140, 700);
    ctx.lineTo(420, 700);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(326, 640, 14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.font = '500 19px "IBM Plex Mono", Consolas, monospace';
    ctx.fillText('Click notebook to read ->', 140, 845);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function createKeycapTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 384;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#202124';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const rows = 5;
  const cols = 15;
  const padX = 16;
  const padY = 16;
  const cellW = (canvas.width - padX * 2) / cols;
  const cellH = (canvas.height - padY * 2) / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (r === 4 && c >= 4 && c <= 9) {
        if (c > 4) continue;
        ctx.fillStyle = '#DCD6C9';
        ctx.fillRect(padX + c * cellW + 3, padY + r * cellH + 3, cellW * 6 - 6, cellH - 6);
        continue;
      }
      const isEsc = r === 0 && c === 0;
      const isEnter = r === 2 && c === 13;
      const isMod = c === 0 || c >= 13 || r === 4;
      ctx.fillStyle = isEsc || isEnter ? '#1B4F9C' : isMod ? '#A9A295' : '#E2DCD0';
      ctx.fillRect(padX + c * cellW + 3, padY + r * cellH + 3, cellW - 6, cellH - 6);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

