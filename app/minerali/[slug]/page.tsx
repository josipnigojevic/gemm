import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getMineral, getMineralNeighbours, minerals } from "@/content/minerals";
import { contentSources } from "@/content/sources";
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
  const image = absoluteUrl(`/images/minerals/${mineral.slug}.jpg`);

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title: `${title} – Zbirka minerala`, description, url: canonical, type: "article", locale: "hr_HR", images: [{ url: image, alt: mineral.imageAlt }] },
    twitter: { card: "summary_large_image", title: `${title} – Zbirka minerala`, description, images: [image] },
  };
}

export default async function MineralPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const mineral = getMineral(slug);
  if (!mineral) notFound();
  const { previous, next } = getMineralNeighbours(slug);
  const sources = contentSources[slug] || [];

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: mineral.name,
    description: mineral.shortDescription,
    inLanguage: "hr",
    image: absoluteUrl(`/images/minerals/${mineral.slug}.jpg`),
    isPartOf: { "@type": "CollectionPage", name: "Zbirka minerala", url: siteUrl.toString() },
  };

  return (
    <main style={{ "--mineral-accent": mineral.accent } as React.CSSProperties}>
      <SiteHeader compact />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />

      <article>
        <header className="detail-hero">
          <div className="detail-title">
            <nav className="breadcrumbs" aria-label="Putanja">
              <Link href="/">Zbirka</Link><ChevronRight size={14} aria-hidden="true" /><span>{mineral.name}</span>
            </nav>
            <p className="eyebrow"><span /> Primjerak {String(mineral.index).padStart(2, "0")} od 24</p>
            <h1>{mineral.name}</h1>
            <p className="detail-classification">{mineral.classification}</p>
          </div>

          <figure className="detail-image">
            <Image
              src={`/images/minerals/${mineral.slug}.jpg`}
              alt={mineral.imageAlt}
              fill
              preload
              sizes="(max-width: 900px) 100vw, 55vw"
            />
            <span className="detail-index" aria-hidden="true">{String(mineral.index).padStart(2, "0")}</span>
            {mineral.imageCredit ? (
              <figcaption>
                Fotografija: <a href={mineral.imageCredit.source} target="_blank" rel="noreferrer">{mineral.imageCredit.author}</a> · {mineral.imageCredit.license}
              </figcaption>
            ) : null}
          </figure>

          <div className="detail-intro">
            <p>{mineral.introduction}</p>
            <a className="jump-link" href="#nastanak">Kako je nastao? <ArrowRight size={17} aria-hidden="true" /></a>
          </div>

          <aside className="quick-facts" aria-label="Osnovna svojstva">
            <div className="formula-block"><span>Kemijska formula</span><strong>{mineral.formula}</strong></div>
            <dl>
              <div><dt>Mohsova tvrdoća</dt><dd>{mineral.hardness}</dd></div>
              <div><dt>Boja</dt><dd>{mineral.colours}</dd></div>
              <div><dt>Prozirnost</dt><dd>{mineral.transparency}</dd></div>
              <div><dt>Sjaj</dt><dd>{mineral.lustre}</dd></div>
              <div><dt>Kristalni sustav</dt><dd>{mineral.crystalSystem}</dd></div>
              <div><dt>Tipičan oblik</dt><dd>{mineral.typicalForm}</dd></div>
            </dl>
          </aside>
        </header>

        <div className="detail-body">
          <nav className="section-nav" aria-label="Sadržaj stranice">
            <p>Na ovoj stranici</p>
            <a href="#sastav">Kemijski sastav</a>
            <a href="#nastanak">Kako nastaje?</a>
            <a href="#nalazista">Gdje se pronalazi?</a>
            <a href="#povijest">Povijest i uporaba</a>
            <a href="#zanimljivosti">Zanimljivosti</a>
            <a href="#izvori">Izvori</a>
          </nav>

          <div className="story-sections">
            <section id="sastav" className="story-section">
              <p className="section-number">01</p>
              <div><p className="eyebrow"><span /> Građa</p><h2>Kemijski sastav</h2><p>{mineral.composition}</p></div>
            </section>
            <section id="nastanak" className="story-section formation-section">
              <p className="section-number">02</p>
              <div><p className="eyebrow"><span /> Geološka priča</p><h2>Kako nastaje?</h2><p>{mineral.formation}</p></div>
            </section>
            <section id="nalazista" className="story-section">
              <p className="section-number">03</p>
              <div><p className="eyebrow"><span /> Na karti svijeta</p><h2>Gdje se pronalazi?</h2><p>{mineral.locations}</p></div>
            </section>
            <section id="povijest" className="story-section">
              <p className="section-number">04</p>
              <div><p className="eyebrow"><span /> Ljudi i kamen</p><h2>Povijest i uporaba</h2><p>{mineral.history}</p></div>
            </section>
            <section id="zanimljivosti" className="story-section facts-section">
              <p className="section-number">05</p>
              <div>
                <p className="eyebrow"><span /> Vrijedi zapamtiti</p>
                <h2>Zanimljivosti</h2>
                <ol>{mineral.facts.map((fact, index) => <li key={fact}><span>{String(index + 1).padStart(2, "0")}</span><p>{fact}</p></li>)}</ol>
              </div>
            </section>
            <section id="izvori" className="story-section sources-section">
              <p className="section-number">06</p>
              <div>
                <p className="eyebrow"><span /> Provjera činjenica</p>
                <h2>Izvori</h2>
                <p>Sažetak se temelji na mineralogijskim bazama, geološkim službama, muzejima i gemološkim istraživanjima. Za detaljnije čitanje:</p>
                <ul>
                  {sources.map((source) => (
                    <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label}<ArrowUpRight size={16} aria-hidden="true" /></a></li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        </div>
      </article>

      <nav className="specimen-navigation" aria-label="Sljedeći i prethodni primjerak">
        {previous ? <Link href={`/minerali/${previous.slug}`}><ArrowLeft aria-hidden="true" /><span><small>Prethodni primjerak</small>{previous.name}</span></Link> : null}
        {next ? <Link href={`/minerali/${next.slug}`}><span><small>Sljedeći primjerak</small>{next.name}</span><ArrowRight aria-hidden="true" /></Link> : null}
      </nav>

      <div className="back-to-collection">
        <Link href="/#zbirka">Pogledaj svih 24 primjerka <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </div>
      <SiteFooter />
    </main>
  );
}
