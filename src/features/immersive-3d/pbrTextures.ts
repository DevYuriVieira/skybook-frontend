import * as THREE from 'three';

function makeCanvas(width: number, height: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('2D canvas unavailable');
  }
  return [canvas, ctx];
}

function toTexture(canvas: HTMLCanvasElement, repeatX: number, repeatY: number, isColor = true): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export interface MaterialTextureSet {
  woodMap: THREE.CanvasTexture;
  marbleMap: THREE.CanvasTexture;
  marbleBump: THREE.CanvasTexture;
  fabricMap: THREE.CanvasTexture;
  fabricBump: THREE.CanvasTexture;
  carpetMap: THREE.CanvasTexture;
}

let cachedSet: MaterialTextureSet | null = null;

export function getCabinTextures(): MaterialTextureSet {
  if (cachedSet) {
    return cachedSet;
  }

  const [woodCanvas, wCtx] = makeCanvas(512, 512);
  wCtx.fillStyle = '#332419';
  wCtx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 2) {
    const wave = Math.sin(y * 0.06) * 14 + Math.sin(y * 0.23) * 6;
    const tone = Math.max(20, Math.min(82, 48 + wave));
    wCtx.fillStyle = `rgb(${tone + 14}, ${tone}, ${Math.max(12, tone - 14)})`;
    wCtx.fillRect(0, y, 512, 2);
  }
  wCtx.strokeStyle = 'rgba(18, 11, 7, 0.35)';
  wCtx.lineWidth = 2;
  for (let i = 64; i < 512; i += 64) {
    wCtx.beginPath();
    wCtx.moveTo(0, i);
    wCtx.lineTo(512, i);
    wCtx.stroke();
  }

  const [marbleCanvas, mCtx] = makeCanvas(512, 512);
  const [marbleBumpCanvas, mbCtx] = makeCanvas(512, 512);
  mCtx.fillStyle = '#dfd5c3';
  mCtx.fillRect(0, 0, 512, 512);
  mbCtx.fillStyle = '#808080';
  mbCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 38; i += 1) {
    const yStart = (i / 38) * 512;
    mCtx.strokeStyle = i % 3 === 0 ? 'rgba(155, 134, 105, 0.28)' : 'rgba(248, 243, 232, 0.36)';
    mCtx.lineWidth = 1.5 + (i % 4) * 1.4;
    mbCtx.strokeStyle = 'rgba(105, 105, 105, 0.45)';
    mbCtx.lineWidth = 2;
    mCtx.beginPath();
    mbCtx.beginPath();
    for (let x = 0; x <= 512; x += 16) {
      const offset = Math.sin(x * 0.02 + i * 1.7) * 16 + Math.cos(x * 0.05 - i) * 7;
      if (x === 0) {
        mCtx.moveTo(x, yStart + offset);
        mbCtx.moveTo(x, yStart + offset);
      } else {
        mCtx.lineTo(x, yStart + offset);
        mbCtx.lineTo(x, yStart + offset);
      }
    }
    mCtx.stroke();
    mbCtx.stroke();
  }

  const [fabricCanvas, fCtx] = makeCanvas(256, 256);
  const [fabricBumpCanvas, fbCtx] = makeCanvas(256, 256);
  fCtx.fillStyle = '#e7dfd3';
  fCtx.fillRect(0, 0, 256, 256);
  fbCtx.fillStyle = '#808080';
  fbCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 8) {
    for (let x = 0; x < 256; x += 8) {
      const alt = ((x + y) / 8) % 2 === 0;
      fCtx.fillStyle = alt ? 'rgba(255,255,255,0.12)' : 'rgba(120,104,84,0.09)';
      fCtx.fillRect(x, y, 7, 7);
      fbCtx.fillStyle = alt ? '#969696' : '#6c6c6c';
      fbCtx.fillRect(x, y, 7, 7);
    }
  }
  fCtx.strokeStyle = 'rgba(130, 112, 86, 0.2)';
  fCtx.lineWidth = 1;
  for (let i = -256; i < 512; i += 32) {
    fCtx.beginPath();
    fCtx.moveTo(i, 0);
    fCtx.lineTo(i + 256, 256);
    fCtx.moveTo(i + 256, 0);
    fCtx.lineTo(i, 256);
    fCtx.stroke();
  }

  const [carpetCanvas, cCtx] = makeCanvas(256, 256);
  cCtx.fillStyle = '#ddd3c4';
  cCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 4) {
    cCtx.fillStyle = y % 8 === 0 ? 'rgba(164, 144, 114, 0.14)' : 'rgba(255, 250, 240, 0.14)';
    cCtx.fillRect(0, y, 256, 2);
  }

  cachedSet = {
    woodMap: toTexture(woodCanvas, 2, 2, true),
    marbleMap: toTexture(marbleCanvas, 2, 2, true),
    marbleBump: toTexture(marbleBumpCanvas, 2, 2, false),
    fabricMap: toTexture(fabricCanvas, 3, 3, true),
    fabricBump: toTexture(fabricBumpCanvas, 3, 3, false),
    carpetMap: toTexture(carpetCanvas, 6, 18, true),
  };

  return cachedSet;
}

export function disposeCabinTextures(): void {
  if (!cachedSet) {
    return;
  }
  Object.values(cachedSet).forEach((tex) => tex.dispose());
  cachedSet = null;
}
