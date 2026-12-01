import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const SRC_DIR = path.resolve('src');
const DIST_ASSETS = path.resolve('dist/assets');
const PUBLIC_DIR = path.resolve('public');
const OPT_IMG_DIR = path.resolve('public/images/opt');
const MEDIA_CATALOG_PATH = path.resolve('src/core/catalog/media.ts');

const MAX_LINES_PER_FILE = 500;
const MAX_ENTRY_GZIP_KB = 120;
const MAX_1280W_TOTAL_MB = 5.5;

function walkFiles(dir, exts) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

const sourceFiles = walkFiles(SRC_DIR, ['.ts', '.tsx']);
const oversized = [];
const anyEscapes = [];

for (const file of sourceFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const lineCount = content.split(/\r?\n/).length;
  if (lineCount >= MAX_LINES_PER_FILE) {
    oversized.push({ file: path.relative(SRC_DIR, file), lineCount });
  }
  if (/(\bas\s+any\b|:\s*any\b)/.test(content)) {
    anyEscapes.push(path.relative(SRC_DIR, file));
  }
}

let entryGzipKb = null;
if (fs.existsSync(DIST_ASSETS)) {
  const indexBundles = fs
    .readdirSync(DIST_ASSETS)
    .filter((f) => /^index-.*\.js$/.test(f));
  if (indexBundles.length > 0) {
    const buf = fs.readFileSync(path.join(DIST_ASSETS, indexBundles[0]));
    entryGzipKb = Number((zlib.gzipSync(buf).length / 1024).toFixed(2));
  }
}

let webp1280Mb = 0;
if (fs.existsSync(OPT_IMG_DIR)) {
  const imgs = fs.readdirSync(OPT_IMG_DIR).filter((f) => f.endsWith('-1280.webp'));
  const totalBytes = imgs.reduce((sum, f) => sum + fs.statSync(path.join(OPT_IMG_DIR, f)).size, 0);
  webp1280Mb = Number((totalBytes / (1024 * 1024)).toFixed(2));
}

const missingMediaAssets = [];
if (fs.existsSync(MEDIA_CATALOG_PATH)) {
  const mediaSrc = fs.readFileSync(MEDIA_CATALOG_PATH, 'utf8');
  for (const match of mediaSrc.matchAll(/src:\s*'(\/images\/([a-z0-9-]+)\.jpg)'/gi)) {
    const [, relSrc, slug] = match;
    if (!fs.existsSync(path.join(PUBLIC_DIR, relSrc))) {
      missingMediaAssets.push(relSrc);
    }
    if (!fs.existsSync(path.join(OPT_IMG_DIR, `${slug}-640.webp`))) {
      missingMediaAssets.push(`/images/opt/${slug}-640.webp`);
    }
    if (!fs.existsSync(path.join(OPT_IMG_DIR, `${slug}-1280.webp`))) {
      missingMediaAssets.push(`/images/opt/${slug}-1280.webp`);
    }
  }
}

console.log('=== Skybook Principal Architecture Budget Report ===');
console.log(`Source files audited     : ${sourceFiles.length}`);
console.log(`Files >= ${MAX_LINES_PER_FILE} lines     : ${oversized.length}`);
console.log(`Explicit any escapes     : ${anyEscapes.length}`);
if (entryGzipKb !== null) {
  console.log(`Main index.js gzip size  : ${entryGzipKb} KB (limit: ${MAX_ENTRY_GZIP_KB} KB)`);
}
console.log(`Optimized 1280w WebP     : ${webp1280Mb} MB (limit: ${MAX_1280W_TOTAL_MB} MB)`);
console.log(`Missing media assets     : ${missingMediaAssets.length}`);

const failed =
  oversized.length > 0 ||
  anyEscapes.length > 0 ||
  missingMediaAssets.length > 0 ||
  (entryGzipKb !== null && entryGzipKb > MAX_ENTRY_GZIP_KB) ||
  webp1280Mb > MAX_1280W_TOTAL_MB;

if (oversized.length > 0) console.error('Oversized files:', oversized);
if (anyEscapes.length > 0) console.error('Type escapes:', anyEscapes);
if (missingMediaAssets.length > 0) console.error('Missing media files:', missingMediaAssets);
if (failed) process.exit(1);
console.log('Architecture budgets PASSED.');
