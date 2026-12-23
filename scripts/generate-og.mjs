import { join } from "node:path";
import sharp from "sharp";

// Slika za dijeljenje sastavljena je isključivo od stvarnih fotografija iz zbirke.
const width = 1200;
const height = 630;
const tile = 315;
const slugs = ["ametist", "tirkiz", "argonit", "jaspis-dalmatinac"];
const images = join(process.cwd(), "public", "images", "minerals");

const photos = await Promise.all(
  slugs.map(async (slug, position) => ({
    input: await sharp(join(images, `${slug}.jpg`)).resize(tile, tile, { fit: "cover" }).toBuffer(),
    left: width - tile * 2 + (position % 2) * tile,
    top: Math.floor(position / 2) * tile,
  })),
);

const title = Buffer.from(`
  <svg width="${width - tile * 2}" height="${height}" xmlns="http://www.w3.org/2000/svg">
    <g font-family="Georgia, serif" fill="#202824">
      <text x="60" y="290" font-size="92" letter-spacing="-2">Zbirka</text>
      <text x="60" y="384" font-size="92" letter-spacing="-2">minerala</text>
    </g>
    <text x="62" y="452" font-family="Helvetica, Arial, sans-serif" font-size="30" fill="#56605a">24 minerala, stijena i dragulja</text>
  </svg>`);

await sharp({ create: { width, height, channels: 3, background: "#f3f0e8" } })
  .composite([...photos, { input: title, left: 0, top: 0 }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(join(process.cwd(), "public", "og.jpg"));
