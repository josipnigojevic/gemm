import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <main>
      <SiteHeader compact />
      <section className="not-found">
        <p className="eyebrow"><span /> Pogreška 404</p>
        <h1>Ovaj primjerak nije u vitrini.</h1>
        <p>Adresa možda nije potpuna. Vratite se u katalog i odaberite jedan od 24 dokumentirana primjerka.</p>
        <Link className="primary-link" href="/"><ArrowLeft size={17} /> Natrag na zbirku</Link>
      </section>
    </main>
  );
}
