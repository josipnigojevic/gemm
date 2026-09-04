import Link from "next/link";

export function SiteHeader({ compact = false }: { compact?: boolean }) {
  return (
    <header className={compact ? "site-header site-header-compact" : "site-header"}>
      <Link className="brand" href="/" aria-label="Zbirka minerala — naslovnica">
        <span className="brand-mark" aria-hidden="true">ZM</span>
        <span>Zbirka minerala</span>
      </Link>
      <nav aria-label="Glavna navigacija">
        <Link href="/#zbirka">Zbirka</Link>
        <Link href="/#o-zbirci">O zbirci</Link>
      </nav>
    </header>
  );
}
