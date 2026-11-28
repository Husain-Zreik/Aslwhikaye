// Renders the icons from the brand's wax seal (brand/seal.png, cut from the jar label photo).
// Run after changing the seal: npm run brand
import { readFileSync, writeFileSync } from 'node:fs';
import { Resvg } from '@resvg/resvg-js';

const seal = readFileSync(new URL('../brand/seal.png', import.meta.url)).toString('base64');
const out = (name) => new URL(`../public/${name}`, import.meta.url);

// The seal alone (a disc on transparent), and the seal on the label's cream (full-bleed square,
// the seal inside the 80% safe zone that Android masks and iOS rounds).
const alone = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <image href="data:image/png;base64,${seal}" x="6" y="6" width="500" height="500"/></svg>`;
const onCream = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="#F2ECDD"/>
  <image href="data:image/png;base64,${seal}" x="76" y="76" width="360" height="360"/></svg>`;

const png = (svg, size) => new Resvg(svg, { fitTo: { mode: 'width', value: size } }).render().asPng();

writeFileSync(out('apple-touch-icon.png'), png(onCream, 180));
writeFileSync(out('icon-192.png'), png(alone, 192));
writeFileSync(out('icon-512.png'), png(alone, 512));
writeFileSync(out('icon-maskable-512.png'), png(onCream, 512));

// favicon.ico: PNG images inside an ICO container (16, 32, 48).
const sizes = [16, 32, 48];
const images = sizes.map((s) => png(alone, s));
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
