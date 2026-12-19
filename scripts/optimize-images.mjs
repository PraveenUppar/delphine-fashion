// Usage: put full-size originals in source-images/<folder>/<name>.webp, run `npm run images`.
// Writes web-sized WebP into public/images/<folder>/. Originals are gitignored.
import sharp from "sharp";
import { readdirSync, mkdirSync, statSync } from "node:fs";
const width = { models: 900, looks: 1000, label: 900 };
for (const dir of Object.keys(width)) {
  mkdirSync(`public/images/${dir}`, { recursive: true });
  for (const f of readdirSync(`source-images/${dir}`).filter((n) => /\.(webp|png|jpe?g)$/i.test(n))) {
    const out = `public/images/${dir}/${f.replace(/\.\w+$/, ".webp")}`;
    await sharp(`source-images/${dir}/${f}`).resize({ width: width[dir], withoutEnlargement: true }).webp({ quality: 80, effort: 5 }).toFile(out);
    console.log(out, Math.round(statSync(out).size / 1024) + " KB");
  }
}
