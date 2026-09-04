# Zbirka minerala

Mobilno usmjerena obrazovna web-zbirka s 24 trajne stranice za minerale, njihove varijetete, mineraloide i stijene. Svaki fizički QR kod vodi izravno na adresu oblika `/minerali/fluorit`.

## Lokalni razvoj

Za razvoj je potreban Node.js 20.9 ili noviji i pnpm 11:

```bash
corepack enable
pnpm install
cp .env.example .env
pnpm dev
```

Otvorite `http://localhost:3000`. Node.js i pnpm potrebni su samo za lokalni razvoj; produkcijski poslužitelj treba isključivo Docker i Docker Compose.

## Produkcijsko pokretanje u Dockeru

```bash
cp .env.example .env
```

U `.env` postavite stvarnu javnu domenu, primjerice:

```env
PORT=3000
NEXT_PUBLIC_SITE_URL=https://minerali.example.hr
```

Zatim pokrenite:

```bash
docker compose up -d --build
```

Aplikacija sluša na `0.0.0.0` i odabranom portu. HTTPS namjerno nije ugrađen u kontejner; Caddy, Nginx, Cloudflare ili drugi reverzni proxy može završavati TLS i prosljeđivati HTTP promet aplikaciji.

Javna adresa ugrađuje se u SEO metapodatke tijekom izgradnje slike. Nakon promjene `NEXT_PUBLIC_SITE_URL` ponovno pokrenite naredbu s `--build`.

## Ažuriranje

```bash
git pull
docker compose up -d --build
```

## Zaustavljanje

```bash
docker compose down
```

## Pregled zapisa

```bash
docker compose logs -f web
```

## Provjera stanja

```bash
docker compose ps
curl --fail http://127.0.0.1:3000/api/health
```

## Generiranje QR kodova

QR kodovi su pomoćni materijal za tisak i nisu potrebni za rad web-stranice. Generator spaja `NEXT_PUBLIC_SITE_URL` s trajnim slugom svakog primjerka te zapisuje PNG i SVG varijante i `index.csv` u `generated-qr/`.

```bash
cp .env.example .env
# U .env upišite konačnu javnu domenu.
pnpm generate:qr
```

Za tiskane oznake uvijek upotrijebite konačnu produkcijsku domenu. Jednom otisnute adrese smatraju se trajnim; promjena sluga može učiniti fizičke QR kodove nevažećima.

## Sadržaj i fotografije

Strukturirani tekst nalazi se u `content/minerals.ts`, a znanstveni izvori u `content/sources.ts`. Fotografije su spremljene lokalno u `public/images/minerals/`; atribucija i licenca svakog autora prikazuju se uz fotografiju na pripadajućoj stranici i čuvaju u podatkovnom modelu.

## Provjere prije objave

```bash
pnpm typecheck
pnpm lint
pnpm build
```

Produkcijska slika koristi višefaznu izgradnju, Next.js standalone izlaz i neprivilegiranog korisnika. Razvojne ovisnosti i izvorni kod nisu uključeni u završni runtime sloj.
