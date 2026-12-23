import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="wrap flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between md:py-12">
        <p className="max-w-[62ch] text-base text-paper/80">
          Zbirka minerala obrazovna je stranica uz fizički postav. Povijesna vjerovanja o kamenju navode se samo kao povijesna vjerovanja.
        </p>
        <Link className="inline-flex min-h-12 shrink-0 items-center underline decoration-paper/40 underline-offset-4 hover:decoration-paper" href="/#zbirka">
          Svi primjerci
        </Link>
      </div>
    </footer>
  );
}
