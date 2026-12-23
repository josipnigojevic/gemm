import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = { title: "Stranica nije pronađena" };

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="wrap min-h-[60svh] py-16 md:py-28" id="sadrzaj">
        <h1 className="display max-w-[16ch] text-5xl md:text-7xl">Ovog primjerka nema u zbirci</h1>
        <p className="mt-6 max-w-[52ch] text-lg text-muted">
          Adresa je možda nepotpuna ili pogrešno upisana. Primjerak potražite u popisu svih 24.
        </p>
        <Link className="mt-4 inline-flex min-h-12 items-center text-lg font-semibold underline underline-offset-[0.35em]" href="/#zbirka">
          Otvori popis primjeraka
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
