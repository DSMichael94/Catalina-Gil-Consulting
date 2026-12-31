/**
 * Genera los activos raster a partir de public/favicon.svg:
 *  - favicon-32.png, favicon.ico
 *  - apple-touch-icon.png (180x180)
 *  - icon-192.png, icon-512.png
 *  - og-default.png (1200x630)
 *
 * Uso: npm run assets
 */
import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');
const faviconSvg = await readFile(path.join(publicDir, 'favicon.svg'));

// Cerebro animado (funny_brain.svg): se incrusta su contenido interno en la
// imagen OG; sharp renderiza el primer fotograma.
const brainRaw = await readFile(path.join(root, 'funny_brain.svg'), 'utf8');
const brainInner = brainRaw
  .replace(/^[\s\S]*?<svg[^>]*>/, '')
  .replace(/<\/svg>\s*$/, '');

/** Renderiza el favicon a un PNG del tamaño indicado. */
const renderIcon = async (size) =>
  sharp(faviconSvg, { density: 384 }).resize(size, size).png().toBuffer();

// ── Iconos ──────────────────────────────────────────────────────────────────
const png32 = await renderIcon(32);
await writeFile(path.join(publicDir, 'favicon-32.png'), png32);
await writeFile(path.join(publicDir, 'apple-touch-icon.png'), await renderIcon(180));
await writeFile(path.join(publicDir, 'icon-192.png'), await renderIcon(192));
await writeFile(path.join(publicDir, 'icon-512.png'), await renderIcon(512));

// ── favicon.ico (PNG embebido en un contenedor ICO) ─────────────────────────
const icoHeader = Buffer.alloc(22);
icoHeader.writeUInt16LE(0, 0); // reserved
icoHeader.writeUInt16LE(1, 2); // type: icon
icoHeader.writeUInt16LE(1, 4); // 1 image
icoHeader.writeUInt8(32, 6); // width
icoHeader.writeUInt8(32, 7); // height
icoHeader.writeUInt8(0, 8); // palette
icoHeader.writeUInt8(0, 9); // reserved
icoHeader.writeUInt16LE(1, 10); // planes
icoHeader.writeUInt16LE(32, 12); // bpp
icoHeader.writeUInt32LE(png32.length, 14); // image size
icoHeader.writeUInt32LE(22, 18); // image offset
await writeFile(path.join(publicDir, 'favicon.ico'), Buffer.concat([icoHeader, png32]));

// ── Imagen Open Graph (1200 x 630) ──────────────────────────────────────────
const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fbf9ff"/>
      <stop offset="1" stop-color="#efe8fb"/>
    </linearGradient>
    <linearGradient id="mark" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#7c3aed"/>
      <stop offset="1" stop-color="#2e1065"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#c4b5fd" stop-opacity=".9"/>
      <stop offset="1" stop-color="#c4b5fd" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="990" cy="180" r="330" fill="url(#glow)"/>
  <circle cx="90" cy="620" r="260" fill="url(#glow)" opacity=".55"/>

  <!-- Marca -->
  <rect x="76" y="70" width="62" height="62" rx="16" fill="url(#mark)"/>
  <text x="106" y="112" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="700" font-size="26" fill="#ffffff">CG</text>
  <text x="154" y="94" font-family="Segoe UI, Arial, sans-serif" font-weight="700" font-size="21" fill="#1f1633">Catalina Gil</text>
  <text x="154" y="119" font-family="Segoe UI, Arial, sans-serif" font-size="16" letter-spacing="2.2" fill="#6d28d9">PSICOMETRÍA Y TALENTO HUMANO</text>

  <!-- Titular -->
  <text x="76" y="278" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="82" fill="#1f1633">Catalina Gil</text>
  <text x="76" y="348" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="44" fill="#6d28d9">Decisiones sobre personas,</text>
  <text x="76" y="400" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="44" fill="#6d28d9">con evidencia y criterio.</text>

  <text x="76" y="466" font-family="Segoe UI, Arial, sans-serif" font-size="23" fill="#6b5e86">Reclutamiento IT  ·  Evaluación psicométrica  ·  Orientación vocacional</text>

  <!-- Pill URL -->
  <rect x="76" y="512" width="238" height="50" rx="25" fill="#6d28d9"/>
  <text x="195" y="544" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-weight="600" font-size="22" fill="#ffffff">catalinagil.com</text>

  <!-- Cerebro animado (funny_brain.svg): solo la animación, sin fondo ni círculos -->
  <g transform="translate(795 130) scale(0.74)" fill="none">${brainInner}</g>
</svg>`;

await sharp(Buffer.from(ogSvg)).png().toFile(path.join(publicDir, 'og-default.png'));

console.log('✔ Activos generados: favicon-32.png, favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png, og-default.png');
