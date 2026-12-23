import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-line">
      <a className="skip-link" href="#sadrzaj">Preskoči na sadržaj</a>
      <div className="wrap flex min-h-14 items-center justify-between gap-6 md:min-h-18">
        <Link className="flex min-h-12 items-center font-serif text-lg font-semibold md:text-xl" href="/">
          Zbirka minerala
        </Link>
        <nav aria-label="Glavna navigacija" className="flex gap-6 text-base text-muted">
          <Link className="nav-link" href="/#zbirka">Svi primjerci</Link>
          <Link className="nav-link max-sm:hidden" href="/#o-zbirci">O zbirci</Link>
        </nav>
      </div>
    </header>
  );
}
