import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import QRCode from "qrcode";

const specimens = [
  ["Fluorit", "fluorit"],
  ["Pustinjska ruža", "pustinjska-ruza"],
  ["Agat", "agat"],
  ["Karneol", "karneol"],
  ["Geoda kvarca", "geoda-kvarca"],
  ["Žuti opal", "zuti-opal"],
  ["Tirkiz", "tirkiz"],
  ["Ametist", "ametist"],
  ["Žuti agat", "zuti-agat"],
  ["Argonit", "argonit"],
  ["Rozi kvarc", "rozi-kvarc"],
  ["Žuti kalcit", "zuti-kalcit"],
  ["Kvarc", "kvarc"],
  ["Stilbit", "stilbit"],
  ["Crni obzidijan", "crni-obsidijan"],
  ["Aventurin", "aventurin"],
  ["Sodalit", "sodalit"],
  ["Tigrovo oko", "tigrovo-oko"],
  ["Mjesečev kamen", "mjesecev-kamen"],
  ["Bazalt", "bazalt"],
  ["Crveni jaspis", "crveni-jaspis"],
  ["Zeleni aventurin", "zeleni-aventurin"],
  ["\"Jagoda\" kvarc", "jagoda-kvarc"],
  ["Jaspis dalmatinac", "jaspis-dalmatinac"],
];

const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
if (!configuredUrl) {
  throw new Error("Postavite NEXT_PUBLIC_SITE_URL u .env prije generiranja QR kodova.");
}

const baseUrl = new URL(configuredUrl);
if (!/^https?:$/.test(baseUrl.protocol)) {
  throw new Error("NEXT_PUBLIC_SITE_URL mora biti potpuna HTTP ili HTTPS adresa.");
}

const outputDirectory = join(process.cwd(), "generated-qr");
await mkdir(outputDirectory, { recursive: true });

const rows = ["broj,naziv,slug,url,png,svg"];

for (const [position, [name, slug]] of specimens.entries()) {
  const targetUrl = new URL(`/minerali/${slug}`, baseUrl).toString();
  const basename = `${String(position + 1).padStart(2, "0")}-${slug}`;
  const commonOptions = {
    errorCorrectionLevel: "H",
    margin: 3,
    color: { dark: "#202824", light: "#ffffff" },
  };

  await Promise.all([
    QRCode.toFile(join(outputDirectory, `${basename}.png`), targetUrl, { ...commonOptions, width: 1200 }),
    QRCode.toFile(join(outputDirectory, `${basename}.svg`), targetUrl, { ...commonOptions, type: "svg" }),
  ]);

  const csvName = `"${name.replaceAll('"', '""')}"`;
  rows.push(`${position + 1},${csvName},${slug},${targetUrl},${basename}.png,${basename}.svg`);
}

await writeFile(join(outputDirectory, "index.csv"), `${rows.join("\n")}\n`, "utf8");
console.log(`Generirano je ${specimens.length} PNG i SVG QR kodova u ${outputDirectory}.`);
