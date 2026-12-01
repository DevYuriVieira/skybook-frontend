import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright-core';

const IMAGES_DIR = path.resolve('public/images');
const OPT_DIR = path.join(IMAGES_DIR, 'opt');
const TARGET_WIDTHS = [640, 1280];

async function launchBrowser() {
  for (const channel of ['chrome', 'msedge', undefined]) {
    try {
      return await chromium.launch({ headless: true, ...(channel ? { channel } : {}) });
    } catch {
      // Try next available Chromium channel.
    }
  }
  throw new Error('No Chromium/Chrome/Edge browser executable found.');
}

async function run() {
  await fs.mkdir(OPT_DIR, { recursive: true });
  const entries = (await fs.readdir(IMAGES_DIR)).filter((f) => f.endsWith('.jpg'));

  const browser = await launchBrowser();
  const page = await browser.newPage();

  let originalBytes = 0;
  let optimized1280Bytes = 0;
  let optimized640Bytes = 0;

  for (const filename of entries) {
    const filePath = path.join(IMAGES_DIR, filename);
    const stat = await fs.stat(filePath);
    originalBytes += stat.size;

    const base64 = (await fs.readFile(filePath)).toString('base64');
    const slug = filename.replace(/\.jpg$/i, '');

    const isSecondaryOrExp = /-editorial$/i.test(slug) || /^exp-/i.test(slug);

    const variants = await page.evaluate(
      async ({ b64, widths, secondary }) => {
        const img = new Image();
        img.src = `data:image/jpeg;base64,${b64}`;
        await img.decode();

        const results = {};
        const maxNat = Math.max(img.naturalWidth, img.naturalHeight);
        for (const targetW of widths) {
          const maxEdge = secondary
            ? (targetW <= 640 ? 580 : 880)
            : (targetW <= 640 ? 640 : 1240);
          const scale = Math.min(1, maxEdge / maxNat);
          const w = Math.max(1, Math.round(img.naturalWidth * scale));
          const h = Math.max(1, Math.round(img.naturalHeight * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, 0, 0, w, h);
          const q = secondary ? (targetW <= 640 ? 0.64 : 0.66) : (targetW <= 640 ? 0.70 : 0.72);
          const dataUrl = canvas.toDataURL('image/webp', q);
          results[targetW] = dataUrl.split(',')[1];
        }
        return results;
      },
      { b64: base64, widths: TARGET_WIDTHS, secondary: isSecondaryOrExp }
    );

    for (const w of TARGET_WIDTHS) {
      const outBuf = Buffer.from(variants[w], 'base64');
      await fs.writeFile(path.join(OPT_DIR, `${slug}-${w}.webp`), outBuf);
      if (w === 1280) optimized1280Bytes += outBuf.length;
      if (w === 640) optimized640Bytes += outBuf.length;
    }
  }

  await browser.close();

  const mb = (n) => (n / (1024 * 1024)).toFixed(2);
  console.log(`Processed ${entries.length} editorial photographs:`);
  console.log(`  Original JPG total : ${mb(originalBytes)} MB`);
  console.log(
    `  WebP 1280w total   : ${mb(optimized1280Bytes)} MB (-${Math.round((1 - optimized1280Bytes / originalBytes) * 100)}%)`
  );
  console.log(
    `  WebP  640w total   : ${mb(optimized640Bytes)} MB (-${Math.round((1 - optimized640Bytes / originalBytes) * 100)}%)`
  );
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
