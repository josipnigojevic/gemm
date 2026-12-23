import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ChemText } from "@/components/ChemText";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getMineral, getMineralNeighbours, imageCredit, minerals } from "@/content/minerals";
import { contentSources } from "@/content/sources";
import { mineralImagePath } from "@/lib/mineral-images";
import { absoluteUrl, siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return minerals.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const mineral = getMineral(slug);
  if (!mineral) return {};

  const title = mineral.name;
  const description = mineral.shortDescription;
  const canonical = `/minerali/${mineral.slug}`;
  const image = absoluteUrl(mineralImagePath(mineral.slug));

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title: `${title} – Zbirka minerala`, description, url: canonical, type: "article", locale: "hr_HR", images: [{ url: image, alt: mineral.imageAlt }] },
    twitter: { card: "summary_large_image", title: `${title} – Zbirka minerala`, description, images: [image] },
  };
}

function Section({ id, title, className = "", children }: { id: string; title: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`naslov-${id}`} className={className}>
      <div className="wrap grid gap-4 py-10 md:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] md:gap-12 md:py-16">
        <h2 className="display text-3xl md:text-4xl lg:text-[2.75rem]" id={`naslov-${id}`}>{title}</h2>
        <div className="max-w-[66ch] text-lg leading-relaxed">{children}</div>
      </div>
    </section>
  );
}

export default async function MineralPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const mineral = getMineral(slug);
  if (!mineral) notFound();
  const { previous, next } = getMineralNeighbours(slug);
  const sources = contentSources[slug] ?? [];
  const accent = { "--accent": mineral.accent } as React.CSSProperties;

  const facts = [
    ["Kemijska formula", mineral.formula],
    ["Mohsova tvrdoća", mineral.hardness],
    ["Skupina", mineral.family],
    ["Boja", mineral.colours],
    ["Sjaj", mineral.lustre],
    ["Prozirnost", mineral.transparency],
    ["Kristalni sustav", mineral.crystalSystem],
    ["Tipičan oblik", mineral.typicalForm],
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: mineral.name,
    description: mineral.shortDescription,
    inLanguage: "hr",
    image: absoluteUrl(mineralImagePath(mineral.slug)),
    isPartOf: { "@type": "CollectionPage", name: "Zbirka minerala", url: siteUrl.toString() },
  };

  const caption = `Izvor fotografije: ${imageCredit.source} · ${imageCredit.credit}`;

  return (
    <>
      <SiteHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />

      <main id="sadrzaj" style={accent}>
        <article>
          <div className="wrap grid pb-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:grid-rows-[auto_1fr] md:gap-x-12 md:py-10">
            <header className="pt-4 pb-4 md:pt-2 md:pb-6">
              <p className="text-base text-muted">Primjerak {mineral.index} od {minerals.length}</p>
              <h1 className="display mt-1 text-[clamp(2.75rem,6.4vw,5.5rem)]">{mineral.name}</h1>
              <p className="mt-2 text-lg text-muted">{mineral.classification}</p>
            </header>

            <figure className="max-md:-mx-5 md:col-start-2 md:row-span-2 md:row-start-1">
              <div className="photo aspect-[5/4] md:aspect-square">
                <Image
                  src={mineralImagePath(mineral.slug)}
                  alt={mineral.imageAlt}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  className="object-cover"
                  style={{ objectPosition: mineral.imagePosition }}
                  sizes="(min-width: 1312px) 660px, (min-width: 768px) 52vw, 100vw"
                />
              </div>
              <figcaption className="mt-2 text-sm text-muted max-md:hidden">{caption}</figcaption>
            </figure>

            <div>
              <p className="mt-4 font-serif text-xl leading-snug md:mt-0 md:text-2xl">{mineral.shortDescription}</p>
              <dl className="mt-4 border-t border-ink md:mt-6">
                {facts.map(([label, value]) => (
                  <div className="grid grid-cols-[9.5rem_1fr] gap-3 border-b border-line py-2 leading-snug" key={label}>
                    <dt className="text-muted">{label}</dt>
                    <dd className="font-semibold"><ChemText>{value}</ChemText></dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-sm text-muted md:hidden">{caption}</p>
            </div>
          </div>

          <div className="border-t border-line">
            <p className="wrap py-10 font-serif text-2xl leading-normal md:py-20 md:text-[2rem] md:leading-snug">
              <span className="block max-w-[46ch]"><ChemText>{mineral.introduction}</ChemText></span>
            </p>
          </div>

          <Section id="sastav" title="Kemijski sastav" className="border-t border-line">
            <p><ChemText>{mineral.composition}</ChemText></p>
            <p className="mt-5"><strong className="font-semibold">Građevni elementi:</strong> {mineral.elements}.</p>
          </Section>

          <Section id="nastanak" title="Kako nastaje?" className="bg-[color-mix(in_srgb,var(--accent)_16%,var(--color-paper))]">
            <p><ChemText>{mineral.formation}</ChemText></p>
          </Section>

          <Section id="nalazista" title="Gdje se pronalazi?">
            <p>{mineral.locations}</p>
          </Section>

          <Section id="povijest" title="Povijest i uporaba" className="border-t border-line">
            <p>{mineral.history}</p>
          </Section>

          <Section id="zanimljivosti" title="Zanimljivosti" className="bg-limestone">
            <ul className="space-y-5 font-serif text-xl leading-snug md:text-2xl md:leading-snug">
              {mineral.facts.map((fact) => <li key={fact}><ChemText>{fact}</ChemText></li>)}
            </ul>
          </Section>

          <section aria-labelledby="naslov-izvori" className="wrap grid gap-3 py-10 text-base text-muted md:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] md:gap-12 md:py-14">
            <h2 className="text-lg font-semibold text-ink" id="naslov-izvori">Izvori i napomena</h2>
            <div className="max-w-[66ch]">
              <ul>
                {sources.map((source) => (
                  <li key={source.url}>
                    <a className="inline-block py-2.5 underline decoration-muted/50 underline-offset-4 hover:text-ink hover:decoration-ink" href={source.url} rel="noreferrer">{source.label}</a>
                  </li>
                ))}
              </ul>
              <p className="mt-4">
                Naziv izloženog primjerka preuzet je s oznake u zbirci i nije potvrđen laboratorijskom analizom. Tekst opisuje vrstu općenito.
              </p>
            </div>
          </section>
        </article>

        <nav aria-label="Susjedni primjerci" className="border-t border-line">
          <div className="wrap grid grid-cols-2">
            {previous ? (
              <Link className="group flex min-h-24 flex-col justify-center gap-1 border-r border-line py-5 pr-4" href={`/minerali/${previous.slug}`}>
                <span className="flex items-center gap-2 text-base text-muted"><ArrowLeft size={18} aria-hidden="true" />Prethodni</span>
                <span className="font-serif text-xl leading-tight font-semibold group-hover:underline md:text-3xl">{previous.name}</span>
              </Link>
            ) : null}
            {next ? (
              <Link className="group flex min-h-24 flex-col items-end justify-center gap-1 py-5 pl-4 text-right" href={`/minerali/${next.slug}`}>
                <span className="flex items-center gap-2 text-base text-muted">Sljedeći<ArrowRight size={18} aria-hidden="true" /></span>
                <span className="font-serif text-xl leading-tight font-semibold group-hover:underline md:text-3xl">{next.name}</span>
              </Link>
            ) : null}
          </div>
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}
