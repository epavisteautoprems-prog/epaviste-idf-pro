/** Photos réelles d'enlèvements fournies par l'entreprise (plaques floutées, métadonnées retirées). */
export type Realisation = { src: string; alt: string; caption: string; width: number; height: number };

export const REALISATIONS: readonly Realisation[] = [
  {
    src: "/realisations/enlevement-golf-gti-accidentee.webp",
    alt: "Volkswagen Golf GTI accidentée chargée sur notre plateau pour enlèvement",
    caption: "Golf GTI accidentée · enlevée sur plateau",
    width: 1242,
    height: 922,
  },
  {
    src: "/realisations/enlevement-mazda-cx5-accidentee.webp",
    alt: "Mazda CX-5 accidentée chargée sur notre dépanneuse plateau",
    caption: "SUV accidenté · prise en charge sur place",
    width: 1400,
    height: 1035,
  },
  {
    src: "/realisations/enlevement-bmw-m2-accidentee.webp",
    alt: "BMW M2 très accidentée sanglée sur notre plateau",
    caption: "Véhicule très endommagé · chargement sécurisé",
    width: 1179,
    height: 869,
  },
  {
    src: "/realisations/enlevement-bmw-serie-3-plateau.webp",
    alt: "BMW Série 3 ancienne enlevée sur notre plateau devant un pavillon",
    caption: "Ancienne BMW Série 3 · enlèvement devant le domicile",
    width: 1242,
    height: 916,
  },
  {
    src: "/realisations/enlevement-audi-q8-depanneuse.webp",
    alt: "Audi Q8 chargée sur notre dépanneuse pour transport",
    caption: "SUV sur plateau · transport sécurisé",
    width: 1179,
    height: 865,
  },
];

/** Visuels illustratifs par ville (slug de ville → image). */
export const CITY_VISUALS: Record<string, string> = {
  paris: "/villes/paris.webp",
  versailles: "/villes/versailles.webp",
  creteil: "/villes/creteil.webp",
  "evry-courcouronnes": "/villes/evry-courcouronnes.webp",
  meaux: "/villes/meaux.webp",
  nanterre: "/villes/nanterre.webp",
  montreuil: "/villes/montreuil.webp",
  "saint-denis": "/villes/saint-denis.webp",
  argenteuil: "/villes/argenteuil.webp",
};

/** Image d'une page ville : visuel de la ville s'il existe, sinon une photo réelle (choix stable selon le slug). */
export function cityImage(slug: string): { src: string; alt: string; real: boolean } {
  const v = CITY_VISUALS[slug];
  if (v) return { src: v, alt: "", real: false };
  let h = 0;
  for (const c of slug) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const r = REALISATIONS[h % REALISATIONS.length];
  return { src: r.src, alt: r.alt, real: true };
}
