import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { MineralCollection } from "@/components/MineralCollection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { minerals } from "@/content/minerals";

export default function Home() {
  return (
    <main>
      <SiteHeader />

      <section className="hero" id="o-zbirci">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Prirodoslovna zbirka · 24 primjerka</p>
          <h1>Priče zapisane<br />u kamenu.</h1>
          <p className="lede">
            Otkrijte kako nastaju minerali, stijene i drago kamenje — od pravilnih kristala duboko u Zemlji do uzoraka oblikovanih vodom i vremenom.
          </p>
          <a className="primary-link" href="#zbirka">
            Istraži zbirku <ArrowDown size={17} strokeWidth={1.8} />
          </a>
        </div>

        <div className="hero-specimens" aria-label="Izdvojeni primjerci">
          {[minerals[0], minerals[2], minerals[7]].map((mineral, index) => (
            <Link className="hero-specimen" href={`/minerali/${mineral.slug}`} key={mineral.slug}>
              <Image
                src={`/images/minerals/${mineral.slug}.jpg`}
                alt={mineral.imageAlt}
                fill
                preload={index === 0}
                sizes="(max-width: 980px) 100vw, 55vw"
              />
              <span className="specimen-number">0{index + 1}</span>
              <span className="specimen-label">{mineral.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <aside className="collection-intro" aria-label="O zbirci">
        <p>Od minerala i njihovih varijeteta do vulkanskog stakla i stijena — zbirka pokazuje koliko različite mogu biti tvari koje gradi Zemlja.</p>
        <dl>
          <div><dt>24</dt><dd>primjerka</dd></div>
          <div><dt>7</dt><dd>najviša tvrdoća</dd></div>
          <div><dt>∞</dt><dd>geoloških priča</dd></div>
        </dl>
      </aside>

      <section className="collection" id="zbirka">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span /> Katalog zbirke</p>
            <h2>Upoznajte primjerke</h2>
          </div>
          <p className="section-intro">Odaberite primjerak ili skenirajte njegov QR kod u postavu. Svaka stranica objašnjava sastav, nastanak i ljudsku priču iza kamena.</p>
        </div>
        <MineralCollection minerals={minerals.map(({ index, name, slug, group, classification, formula, shortDescription, imageAlt, accent }) => ({ index, name, slug, group, classification, formula, shortDescription, imageAlt, accent }))} />
      </section>

      <section className="qr-explainer">
        <div>
          <p className="eyebrow"><span /> Od vitrine do priče</p>
          <h2>Skenirali ste<br />QR oznaku?</h2>
        </div>
        <div className="qr-copy">
          <p>Svaki primjerak ima svoju trajnu adresu. Oznaka uz izložak vodi izravno na stranicu o kamenu — bez prijave, aplikacije ili dodatnog skeniranja.</p>
          <Link className="primary-link primary-link-light" href={`/minerali/${minerals[0].slug}`}>
            Otvori oglednu priču <ArrowUpRight size={17} strokeWidth={1.8} />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
