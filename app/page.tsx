import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MineralCollection } from "@/components/MineralCollection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getMineral, minerals } from "@/content/minerals";
import { mineralImagePath } from "@/lib/mineral-images";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const featured = ["ametist", "tirkiz", "argonit"].map((slug) => getMineral(slug)!);

const cards = minerals.map(({ index, name, slug, group, classification, formula, shortDescription, imageAlt, accent }) => ({
  index, name, slug, group, classification, formula, shortDescription, imageAlt, accent,
}));

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="sadrzaj">
        <section className="wrap grid gap-8 py-8 md:grid-cols-[5fr_7fr] md:items-end md:gap-12 md:py-12">
          <div className="md:pb-2">
            <h1 className="display text-[clamp(3.25rem,8.2vw,7rem)]">Zbirka minerala</h1>
            <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-muted md:mt-7 md:text-xl">
              Dvadeset i četiri minerala, stijene i dragulja: od čega su građeni, kako nastaju i čemu su ljudima služili.
            </p>
            <a className="mt-4 inline-flex min-h-12 items-center text-lg font-semibold underline decoration-ink/40 underline-offset-[0.35em] hover:decoration-ink" href="#zbirka">
              Pogledaj sve primjerke
            </a>
          </div>

          <ul className="grid grid-cols-[2fr_1fr] grid-rows-2 gap-2 md:gap-3" aria-label="Izdvojeni primjerci">
            {featured.map((mineral, position) => (
              <li className={position === 0 ? "row-span-2" : undefined} key={mineral.slug}>
                <Link className="group block h-full" href={`/minerali/${mineral.slug}`}>
                  <div className={`photo h-full ${position === 0 ? "" : "aspect-square"}`} style={{ "--accent": mineral.accent } as React.CSSProperties}>
                    <Image
                      src={mineralImagePath(mineral.slug)}
                      alt={mineral.imageAlt}
                      fill
                      loading="eager"
                      fetchPriority={position === 0 ? "high" : "auto"}
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes={position === 0 ? "(min-width: 768px) 38vw, 64vw" : "(min-width: 768px) 19vw, 32vw"}
                    />
                    <span className="absolute bottom-0 left-0 bg-paper px-2 py-0.5 font-serif text-sm font-semibold md:px-2.5 md:py-1 md:text-lg">{mineral.name}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-line" id="zbirka" aria-labelledby="naslov-zbirka">
          <div className="wrap py-12 md:py-20">
            <h2 className="display mb-6 text-4xl md:mb-8 md:text-6xl" id="naslov-zbirka">Svi primjerci</h2>
            <MineralCollection minerals={cards} />
          </div>
        </section>

        <section className="bg-limestone" id="o-zbirci" aria-labelledby="naslov-o-zbirci">
          <div className="wrap grid gap-6 py-14 md:grid-cols-[5fr_7fr] md:gap-12 md:py-24">
            <h2 className="display text-4xl md:text-6xl" id="naslov-o-zbirci">O zbirci</h2>
            <div className="max-w-[64ch] space-y-5 text-lg leading-relaxed">
              <p>
                Svaki primjerak u postavu ima svoju QR oznaku koja otvara njegovu stranicu. Ondje su osnovna svojstva, kemijski sastav, geološki postanak, nalazišta i povijest uporabe.
              </p>
              <p>
                Uz minerale su izloženi i njihovi varijeteti, stijene te mineraloidi. Razlika je jednostavna: mineral ima uređenu kristalnu građu i određen kemijski sastav, stijena je najčešće smjesa minerala, a mineraloidu, poput opala, nedostaje kristalna građa.
              </p>
              <p>
                Nazivi su preuzeti s oznaka u zbirci, a fotografije prikazuju stvarne primjerke. Određenje vrsta nije potvrđeno laboratorijskom analizom.
              </p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
