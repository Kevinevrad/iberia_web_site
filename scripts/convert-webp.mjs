/**
 * Conversion d'images en WebP (exigence du design system).
 *
 * Usage : node scripts/convert-webp.mjs <source> <destination> [largeurMax] [qualité]
 * Exemple : node scripts/convert-webp.mjs /tmp/spain/madrid.jpg src/assets/images/spain/madrid.webp 1200 70
 *
 * Nécessite sharp (devDependency) : npm install
 */
import path from "node:path";
import sharp from "sharp";

const [source, destination, widthArg, qualityArg] = process.argv.slice(2);

if (!source || !destination) {
  console.error(
    "Usage : node scripts/convert-webp.mjs <source> <destination> [largeurMax] [qualité]",
  );
  process.exit(1);
}

const width = Number(widthArg) > 0 ? Number(widthArg) : null;
const quality = Number(qualityArg) > 0 ? Number(qualityArg) : 75;

const output = path.resolve(process.cwd(), destination);

const pipeline = sharp(path.resolve(process.cwd(), source)).webp({
  quality,
  effort: 4,
});

const resized = width ? pipeline.resize({ width, withoutEnlargement: true }) : pipeline;
const info = await resized.toFile(output);

console.log(
  `OK ${path.basename(output)} : ${info.width}x${info.height}px, ${(info.size / 1024).toFixed(0)} ko (qualité ${quality})`,
);