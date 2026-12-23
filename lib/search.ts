/** Omogućuje pretragu bez dijakritika i s običnim brojkama: „zuti” → Žuti, „SiO2” → SiO₂. */
export function normalizeForSearch(value: string) {
  return value
    .toLocaleLowerCase("hr")
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d")
    .replace(/["“”„]/g, "")
    .trim();
}
