// Regenerates every favicon and app icon from public/favicon.svg (the ADA A mark master).
// Run: node scripts/generate-icons.js
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const ROOT    = path.join(__dirname, '..');
const SOURCE  = path.join(ROOT, 'public', 'favicon.svg');
const APP_DIR = path.join(ROOT, 'app');
const ICONS   = path.join(ROOT, 'public', 'icons');

async function render(svg, size) {
  return sharp(svg, { density: Math.max(72, size * 4) }).resize(size, size).png().toBuffer();
}

async function main() {
  // pngToIco is an ES module default export in v3
  const pngToIco = (await import('png-to-ico')).default;
  const svg = fs.readFileSync(SOURCE);
  // Full-bleed variant: same artwork, no rounded corners (square edge to edge).
  const squareSvg = Buffer.from(svg.toString().replace(' rx="14"', ''));

  fs.mkdirSync(ICONS, { recursive: true });

  const ico = await pngToIco(await Promise.all([16, 32, 48].map(s => render(svg, s))));
  fs.writeFileSync(path.join(APP_DIR, 'favicon.ico'), ico);
  console.log('  ok app/favicon.ico (16, 32, 48)');

  fs.writeFileSync(path.join(APP_DIR, 'icon.png'), await render(svg, 512));
  console.log('  ok app/icon.png (512x512)');

  // flatten guarantees no transparency
  const apple = await sharp(await render(squareSvg, 180)).flatten({ background: '#1a1a18' }).png().toBuffer();
  fs.writeFileSync(path.join(APP_DIR, 'apple-icon.png'), apple);
  console.log('  ok app/apple-icon.png (180x180, full bleed)');

  for (const size of [192, 512]) {
    fs.writeFileSync(path.join(ICONS, `icon-${size}.png`), await render(svg, size));
    console.log(`  ok public/icons/icon-${size}.png`);
  }
}

main().catch(err => { console.error(err); process.exit(1); });
