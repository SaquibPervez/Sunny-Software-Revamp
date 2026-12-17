// One-shot script: partner logos → white bg removed (border flood fill),
// all logos normalized to a uniform size with transparent background.
import sharp from 'sharp';
import fs from 'fs';

const partnerFiles = [
  'care-hospitals',
  'max-healthcare',
  'manipal-hospitals',
  'fortis',
  'medanta',
].map((n) => `public/images/partners/${n}.png`);

const stackFiles = fs
  .readdirSync('public/stack-logos')
  .filter((f) => f.endsWith('.png'))
  .map((f) => `public/stack-logos/${f}`);

const PARTNER_SIZE = { w: 600, h: 300 };
const STACK_SIZE = { w: 684, h: 256 };

/**
 * Removes border-connected white background pixels (flood fill from the
 * image edges) so inner white details (text on colored badges etc.) stay.
 */
async function removeWhiteBg(file) {
  const { data, info } = await sharp(file)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  const count = width * height;
  const rgb = (i) => (data[i] + data[i + 1] + data[i + 2]) / 3;
  const idx = (x, y) => (y * width + x) * channels;

  // Typed-array queue for the BFS (up to 4M entries ≈ 32MB, fine).
  const qx = new Int32Array(count);
  const qy = new Int32Array(count);
  let head = 0;
  let tail = 0;
  const visited = new Uint8Array(count);

  const isBg = (x, y) => {
    const i = idx(x, y);
    // "whitish" enough to be background
    return data[i] > 200 && data[i + 1] > 200 && data[i + 2] > 200;
  };

  const seed = (x, y) => {
    const p = y * width + x;
    if (visited[p]) return;
    visited[p] = 1;
    qx[tail] = x;
    qy[tail] = y;
    tail++;
  };

  for (let x = 0; x < width; x++) {
    if (isBg(x, 0)) seed(x, 0);
    if (isBg(x, height - 1)) seed(x, height - 1);
  }
  for (let y = 0; y < height; y++) {
    if (isBg(0, y)) seed(0, y);
    if (isBg(width - 1, y)) seed(width - 1, y);
  }

  while (head < tail) {
    const x = qx[head];
    const y = qy[head];
    head++;
    const i = idx(x, y);
    const b = rgb(i);
    if (b >= 232) {
      // Definitely background → fully transparent
      data[i + 3] = 0;
    } else {
      // Near-white edge pixels → fade out gradually (soft edge)
      const fade = (b - 200) / 32; // 200→0 (transparent) … 232→1 (keep)
      data[i + 3] = Math.round(data[i + 3] * fade);
    }
    if (x > 0 && !visited[y * width + x - 1] && isBg(x - 1, y)) seed(x - 1, y);
    if (x < width - 1 && !visited[y * width + x + 1] && isBg(x + 1, y)) seed(x + 1, y);
    if (y > 0 && !visited[(y - 1) * width + x] && isBg(x, y - 1)) seed(x, y - 1);
    if (y < height - 1 && !visited[(y + 1) * width + x] && isBg(x, y + 1)) seed(x, y + 1);
  }

  await sharp(Buffer.from(data), { raw: { width, height, channels } })
    .png()
    .toFile(file);
  console.log(`bg removed: ${file}`);
}

async function normalize(file, { w, h }) {
  const tmp = `${file}.tmp.png`;
  await sharp(file)
    .resize(w, h, { fit: 'contain', withoutEnlargement: true, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(tmp);
  fs.renameSync(tmp, file);
  console.log(`normalized ${w}x${h}: ${file}`);
}

for (const f of partnerFiles) {
  await removeWhiteBg(f);
  await normalize(f, PARTNER_SIZE);
}
for (const f of stackFiles) {
  await normalize(f, STACK_SIZE);
}
console.log('done');
