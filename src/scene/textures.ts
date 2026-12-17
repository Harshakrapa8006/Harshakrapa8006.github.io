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

// Seeded so the wall looks the same on every visit.
function seeded(seed: number) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

// Tileable warm limewash with a faint linen weave, drawn wrapped so repeats don't seam.
export function createPlasterWallTexture(): THREE.CanvasTexture {
  const S = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = S;
  canvas.height = S;
  const ctx = canvas.getContext('2d')!;
  const rnd = seeded(7);
  ctx.fillStyle = '#CFC6B6';
  ctx.fillRect(0, 0, S, S);

  const blob = (x: number, y: number, r: number, color: string) => {
    for (const ox of [-S, 0, S]) {
      for (const oy of [-S, 0, S]) {
        const g = ctx.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r);
        g.addColorStop(0, color);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(x + ox - r, y + oy - r, r * 2, r * 2);
      }
    }
  };
  for (const [count, size, alpha] of [
    [60, 300, 0.05],
    [260, 90, 0.03],
  ]) {
    for (let i = 0; i < count; i++) {
      const light = rnd() > 0.5;
      blob(rnd() * S, rnd() * S, size * (0.4 + rnd()), light ? `rgba(255,248,236,${alpha})` : `rgba(120,96,70,${alpha})`);
    }
  }
  for (let i = 0; i < S; i += 3) {
    ctx.fillStyle = 'rgba(255,250,240,0.035)';
    ctx.fillRect(0, i, S, 1);
    ctx.fillStyle = 'rgba(90,70,50,0.025)';
    ctx.fillRect(i, 0, 1, S);
  }
  const img = ctx.getImageData(0, 0, S, S);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (rnd() - 0.5) * 6;
    img.data[i] += n;
    img.data[i + 1] += n;
    img.data[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  return tex;
}

export function createCorkTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const rnd = seeded(11);
  ctx.fillStyle = '#B88A5A';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 7000; i++) {
    const r = rnd();
    ctx.fillStyle = r < 0.45 ? 'rgba(92, 60, 30, 0.35)' : r < 0.8 ? 'rgba(226, 190, 140, 0.3)' : 'rgba(60, 38, 18, 0.4)';
    const sz = 1 + rnd() * 2.5;
    ctx.fillRect(rnd() * 512, rnd() * 512, sz, sz);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Classic face: railroad minute track and Roman numerals (with the clockmaker's IIII).
export function createClockFaceTexture(): THREE.CanvasTexture {
  const S = 512;
  const canvas = document.createElement('canvas');
  canvas.width = S;
  canvas.height = S;
  const ctx = canvas.getContext('2d')!;
  ctx.translate(S / 2, S / 2);
  ctx.fillStyle = '#F2EDE2';
  ctx.beginPath();
  ctx.arc(0, 0, S / 2, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#1d1d1f';
  ctx.lineWidth = 2;
  for (const r of [0.455, 0.415]) {
    ctx.beginPath();
    ctx.arc(0, 0, S * r, 0, Math.PI * 2);
    ctx.stroke();
  }
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2;
    ctx.lineWidth = i % 5 === 0 ? 5 : 2;
    ctx.beginPath();
    ctx.moveTo(Math.sin(a) * S * 0.415, -Math.cos(a) * S * 0.415);
    ctx.lineTo(Math.sin(a) * S * 0.455, -Math.cos(a) * S * 0.455);
    ctx.stroke();
  }

  const numerals = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  ctx.fillStyle = '#1d1d1f';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  numerals.forEach((n, i) => {
    const a = (i / 12) * Math.PI * 2;
    ctx.save();
    ctx.translate(Math.sin(a) * S * 0.33, -Math.cos(a) * S * 0.33);
    ctx.rotate(a);
    ctx.font = `500 ${n.length > 3 ? 40 : 46}px "Times New Roman", Georgia, serif`;
    ctx.fillText(n, 0, 0);
    ctx.restore();
  });
  return toTexture(canvas);
}

// One transparent sheet of legends laid over all keycaps (one draw call, no per-key textures).
export function createKeyLegendTexture(rows: number[][], labels: string[][], light: Set<string>): THREE.CanvasTexture {
  const U = 96;
  const canvas = document.createElement('canvas');
  canvas.width = 15 * U;
  canvas.height = 5 * U;
  const ctx = canvas.getContext('2d')!;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  rows.forEach((row, r) => {
    let x = 0;
    row.forEach((w, c) => {
      const label = labels[r][c] ?? '';
      ctx.fillStyle = light.has(`${r}:${c}`) ? '#FFFFFF' : '#56534C';
      ctx.font = label.length > 1 ? '500 21px "Segoe UI", Helvetica, Arial, sans-serif' : '600 36px "Segoe UI", Helvetica, Arial, sans-serif';
      ctx.fillText(label, (x + w / 2) * U, (r + 0.5) * U);
      x += w;
    });
  });
  return toTexture(canvas);
}

export function createSkyBackdropTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // The window shows roughly rows 120-390 of this canvas; horizon sits near 345.
  const sky = ctx.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, '#6E83A0');
  sky.addColorStop(0.42, '#B9AFAA');
  sky.addColorStop(0.62, '#E3B68C');
  sky.addColorStop(1, '#C98F6A');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  const sun = ctx.createRadialGradient(330, 335, 6, 330, 335, 150);
  sun.addColorStop(0, 'rgba(255, 226, 180, 0.85)');
  sun.addColorStop(1, 'rgba(255, 210, 160, 0)');
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, 512, 512);

  // Distant buildings, a few windows already lit, then the tree line.
  let x = 0;
  let i = 0;
  while (x < 512) {
    const w = 18 + ((i * 37) % 26);
    const h = 18 + ((i * 53) % 46);
    ctx.fillStyle = i % 2 ? '#6A6670' : '#5E5C66';
    ctx.fillRect(x, 352 - h, w - 3, h + 60);
    ctx.fillStyle = 'rgba(255, 214, 150, 0.75)';
    for (let k = 0; k < 3; k++) {
      if ((i * 7 + k * 3) % 5 === 0) ctx.fillRect(x + 4 + k * 5, 352 - h + 6 + k * 7, 2, 2);
    }
    x += w;
    i++;
  }
  ctx.fillStyle = '#3F4741';
  for (let t = 0; t < 512; t += 14) {
    ctx.beginPath();
    ctx.arc(t, 372 + Math.sin(t * 0.07) * 5, 16 + ((t * 13) % 9), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillRect(0, 372, 512, 140);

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
  vGrad.addColorStop(0.18, 'rgba(255, 226, 186, 0.8)');
  vGrad.addColorStop(0.85, 'rgba(255, 220, 180, 0.22)');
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

function toTexture(canvas: HTMLCanvasElement): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// Transparent wrap: only the red ink is printed, so the lathe-turned aluminium
// underneath supplies the metal. Canvas aspect matches circumference : label height.
export function createDietCokeInkTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1168;
  const ctx = canvas.getContext('2d')!;
  const cx = 1024;

  ctx.save();
  ctx.translate(cx - 10, 330);
  ctx.scale(1.35, 1.35);
  drawDietScript(ctx, 0, 0);
  ctx.restore();

  ctx.fillStyle = '#E40022';
  ctx.font = 'italic 900 230px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'center';
  ctx.fillText('Coke', cx + 8, 590);

  ctx.fillRect(0, 26, canvas.width, 12);
  ctx.fillRect(0, canvas.height - 38, canvas.width, 12);

  ctx.fillStyle = 'rgba(58, 62, 68, 0.9)';
  ctx.font = '600 30px "IBM Plex Mono", Consolas, monospace';
  ctx.fillText('NO SUGAR · NO CALORIES · 300 ml', cx, 1020);

  return toTexture(canvas);
}

const HAND = 'Caveat, "Segoe Print", "Bradley Hand", cursive';

// Handwritten note: wraps words and shrinks the pen size until the text fits the square.
export function createStickyNoteTexture(text: string, paper: string): THREE.CanvasTexture {
  const S = 512;
  const canvas = document.createElement('canvas');
  canvas.width = S;
  canvas.height = S;
  const ctx = canvas.getContext('2d')!;
  const tex = toTexture(canvas);
  const maxW = S * 0.84;

  const layout = () => {
    let lines: string[] = [];
    let size = 136;
    for (; size >= 40; size -= 4) {
      ctx.font = `700 ${size}px ${HAND}`;
      lines = [];
      for (const para of text.split('\n')) {
        let line = '';
        for (const word of para.split(' ')) {
          const next = line ? `${line} ${word}` : word;
          if (line && ctx.measureText(next).width > maxW) {
            lines.push(line);
            line = word;
          } else {
            line = next;
          }
        }
        lines.push(line);
      }
      const widest = Math.max(...lines.map((l) => ctx.measureText(l).width));
      if (widest <= maxW && lines.length * size * 0.96 <= S * 0.8) break;
    }
    return { lines, lineHeight: size * 0.96 };
  };

  const draw = () => {
    ctx.fillStyle = paper;
    ctx.fillRect(0, 0, S, S);
    // Adhesive band reads a touch darker; the lifted bottom edge catches light.
    const shade = ctx.createLinearGradient(0, 0, 0, S);
    shade.addColorStop(0, 'rgba(60, 40, 0, 0.08)');
    shade.addColorStop(0.22, 'rgba(60, 40, 0, 0)');
    shade.addColorStop(1, 'rgba(255, 255, 255, 0.12)');
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, S, S);

    const { lines, lineHeight } = layout();
    ctx.fillStyle = '#132E66';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.save();
    ctx.translate(S / 2, S * 0.52);
    ctx.rotate(-0.035);
    lines.forEach((line, i) => ctx.fillText(line, 0, (i - (lines.length - 1) / 2) * lineHeight));
    ctx.restore();
    tex.needsUpdate = true;
  };

  draw();
  document.fonts?.load(`700 64px ${HAND}`).then(draw, () => {});
  return tex;
}

export function createBadgeTexture(label: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#857D70';
  ctx.font = '600 34px "IBM Plex Mono", Consolas, monospace';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 6, 34);
  return toTexture(canvas);
}

// Equirectangular basketball: pebbled orange leather, two great-circle seams, two curved ones.
export function createBasketballTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#C0612B';
  ctx.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 9000; i++) {
    ctx.fillStyle = i % 2 ? 'rgba(60, 20, 0, 0.12)' : 'rgba(255, 190, 140, 0.08)';
    ctx.fillRect((i * 151) % 1024, (i * 97) % 512, 2, 2);
  }
  ctx.strokeStyle = '#1d1410';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(0, 256);
  ctx.lineTo(1024, 256);
  for (const x of [256, 768]) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
  }
  for (const cx of [0, 512, 1024]) {
    for (let y = 0; y <= 512; y += 8) {
      const x = cx + Math.sin((y / 512) * Math.PI) * 150 * (cx === 512 ? 1 : -1);
      if (y === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
  }
  ctx.stroke();
  return toTexture(canvas);
}
