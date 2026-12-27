import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const imageDir = join(root, 'public', 'images');
const projectDir = join(imageDir, 'projects');
await mkdir(projectDir, { recursive: true });

const BLUE = '#2454FF';
const BLACK = '#101010';
const WHITE = '#F5F5F2';
const covers = ['riscv-pipeline', 'space-buck-converter', 'sky130-cmos', 'wireless-power', 'fpga-uart', 'multilevel-inverter', 'kenset-demo'];
for (const name of covers) {
  const sourcePath = join(root, 'src', 'assets', 'covers', `${name}.jpg`);
  if (!existsSync(sourcePath)) continue;
  for (const width of [480, 800, 1200, 1600]) {
    const source = sharp(sourcePath).resize(width, Math.round(width * 3 / 4));
    await source.webp({ quality: 80 }).toFile(join(projectDir, `${name}-${width}.webp`));
    await source.avif({ quality: 53, effort: 4 }).toFile(join(projectDir, `${name}-${width}.avif`));
  }
}

// Build responsive crops from the portfolio portrait when source is present.
const portraitSource = join(root, 'src', 'assets', 'saivarshith-source.jpg');
if (existsSync(portraitSource)) {
  for (const width of [480, 800, 1200]) {
    const base = sharp(portraitSource)
      .extract({ left: 266, top: 0, width: 1024, height: 1024 })
      .resize(width, width);
    await base.webp({ quality: 82, effort: 5 }).toFile(join(imageDir, `saivarshith-square-${width}.webp`));
    await base.avif({ quality: 62, effort: 4 }).toFile(join(imageDir, `saivarshith-square-${width}.avif`));
  }
}

// Open Graph card (1200x630)
const ogSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${BLUE}"/>
  <line x1="60" y1="100" x2="1140" y2="100" stroke="${WHITE}" stroke-opacity="0.4" stroke-width="2"/>
  <text x="60" y="80" font-family="Arial, Helvetica, sans-serif" font-size="28" font-weight="700" fill="${WHITE}">SAIVARSHITHM.DEV / ELECTRICAL ENGINEERING</text>
  <text x="60" y="370" font-family="Arial, Helvetica, sans-serif" font-size="142" font-weight="700" letter-spacing="-8" fill="${WHITE}">Saivarshith</text>
  <text x="60" y="540" font-family="Arial, Helvetica, sans-serif" font-size="142" font-weight="700" letter-spacing="-8" fill="${WHITE}">Mitukula</text>
  <circle cx="1050" cy="450" r="110" fill="${BLACK}"/>
</svg>`);
await sharp(ogSvg).png({ compressionLevel: 9 }).toFile(join(imageDir, 'og.png'));

await writeFile(
  join(root, 'public', 'favicon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${BLUE}"/><path d="M12 48V16h7l13 17 13-17h7v32h-8V29L32 45 20 29v19z" fill="${WHITE}"/></svg>`,
);

console.log('Generated responsive portfolio artwork.');
