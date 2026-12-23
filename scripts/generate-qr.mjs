import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import QRCode from "qrcode";

const specimens = JSON.parse(await readFile(new URL("../content/specimens.json", import.meta.url), "utf8"));

const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
if (!configuredUrl) {
  throw new Error("Postavite NEXT_PUBLIC_SITE_URL u .env prije generiranja QR kodova.");
}

const baseUrl = new URL(configuredUrl);
if (!/^https?:$/.test(baseUrl.protocol)) {
  throw new Error("NEXT_PUBLIC_SITE_URL mora biti potpuna HTTP ili HTTPS adresa.");
}

if (["example.com", "localhost", "127.0.0.1"].includes(baseUrl.hostname)) {
  console.warn(`Upozorenje: kodovi vode na ${baseUrl.origin}. Prije tiska postavite stvarnu domenu.`);
}

const outputDirectory = join(process.cwd(), "generated-qr");
await mkdir(outputDirectory, { recursive: true });

const rows = ["broj,naziv,slug,url,png,svg"];

for (const { index, name, slug } of specimens) {
  const targetUrl = new URL(`/minerali/${slug}`, baseUrl).toString();
  const basename = `${String(index).padStart(2, "0")}-${slug}`;
  const commonOptions = {
    errorCorrectionLevel: "H",
    margin: 4, // Propisana mirna zona od četiri modula.
    color: { dark: "#202824", light: "#ffffff" },
  };

  await Promise.all([
    QRCode.toFile(join(outputDirectory, `${basename}.png`), targetUrl, { ...commonOptions, width: 1200 }),
    QRCode.toFile(join(outputDirectory, `${basename}.svg`), targetUrl, { ...commonOptions, type: "svg" }),
  ]);

  const csvName = `"${name.replaceAll('"', '""')}"`;
  rows.push(`${index},${csvName},${slug},${targetUrl},${basename}.png,${basename}.svg`);
}

await writeFile(join(outputDirectory, "index.csv"), `${rows.join("\n")}\n`, "utf8");
console.log(`Generirano je ${specimens.length} PNG i SVG QR kodova u ${outputDirectory}.`);
