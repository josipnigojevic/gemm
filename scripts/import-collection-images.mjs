import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import { basename, join, resolve } from "node:path";
import sharp from "sharp";

const specimens = JSON.parse(await readFile(new URL("../content/specimens.json", import.meta.url), "utf8"));
const imageWidths = JSON.parse(await readFile(new URL("../content/image-widths.json", import.meta.url), "utf8"));
const imageMapping = specimens.map(({ photo, ...specimen }) => ({ ...specimen, source: photo }));

const inputArgument = process.argv[2];
if (!inputArgument) {
  throw new Error("Uporaba: node scripts/import-collection-images.mjs /putanja/do/mape-s-fotografijama");
}

const inputDirectory = resolve(inputArgument);
const outputDirectory = join(process.cwd(), "public", "images", "minerals");
const documentationDirectory = join(process.cwd(), "docs");
const mappingGridPath = join(documentationDirectory, "mineral-image-mapping.jpg");

const uniqueSources = new Set(imageMapping.map(({ source }) => source));
const uniqueSlugs = new Set(imageMapping.map(({ slug }) => slug));
if (imageMapping.length !== 24 || uniqueSources.size !== 24 || uniqueSlugs.size !== 24) {
  throw new Error("Mapiranje mora sadržavati točno 24 jedinstvene fotografije i 24 jedinstvena sluga.");
}

await Promise.all(imageMapping.map(({ source }) => access(join(inputDirectory, source))));
await mkdir(outputDirectory, { recursive: true });
await mkdir(documentationDirectory, { recursive: true });

for (const mineral of imageMapping) {
  await sharp(join(inputDirectory, mineral.source))
    .rotate()
    .resize({ width: 1800, height: 1800, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 86, progressive: true, mozjpeg: true })
    .toFile(join(outputDirectory, `${mineral.slug}.jpg`));

  for (const width of imageWidths) {
    await sharp(join(inputDirectory, mineral.source))
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 80, effort: 6 })
      .toFile(join(outputDirectory, `${mineral.slug}-${width}.webp`));
  }
}

const escapeXml = (value) => value
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;");

const canvasWidth = 3200;
const outerPadding = 70;
const headerHeight = 230;
const columns = 4;
const gap = 38;
const cardWidth = Math.floor((canvasWidth - (outerPadding * 2) - (gap * (columns - 1))) / columns);
const photoHeight = 600;
const labelHeight = 170;
const cardHeight = photoHeight + labelHeight;
const rows = Math.ceil(imageMapping.length / columns);
const canvasHeight = headerHeight + outerPadding + (rows * cardHeight) + ((rows - 1) * gap) + outerPadding;
const composites = [];

const header = Buffer.from(`
  <svg width="${canvasWidth}" height="${headerHeight}" xmlns="http://www.w3.org/2000/svg">
    <rect width="100%" height="100%" fill="#202824"/>
    <text x="70" y="100" fill="#f3f0e8" font-family="Georgia, serif" font-size="68">Zbirka minerala</text>
    <text x="70" y="170" fill="#aebcb3" font-family="Arial, Helvetica, sans-serif" font-size="36">Mapiranje 24 fotografije: broj, naziv i izvorna datoteka</text>
  </svg>
`);
composites.push({ input: header, left: 0, top: 0 });

for (const [position, mineral] of imageMapping.entries()) {
  const column = position % columns;
  const row = Math.floor(position / columns);
  const left = outerPadding + (column * (cardWidth + gap));
  const top = headerHeight + outerPadding + (row * (cardHeight + gap));
  const image = await sharp(join(outputDirectory, `${mineral.slug}.jpg`))
    .resize({ width: cardWidth, height: photoHeight, fit: "contain", background: "#ece8df" })
    .toBuffer();
  const shortSource = basename(mineral.source);
  const label = Buffer.from(`
    <svg width="${cardWidth}" height="${labelHeight}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#31453a"/>
      <text x="32" y="68" fill="#f7f3ea" font-family="Arial, Helvetica, sans-serif" font-size="42" font-weight="700">${String(mineral.index).padStart(2, "0")} — ${escapeXml(mineral.name)}</text>
      <text x="32" y="126" fill="#dfe5e0" font-family="Arial, Helvetica, sans-serif" font-size="32">${shortSource}</text>
    </svg>
  `);

  composites.push({ input: image, left, top });
  composites.push({ input: label, left, top: top + photoHeight });
}

await sharp({
  create: {
    width: canvasWidth,
    height: canvasHeight,
    channels: 3,
    background: "#d8d2c6",
  },
})
  .composite(composites)
  .jpeg({ quality: 91, progressive: true, mozjpeg: true })
  .toFile(mappingGridPath);

const tableRows = imageMapping
  .map(({ index, name, slug, source }) => `| ${index} | ${name} | \`/minerali/${slug}\` | \`${source}\` | \`public/images/minerals/${slug}.jpg\` |`)
  .join("\n");

await writeFile(join(documentationDirectory, "mineral-image-mapping.md"), `# Mapiranje fotografija zbirke

Svaka od 24 dostavljene fotografije pridružena je točno jednom primjerku. Tablicu i mrežu izrađuje \`pnpm import:collection-images\` iz \`content/specimens.json\`.

![Označena mreža svih 24 fotografija](mineral-image-mapping.jpg)

| Br. | Primjerak | Trajna adresa | Izvorna fotografija | Datoteka na webu |
|---:|---|---|---|---|
${tableRows}

Izvor fotografija: Privatna zbirka; fotografiju dostavio vlasnik zbirke.

Mapiranje je 23. prosinca 2026. usklađeno s fotografijama označene kutije zbirke. Vrste nisu potvrđene mineraloškim laboratorijskim ispitivanjem.
`, "utf8");

console.log(`Uvezeno ${imageMapping.length} fotografija iz ${inputDirectory}.`);
console.log(`Mreža mapiranja: ${mappingGridPath}`);
