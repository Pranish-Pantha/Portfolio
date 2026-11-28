// Generates the favicon, touch icon and web-app icons in public/ from one SVG definition.
// Run with `npm run icons` after changing the mark or its colors.
import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const colors = {
  tile: '#18181b',
  stem: '#fafaf9',
  bowl: '#2dd4bf',
};

// A geometric "P" on a 64-unit grid: a solid stem and a teal half-disc bowl.
// Straight edges sit on multiples of 4 so they stay crisp at 16, 32 and 48 px.
// The bowl starts under the stem so no seam shows where the two meet.
const glyph = `
  <path d="M23 12h13a12 12 0 0 1 0 24h-13z" fill="${colors.bowl}"/>
  <rect x="16" y="12" width="12" height="40" fill="${colors.stem}"/>`;

// Rounded tile with transparent corners, for browser tabs and the manifest.
const rounded = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="${colors.tile}"/>${glyph}
</svg>
`;

// Full-bleed square for platforms that apply their own mask (iOS, Android maskable).
// The glyph is shrunk to 85% so it sits well inside the maskable safe zone
// (a centered circle 80% of the icon wide).
const square = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="${colors.tile}"/>
  <g transform="translate(4.8 4.8) scale(0.85)">${glyph}</g>
</svg>
`;

const png = (svg, size) =>
  sharp(Buffer.from(svg), { density: (72 * size) / 64 })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toBuffer();

// Minimal ICO container holding PNG-encoded images (supported by every current browser).
function ico(images) {
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, data }, i) => {
    const entry = 6 + 16 * i;
    header.writeUInt8(size >= 256 ? 0 : size, entry);
    header.writeUInt8(size >= 256 ? 0 : size, entry + 1);
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(data.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...images.map((image) => image.data)]);
}

const out = (name) => new URL(`../public/${name}`, import.meta.url);

const icoSizes = [16, 32, 48];
const icoImages = await Promise.all(icoSizes.map(async (size) => ({ size, data: await png(rounded, size) })));

await Promise.all([
  writeFile(out('favicon.svg'), rounded),
  writeFile(out('favicon.ico'), ico(icoImages)),
  writeFile(out('apple-touch-icon.png'), await png(square, 180)),
  writeFile(out('icon-192.png'), await png(rounded, 192)),
  writeFile(out('icon-512.png'), await png(rounded, 512)),
  writeFile(out('icon-maskable-512.png'), await png(square, 512)),
]);

console.log('Icons written to public/');
