"use client";

/**
 * Vraća unaprijed izrađenu WebP inačicu (npr. fluorit-828.webp) umjesto obrade slika na poslužitelju:
 * u Next.js 16.3.2 prekinuti zahtjev može trajno blokirati sliku u ugrađenom optimizatoru.
 * Širine su definirane u content/image-widths.json; datoteke izrađuje scripts/import-collection-images.mjs.
 */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return src.replace(/\.jpg(?=\?|$)/, `-${width}.webp`);
}
