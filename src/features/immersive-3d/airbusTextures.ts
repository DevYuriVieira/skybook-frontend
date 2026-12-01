import * as THREE from 'three';

function createCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('2D canvas context unavailable');
  }
  return [canvas, ctx];
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1,
  isColor = true
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = repeatX > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.wrapT = repeatY > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export interface AirbusTexturePack {
  fuselageMap: THREE.CanvasTexture;
  tailMap: THREE.CanvasTexture;
  wingMap: THREE.CanvasTexture;
  fanMap: THREE.CanvasTexture;
  woodMap: THREE.CanvasTexture;
  travertineMap: THREE.CanvasTexture;
  travertineBump: THREE.CanvasTexture;
  leatherMap: THREE.CanvasTexture;
  leatherBump: THREE.CanvasTexture;
  carpetMap: THREE.CanvasTexture;
}

let cachedPack: AirbusTexturePack | null = null;

function buildFuselageLiveryCanvas(): HTMLCanvasElement {
  const [canvas, ctx] = createCanvas(2048, 1024);

  const grad = ctx.createLinearGradient(0, 0, 0, 1024);
  grad.addColorStop(0, '#f3f1ec');
  grad.addColorStop(0.25, '#fbfaf7');
  grad.addColorStop(0.5, '#f6f4ef');
  grad.addColorStop(0.75, '#fbfaf7');
  grad.addColorStop(1, '#e8e5de');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 2048, 1024);

  ctx.strokeStyle = 'rgba(130, 136, 148, 0.14)';
  ctx.lineWidth = 1;
  for (let x = 140; x < 1940; x += 84) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 1024);
    ctx.stroke();
  }

  const drawSideElements = (centerY: number, flipText: boolean) => {
    ctx.save();
    ctx.fillStyle = '#0e1726';

    const drawWindowBand = (bandY: number, startX: number, endX: number, step: number) => {
      for (let x = startX; x <= endX; x += step) {
        if (Math.abs(x - 620) < 28 || Math.abs(x - 1020) < 28 || Math.abs(x - 1390) < 28) {
          continue;
        }
        ctx.beginPath();
        ctx.roundRect(x, bandY, 10, 15, 5);
        ctx.fill();
      }
    };

    // Main deck + Upper deck double row of A380 windows (starting aft of the nose & cockpit cone)
    const upperOffset = flipText ? -44 : 44;
    const mainOffset = flipText ? 26 : -26;
    drawWindowBand(centerY + mainOffset, 415, 1620, 20);
    drawWindowBand(centerY + upperOffset, 460, 1560, 20);

    ctx.strokeStyle = 'rgba(110, 118, 130, 0.55)';
    ctx.lineWidth = 2;
    [395, 620, 1020, 1390, 1650].forEach((dx) => {
      ctx.strokeRect(dx - 11, centerY + mainOffset - 10, 22, 44);
    });

    // Sweeping luxury champagne + deep navy tail flare
    ctx.beginPath();
    ctx.moveTo(1460, centerY + (flipText ? 95 : -95));
    ctx.quadraticCurveTo(1680, centerY + (flipText ? 24 : -24), 1940, centerY + (flipText ? -130 : 130));
    ctx.lineTo(1940, centerY + (flipText ? -45 : 45));
    ctx.quadraticCurveTo(1710, centerY + (flipText ? 82 : -82), 1520, centerY + (flipText ? 120 : -120));
    ctx.closePath();
    ctx.fillStyle = '#c89e52';
    ctx.fill();

    ctx.save();
    ctx.translate(650, centerY + (flipText ? -12 : 12));
    if (flipText) {
      ctx.scale(1, -1);
    } else {
      ctx.scale(-1, 1);
    }
    ctx.font = '700 68px Georgia, serif';
    ctx.fillStyle = '#b98d3f';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SKYBOOK', 0, 0);
    ctx.restore();

    ctx.restore();
  };

  drawSideElements(512, false);
  drawSideElements(0, true);
  drawSideElements(1024, true);

  return canvas;
}

function buildTailLiveryCanvas(): HTMLCanvasElement {
  const [canvas, ctx] = createCanvas(512, 512);
  ctx.scale(0.5, 0.5);
  const bg = ctx.createLinearGradient(0, 0, 1024, 1024);
  bg.addColorStop(0, '#121a2a');
  bg.addColorStop(1, '#1d283d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 1024);

  const ribbons: Array<[string, number, number]> = [
    ['#d8b26e', 260, 110],
    ['#f5e4c3', 390, 72],
    ['#9c7333', 485, 85],
  ];
  for (const [color, yStart, thickness] of ribbons) {
    ctx.beginPath();
    ctx.moveTo(0, yStart + 260);
    ctx.bezierCurveTo(320, yStart + 180, 680, yStart - 60, 1024, yStart - 140);
    ctx.lineTo(1024, yStart - 140 + thickness);
    ctx.bezierCurveTo(680, yStart - 60 + thickness, 320, yStart + 180 + thickness, 0, yStart + 260 + thickness);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }
  return canvas;
}

function buildWingCanvas(): HTMLCanvasElement {
  const [canvas, ctx] = createCanvas(512, 512);
  ctx.scale(0.5, 0.5);
  ctx.fillStyle = '#e5e3de';
  ctx.fillRect(0, 0, 1024, 1024);

  // Leading-edge brushed aluminum slats
  const leGrad = ctx.createLinearGradient(0, 0, 170, 0);
  leGrad.addColorStop(0, '#cfd4dc');
  leGrad.addColorStop(1, '#e8e7e3');
  ctx.fillStyle = leGrad;
  ctx.fillRect(0, 0, 170, 1024);

  // Darker structural wingbox panels
  ctx.fillStyle = '#d3d5da';
  ctx.fillRect(210, 0, 440, 1024);

  ctx.strokeStyle = 'rgba(70, 78, 92, 0.25)';
  ctx.lineWidth = 2;
  [170, 210, 650, 790].forEach((x) => {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 1024);
    ctx.stroke();
  });
  for (let y = 64; y < 1024; y += 96) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }
  return canvas;
}

function buildInteriorTextures() {
  const [woodC, wCtx] = createCanvas(512, 512);
  wCtx.fillStyle = '#2d2016';
  wCtx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 2) {
    const tone = Math.max(18, Math.min(72, 42 + Math.sin(y * 0.07) * 11 + Math.cos(y * 0.19) * 5));
    wCtx.fillStyle = `rgb(${tone + 15}, ${tone + 2}, ${Math.max(10, tone - 12)})`;
    wCtx.fillRect(0, y, 512, 2);
  }

  const [travC, tCtx] = createCanvas(512, 512);
  const [travB, tbCtx] = createCanvas(512, 512);
  tCtx.fillStyle = '#dfd5c5';
  tCtx.fillRect(0, 0, 512, 512);
  tbCtx.fillStyle = '#808080';
  tbCtx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 3) {
    const n = Math.sin(y * 0.03) * 8 + Math.sin(y * 0.11) * 4 + Math.cos(y * 0.27) * 2;
    const shade = Math.round(218 + n);
    tCtx.fillStyle = `rgba(${shade}, ${shade - 10}, ${shade - 24}, 0.42)`;
    tCtx.fillRect(0, y, 512, 3);
    const bShade = Math.round(128 + n * 1.4);
    tbCtx.fillStyle = `rgb(${bShade}, ${bShade}, ${bShade})`;
    tbCtx.fillRect(0, y, 512, 3);
  }

  const [leaC, lCtx] = createCanvas(256, 256);
  const [leaB, lbCtx] = createCanvas(256, 256);
  lCtx.fillStyle = '#e8e0d4';
  lCtx.fillRect(0, 0, 256, 256);
  lbCtx.fillStyle = '#808080';
  lbCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 6) {
    for (let x = 0; x < 256; x += 6) {
      const alt = ((x + y) / 6) % 2 === 0;
      lCtx.fillStyle = alt ? 'rgba(255,255,255,0.1)' : 'rgba(115,98,78,0.08)';
      lCtx.fillRect(x, y, 5, 5);
      lbCtx.fillStyle = alt ? '#909090' : '#707070';
      lbCtx.fillRect(x, y, 5, 5);
    }
  }

  const [carC, cCtx] = createCanvas(256, 256);
  cCtx.fillStyle = '#d7ccbc';
  cCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 4) {
    cCtx.fillStyle = y % 8 === 0 ? 'rgba(145, 126, 98, 0.15)' : 'rgba(255, 249, 240, 0.12)';
    cCtx.fillRect(0, y, 256, 2);
  }

  return {
    woodMap: finalizeTexture(woodC, 2, 2, true),
    travertineMap: finalizeTexture(travC, 2, 2, true),
    travertineBump: finalizeTexture(travB, 2, 2, false),
    leatherMap: finalizeTexture(leaC, 3, 3, true),
    leatherBump: finalizeTexture(leaB, 3, 3, false),
    carpetMap: finalizeTexture(carC, 6, 18, true),
  };
}

function buildFanCanvas(): HTMLCanvasElement {
  const [canvas, ctx] = createCanvas(256, 256);
  const cx = 128;
  const cy = 128;
  ctx.fillStyle = '#0d1119';
  ctx.fillRect(0, 0, 256, 256);

  const blades = 22;
  for (let i = 0; i < blades; i += 1) {
    const a = (i / blades) * Math.PI * 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);
    const grad = ctx.createLinearGradient(0, -18, 0, -122);
    grad.addColorStop(0, '#1e2431');
    grad.addColorStop(0.65, '#465063');
    grad.addColorStop(1, '#262d3b');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(-6, -20);
    ctx.quadraticCurveTo(8, -72, 12, -122);
    ctx.lineTo(-2, -122);
    ctx.quadraticCurveTo(-8, -72, -10, -20);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  ctx.beginPath();
  ctx.arc(cx, cy, 30, 0, Math.PI * 2);
  ctx.fillStyle = '#181e29';
  ctx.fill();
  ctx.strokeStyle = '#9aa4b5';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, 18, 0.2, 2.3);
  ctx.stroke();

  return canvas;
}

export function getAirbusTextures(): AirbusTexturePack {
  if (cachedPack) {
    return cachedPack;
  }
  const interior = buildInteriorTextures();
  const fuselageTex = finalizeTexture(buildFuselageLiveryCanvas(), 1, 1, true);
  fuselageTex.wrapT = THREE.RepeatWrapping;
  cachedPack = {
    fuselageMap: fuselageTex,
    tailMap: finalizeTexture(buildTailLiveryCanvas(), 1, 1, true),
    wingMap: finalizeTexture(buildWingCanvas(), 1, 1, true),
    fanMap: finalizeTexture(buildFanCanvas(), 1, 1, true),
    ...interior,
  };
  return cachedPack;
}

export function disposeAirbusTextures(): void {
  if (!cachedPack) {
    return;
  }
  Object.values(cachedPack).forEach((tex) => tex.dispose());
  cachedPack = null;
}
