# Zbirka minerala

Mobilno usmjerena obrazovna web-zbirka s 24 trajne stranice za minerale, njihove varijetete, mineraloide i stijene. Svaki fizički QR kod vodi izravno na adresu oblika `/minerali/fluorit`.

## Lokalni razvoj

Za razvoj je potreban Node.js 24 (ista verzija kao u Dockeru) i pnpm 11:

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

### Reverzni proxy

Primjer za Caddy, koji sam pribavlja i obnavlja TLS certifikat:

```caddyfile
minerali.example.hr {
    encode zstd gzip
    reverse_proxy 127.0.0.1:3000
}
```

Primjer za Nginx:

```nginx
location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

Ako proxy radi na istom poslužitelju, u `.env` postavite `BIND_ADDRESS=127.0.0.1`. Docker zaobilazi `ufw`, pa sam `ufw` ne zatvara objavljeni port.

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
npm run generate:qr
```

Za tiskane oznake uvijek upotrijebite konačnu produkcijsku domenu. Jednom otisnute adrese smatraju se trajnim; promjena sluga može učiniti fizičke QR kodove nevažećima.

## Sadržaj i fotografije

Broj, javni naziv, trajni slug i izvorna fotografija svakog primjerka zapisani su u `content/specimens.json`; iz te datoteke čitaju i stranice i skripte za QR kodove i fotografije. Tekst se uređuje u `content/minerals.ts`, a znanstveni izvori u `content/sources.ts`. Fotografije stvarnih primjeraka spremljene su lokalno u `public/images/minerals/`, a njihovo mapiranje prema izvornim datotekama dokumentirano je u [`docs/mineral-image-mapping.md`](docs/mineral-image-mapping.md).

Naredba u nastavku iz izvornih fotografija izrađuje JPG i tri WebP širine (`content/image-widths.json`) te tablicu i mrežu mapiranja. Slike se namjerno ne obrađuju na poslužitelju. Kada zamijenite fotografiju, promijenite i oznaku verzije u `lib/mineral-images.ts` jer preglednici slike trajno spremaju.

```bash
pnpm import:collection-images /putanja/do/mape-s-fotografijama
```

## Provjere prije objave

```bash
pnpm typecheck
pnpm lint
pnpm build
pnpm check:site http://localhost:3000   # uz pokrenutu stranicu
```

Produkcijska slika koristi višefaznu izgradnju, Next.js standalone izlaz i neprivilegiranog korisnika. Razvojne ovisnosti i izvorni kod nisu uključeni u završni runtime sloj.
