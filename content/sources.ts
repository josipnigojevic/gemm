export type ContentSource = { label: string; url: string };

export const contentSources: Record<string, ContentSource[]> = {
  fluorit: [
    { label: "Mindat — Fluorite", url: "https://www.mindat.org/min-1576.html" },
    { label: "USGS — Fluorspar statistics and information", url: "https://www.usgs.gov/centers/national-minerals-information-center/fluorspar-statistics-and-information" },
  ],
  "pustinjska-ruza": [
    { label: "Mindat — Desert Rose", url: "https://www.mindat.org/min-1268.html" },
    { label: "Universidad de Almería — Rosa del desierto", url: "https://www.ual.es/vida-universitaria/patrimonio-cultural/ciencias-naturales/obra/14902/rosa-del-desierto-yeso" },
  ],
  agat: [
    { label: "Mindat — Agate", url: "https://www.mindat.org/min-51.html" },
    { label: "GIA — Agate from Sidi Rahal", url: "https://www.gia.edu/gems-gemology/fa13-dumanska-agate-sidi-rahal" },
  ],
  karneol: [
    { label: "Mindat — Carnelian", url: "https://www.mindat.org/min-9333.html" },
    { label: "British Museum — Etching carnelian beads", url: "https://www.britishmuseum.org/blog/etching-carnelian-beads-understanding-and-reproducing-ancestral-technique" },
  ],
  "geoda-kvarca": [
    { label: "Iowa Geological Survey — Iowa Geodes", url: "https://iowageologicalsurvey.uiowa.edu/iowa-geology/popular-interest/iowa-geodes" },
    { label: "Mindat — Quartz", url: "https://www.mindat.org/min-3337.html" },
  ],
  "zuti-opal": [
    { label: "Geoscience Australia — Opal", url: "https://www.ga.gov.au/education/minerals-energy/australian-mineral-facts/opal" },
    { label: "Australian Museum — Opal", url: "https://australian.museum/learn/minerals/gemstones/opal/" },
  ],
  tirkiz: [
    { label: "GIA — Turquoise", url: "https://www.gia.edu/turquoise" },
    { label: "Mindat — Turquoise", url: "https://www.mindat.org/min-4060.html" },
  ],
  ametist: [
    { label: "GIA — Amethyst", url: "https://www.gia.edu/gia-website/amethyst" },
    { label: "Mindat — Amethyst", url: "https://www.mindat.org/min-198.html" },
  ],
  "zuti-agat": [
    { label: "Mindat — Agate", url: "https://www.mindat.org/min-51.html" },
    { label: "GIA — Gem treatments", url: "https://www.gia.edu/gem-treatment" },
  ],
  argonit: [
    { label: "Handbook of Mineralogy — Aragonite", url: "https://handbookofmineralogy.org/pdfs/aragonite.pdf" },
    { label: "Hrvatska enciklopedija — aragonit", url: "https://www.enciklopedija.hr/clanak/aragonit" },
  ],
  "rozi-kvarc": [
    { label: "GIA — Rose Quartz", url: "https://www.gia.edu/rose-quartz" },
    { label: "Smithsonian — Rose Quartz", url: "https://naturalhistory.si.edu/explore/collections/geogallery/10002842" },
  ],
  "zuti-kalcit": [
    { label: "Handbook of Mineralogy — Calcite", url: "https://handbookofmineralogy.org/wp-content/uploads/2022/07/calcite.pdf" },
    { label: "USGS — Calcite", url: "https://pubs.usgs.gov/sir/2017/5118/elements/Calcite/Clct_txt.html" },
  ],
  kvarc: [
    { label: "Handbook of Mineralogy — Quartz", url: "https://www.handbookofmineralogy.org/pdfs/quartz.pdf" },
    { label: "Hrvatska enciklopedija — kremen", url: "https://enciklopedija.hr/clanak/kremen" },
  ],
  stilbit: [
    { label: "Handbook of Mineralogy — Stilbite-Ca", url: "https://handbookofmineralogy.org/pdfs/stilbite-Ca.pdf" },
    { label: "Mindat — Stilbite-Ca", url: "https://www.mindat.org/min-7313.html" },
  ],
  "crni-obsidijan": [
    { label: "USGS — Volcanic glasses and their alteration", url: "https://www.usgs.gov/publications/volcanic-glasses-their-origins-and-alteration-processes" },
    { label: "Hrvatska enciklopedija — opsidijan", url: "https://enciklopedija.hr/clanak/opsidijan" },
  ],
  aventurin: [
    { label: "GIA — Aventurescence", url: "https://www.gia.edu/gia-website/gems-gemology/summer-2025-phenomenal-gemstones" },
    { label: "Oxford University Museum — aventurine quartzite", url: "https://www.oum.ox.ac.uk/corsi/stones/view/722.html" },
  ],
  sodalit: [
    { label: "Handbook of Mineralogy — Sodalite", url: "https://www.handbookofmineralogy.org/pdfs/sodalite.pdf" },
    { label: "GIA — Remarkable Sodalite", url: "https://www.gia.edu/gems-gemology/winter-2023-lab-notes-remarkable-sodalite" },
  ],
  "tigrovo-oko": [
    { label: "Penn State — New interpretation of tiger’s-eye origin", url: "https://pure.psu.edu/en/publications/new-interpretation-of-the-origin-of-tigers-eye/" },
    { label: "Smithsonian — Quartz var. tiger’s-eye", url: "https://www.si.edu/object/quartz-var-tigers-eye%3Anmnhmineralsciences_1006937" },
  ],
  "mjesecev-kamen": [
    { label: "GIA — Moonstone", url: "https://www.gia.edu/moonstone" },
    { label: "GIA — Moonstone history and lore", url: "https://www.gia.edu/gia-website/moonstone-history-lore" },
  ],
  bazalt: [
    { label: "USGS — This Dynamic Earth", url: "https://pubs.usgs.gov/gip/dynamic/tectonic.html" },
    { label: "National Park Service — Columnar Jointing", url: "https://www.nps.gov/subjects/volcanoes/columnar-jointing.htm" },
  ],
  "crveni-jaspis": [
    { label: "British Geological Survey — Jasper", url: "https://webapps.bgs.ac.uk/bgsrcs/rcs_details.cfm?code=JASPER" },
    { label: "The Met — Egyptian red jasper scarab", url: "https://www.metmuseum.org/art/collection/search/545748" },
  ],
  "zeleni-aventurin": [
    { label: "GIA — Aventurescence", url: "https://www.gia.edu/gia-website/gems-gemology/summer-2025-phenomenal-gemstones" },
    { label: "Journal of Gemmology — Indian and Tanzanian material", url: "https://gem-a.com/wp-content/uploads/2018/02/JoG-Vol-36-No.-2-Online.pdf" },
  ],
  "jagoda-kvarc": [
    { label: "GIA — Pink aventurine quartz sold as strawberry quartz", url: "https://www.gia.edu/gems-gemology/fall-2021-gemnews-pink-aventurine-quartz-algurite-inclusions" },
    { label: "Mindat — Strawberry Quartz", url: "https://www.mindat.org/min-11401.html" },
  ],
  "jaspis-dalmatinac": [
    { label: "GIA — True Colors of “Dalmatian Jasper”", url: "https://www.gia.edu/gems-gemology/fall-2017-dalmatian-jasper" },
    { label: "Mindat — Dalmatian Stone", url: "https://www.mindat.org/min-52766.html" },
  ],
};
