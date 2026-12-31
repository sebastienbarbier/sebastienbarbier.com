#!/usr/bin/env node
/**
 * Prepares the photos of the Photos page. The list is src/app/photos/photos.json, newest first.
 *
 *   pnpm photos <folder>   Adds the photos of a folder, named "037 - Title.jpg". New ones go to
 *                          the top of the list: then write their place and alt text there.
 *   pnpm photos            Only updates latest.json, the photos of the home page. Also run by
 *                          `pnpm start` and `pnpm run build`.
 *
 * Also completes the screenshots of the project pages, listed in src/app/projects/screens.json.
 *
 * The originals stay out of the repository. The copies hold no metadata, so no location or date either:
 * the site does not tell when a photo was taken.
 */

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const { tinyImages } = require('./blurry-image');

const ROOT = path.resolve(__dirname, '..');
const LIST = path.join(ROOT, 'src', 'app', 'photos', 'photos.json');
const LATEST = path.join(ROOT, 'src', 'app', 'photos', 'latest.json');
const SCREENS = path.join(ROOT, 'src', 'app', 'projects', 'screens.json');
const OUTPUT = path.join(ROOT, 'src', 'assets', 'photos');
const WIDTHS = [480, 960, 1600, 2400];

const write = (file, data) => fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);

const slugify = (text) =>
  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** The photo as pixels, turned the right way up. Several files are joined from left to right. */
async function open(files) {
  const parts = [];
  for (const file of files) {
    const { data, info } = await sharp(file).rotate().toColourspace('srgb').png({ compressionLevel: 1 }).toBuffer({ resolveWithObject: true });
    parts.push({ input: data, width: info.width, height: info.height });
  }
  if (parts.length === 1) return parts[0];
  const width = parts.reduce((sum, part) => sum + part.width, 0);
  const { height } = parts[0];
  let left = 0;
  const layers = parts.map((part) => ({ input: part.input, top: 0, left: (left += part.width) - part.width }));
  const input = await sharp({ create: { width, height, channels: 3, background: '#000' } }).composite(layers).png({ compressionLevel: 1 }).toBuffer();
  return { input, width, height };
}

async function addFolder(folder) {
  const photos = JSON.parse(fs.readFileSync(LIST, 'utf8'));
  const originals = new Map();
  for (const name of fs.readdirSync(folder).sort()) {
    const [, number, title] = name.match(/^(\d+) - (.+)\.(?:jpe?g|png)$/i) || [];
    if (!number) continue;
    originals.set(number, path.join(folder, name));
    if (photos.some((photo) => photo.files.includes(number))) continue;
    let slug = slugify(title);
    for (let i = 2; photos.some((photo) => photo.slug === slug); i++) slug = `${slugify(title)}-${i}`;
    photos.unshift({ files: [number], slug, title, place: '', alt: '' });
    console.log(`New: ${number} ${title}. Write its place and alt text in photos.json.`);
  }

  fs.mkdirSync(OUTPUT, { recursive: true });
  for (const photo of photos) {
    if (!photo.files.every((number) => originals.has(number))) continue;
    const files = photo.files.map((number) => originals.get(number));
    const { input, width, height } = await open(files);
    const output = (suffix) => path.join(OUTPUT, `${photo.slug}-${suffix}`);
    // Small originals stop at the first size that holds them. Same rule in photo.ts.
    for (const size of WIDTHS.filter((_, i) => i === 0 || WIDTHS[i - 1] < width)) {
      await sharp(input).resize({ width: size, withoutEnlargement: true }).webp({ quality: 80, effort: 5 }).toFile(output(`${size}.webp`));
    }
    // For previews when a link is shared
    await sharp(input).resize({ width: 1200, withoutEnlargement: true }).jpeg({ quality: 80, mozjpeg: true }).toFile(output('1200.jpg'));
    Object.assign(photo, { width, height, ...(await tinyImages(input, { width, height })) });
    console.log(`${photo.slug} ${width}x${height}`);
  }
  write(LIST, photos);
}

(async () => {
  const [folder] = process.argv.slice(2);
  if (folder) await addFolder(path.resolve(folder));
  const photos = JSON.parse(fs.readFileSync(LIST, 'utf8'));
  write(LATEST, photos.slice(0, 4));

  const screens = JSON.parse(fs.readFileSync(SCREENS, 'utf8'));
  for (const screen of Object.values(screens).flat()) {
    const file = path.join(ROOT, 'src', screen.image);
    const { width, height } = await sharp(file).metadata();
    Object.assign(screen, { width, height, ...(await tinyImages(file, { width, height })) });
    const dark = screen.image.replace('.webp', '-dark.webp');
    screen.dark = { image: dark, ...(await tinyImages(path.join(ROOT, 'src', dark), { width, height })) };
  }
  write(SCREENS, screens);

  const missing = photos.filter((photo) => !photo.alt).map((photo) => photo.slug);
  if (missing.length) console.warn(`Photos without alt text: ${missing.join(', ')}`);
  console.log(`${photos.length} photos, the latest is ${photos[0].slug}`);
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
