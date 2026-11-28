// Renders the PNG icons and favicon.ico from brand/logo.svg and public/favicon.svg.
// Run after changing the logo: npm run brand
import { readFileSync, writeFileSync } from 'node:fs';
import { Resvg } from '@resvg/resvg-js';

const square = readFileSync(new URL('../brand/logo.svg', import.meta.url), 'utf8'); // full bleed
const rounded = readFileSync(new URL('../public/favicon.svg', import.meta.url), 'utf8');
const out = (name) => new URL(`../public/${name}`, import.meta.url);
const png = (svg, size) => new Resvg(svg, { fitTo: { mode: 'width', value: size } }).render().asPng();

writeFileSync(out('apple-touch-icon.png'), png(square, 180)); // iOS rounds it itself
writeFileSync(out('icon-192.png'), png(rounded, 192));
writeFileSync(out('icon-512.png'), png(rounded, 512));
writeFileSync(out('icon-maskable-512.png'), png(square, 512)); // Android crops it to its own shape

// favicon.ico: PNG images inside an ICO container (16, 32, 48).
const sizes = [16, 32, 48];
const images = sizes.map((s) => png(rounded, s));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
  const e = 6 + 16 * i;
  header.writeUInt8(s, e);
  header.writeUInt8(s, e + 1);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(images[i].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += images[i].length;
});
writeFileSync(out('favicon.ico'), Buffer.concat([header, ...images]));
console.log('icons written to public/');
