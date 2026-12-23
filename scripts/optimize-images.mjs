import { readdir, rename } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const mineralDirectory = join(process.cwd(), "public", "images", "minerals");
const filenames = (await readdir(mineralDirectory)).filter((file) => file.endsWith(".jpg"));

for (const filename of filenames) {
  const source = join(mineralDirectory, filename);
  const temporary = `${source}.optimized`;
  await sharp(source)
    .rotate()
    .resize({ width: 1800, height: 1800, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 84, progressive: true, mozjpeg: true })
    .toFile(temporary);
  await rename(temporary, source);
}

console.log(`Optimizirano ${filenames.length} fotografija.`);
