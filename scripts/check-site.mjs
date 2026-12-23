import { readFile } from "node:fs/promises";

// Provjera pokrenute stranice: node scripts/check-site.mjs http://localhost:3000
const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const specimens = JSON.parse(await readFile(new URL("../content/specimens.json", import.meta.url), "utf8"));
const problems = [];
const check = (condition, message) => { if (!condition) problems.push(message); };
const decode = (html) => html.replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&#x27;/g, "'");
const text = (html) => decode(html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " "));
const sections = ["Kemijski sastav", "Kako nastaje?", "Gdje se pronalazi?", "Povijest i uporaba", "Zanimljivosti"];

const statusCache = new Map();
async function status(path) {
  if (!statusCache.has(path)) statusCache.set(path, fetch(base + path).then(async (r) => { await r.arrayBuffer(); return r.status; }));
  return statusCache.get(path);
}

const unique = (key) => new Set(specimens.map((specimen) => specimen[key])).size;
for (const key of ["index", "name", "slug", "photo"]) check(unique(key) === 24, `${key}: nema 24 jedinstvene vrijednosti`);

async function checkLinksAndImages(path, html) {
  const ids = new Set([...html.matchAll(/ id="([^"]+)"/g)].map((match) => match[1]));
  for (const [, raw] of html.matchAll(/<a [^>]*href="([^"]+)"/g)) {
    const href = decode(raw);
    if (href.startsWith("#")) check(ids.has(href.slice(1)), `${path}: nema sidra ${href}`);
    else if (href.startsWith("/")) check((await status(href.split("#")[0])) === 200, `${path}: neispravna poveznica ${href}`);
  }
  for (const [tag] of html.matchAll(/<img [^>]*>/g)) {
    check(/alt="[^"]{15,}"/.test(tag), `${path}: slika bez opisa`);
    check((await status(decode(tag.match(/ src="([^"]+)"/)[1]))) === 200, `${path}: slika se ne učitava`);
    for (const candidate of decode(tag.match(/srcSet="([^"]+)"/i)?.[1] ?? "").split(", ")) {
      check(candidate && (await status(candidate.split(" ")[0])) === 200, `${path}: neispravan srcset ${candidate}`);
    }
  }
}

const homeResponse = await fetch(`${base}/`);
const home = await homeResponse.text();
check(homeResponse.status === 200, "naslovnica ne radi");
await checkLinksAndImages("/", home);
for (const { slug, name } of specimens) {
  const card = home.match(new RegExp(`<a class="group block" href="/minerali/${slug}">[\\s\\S]*?</a>`))?.[0] ?? "";
  check(text(card).includes(name) && card.includes(`/${slug}-480.webp`), `kartica ${slug}: krivi naziv ili slika`);
}

const seen = { title: new Set(), description: new Set(), alt: new Set() };
for (const { slug, name } of specimens) {
  const path = `/minerali/${slug}`;
  const response = await fetch(base + path);
  const html = await response.text();
  const body = text(html);
  const attribute = (pattern) => decode(html.match(pattern)?.[1] ?? "");
  check(response.status === 200, `${path}: ${response.status}`);
  check(text(attribute(/<h1[^>]*>([\s\S]*?)<\/h1>/)) === name, `${path}: h1`);
  check((html.match(/<h1/g) ?? []).length === 1, `${path}: broj h1`);
  const title = attribute(/<title>([^<]*)/);
  check(title === `${name} – Zbirka minerala`, `${path}: naslov „${title}”`);
  check(attribute(/<link rel="canonical" href="([^"]+)/).endsWith(path), `${path}: canonical`);
  for (const property of ["og:title", "og:description", "og:image", "og:url"]) check(html.includes(`property="${property}"`), `${path}: ${property}`);
  const images = [...html.matchAll(/<img [^>]*>/g)];
  check(images.length === 1 && images[0][0].includes(`/${slug}-480.webp`), `${path}: mora imati točno jednu svoju fotografiju`);
  seen.title.add(title);
  seen.description.add(attribute(/<meta name="description" content="([^"]+)/));
  seen.alt.add(attribute(/<img [^>]*alt="([^"]+)/));
  for (const section of sections) check(body.includes(section), `${path}: nedostaje „${section}”`);
  check(body.includes("Privatna zbirka") && body.includes("fotografiju dostavio vlasnik zbirke"), `${path}: izvor fotografije`);
  check(!/[₀-₉]/.test(body), `${path}: indeks nije prikazan kao <sub>`);
  check(!/\b(lorem|ipsum|Lorem|Ipsum|TODO|undefined)\b|\[object/.test(body), `${path}: privremeni tekst`);
  await checkLinksAndImages(path, html);
}
for (const [key, values] of Object.entries(seen)) check(values.size === 24 && !values.has(""), `${key}: vrijednosti nisu jedinstvene`);

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
check((sitemap.match(/<loc>/g) ?? []).length === 25, "sitemap nema 25 adresa");
for (const { slug } of specimens) check(sitemap.includes(`/minerali/${slug}</loc>`), `sitemap: ${slug}`);
check((await status("/robots.txt")) === 200, "robots.txt");
check((await status("/og.jpg")) === 200, "og.jpg");
check((await status("/api/health")) === 200, "api/health");
check((await status("/minerali/ne-postoji")) === 404, "nepoznati slug ne vraća 404");

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`U redu: 24 stranice, ${statusCache.size} provjerenih adresa i slika na ${base}.`);
