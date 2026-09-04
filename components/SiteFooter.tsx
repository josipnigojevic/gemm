import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <span className="brand-mark brand-mark-light" aria-hidden="true">ZM</span>
        <div>
          <strong>Zbirka minerala</strong>
          <p>24 priče zapisane u kamenu.</p>
        </div>
      </div>
      <p className="footer-note">
        Sadržaj je obrazovni i temelji se na mineralogiji i geologiji. Povijesna vjerovanja, gdje su spomenuta, jasno su odvojena od znanstvenih činjenica.
      </p>
      <Link className="footer-link" href="/#zbirka">Svi primjerci</Link>
    </footer>
  );
}
