import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

const entries: Record<
  string,
  { title: string; description: string; keywords: string[] }
> = {
  "/enlevement-epave-gratuit": {
    title: "Épaviste gratuit IDF : enlèvement d’épave gratuit",
    description:
      "Épaviste gratuit en Île-de-France : enlèvement de votre épave sans frais, 7j/7 de 7h à 22h, certificat de destruction remis. Appelez pour fixer le passage.",
    keywords: [
      "enlèvement épave gratuit",
      "épave gratuite idf",
      "enlever épave gratuitement",
      "enlèvement épave sans frais",
      "épaviste gratuit Paris",
      "enlèvement véhicule hors usage idf",
    ],
  },
  "/rachat-epave": {
    title: "Rachat d’épave voiture en Île-de-France | Épaviste IDF",
    description:
      "Rachat d’épave voiture en Île-de-France : estimation gratuite par téléphone, paiement le jour de l’enlèvement, même accidentée ou sans CT. Appelez-nous.",
    keywords: [
      "rachat épave idf",
      "prix rachat épave",
      "vendre épave ile de france",
      "estimation épave gratuite",
      "rachat épave Paris",
    ],
  },
  "/epaviste-agree": {
    title: "Épaviste Agréé Île-de-France | VHU Préfecture – Filaire Officielle",
    description:
      "Épaviste agréé IDF ✓ Agrément VHU ✓ Traçabilité ✓ Certificat destruction ✓ Enlèvement gratuit ou rachat selon cas. Intervention 24–48 h.",
    keywords: [
      "épaviste agréé idf",
      "épaviste agréé préfecture",
      "VHU agréé",
      "filière destruction véhicule",
    ],
  },
  "/vehicule-hors-usage": {
    title: "Véhicule Hors d’Usage IDF | Enlèvement Gratuit & Certificat VHU",
    description:
      "VHU Île-de-France ✓ Obligations propriétaire ✓ Enlèvement agréé ✓ Certificat destruction ✓ Paris 75 & couronnes. Conseils + devis gratuits.",
    keywords: [
      "véhicule hors usage",
      "VHU",
      "épave réglementation",
      "enlèvement VHU idf",
    ],
  },
  "/certificat-destruction": {
    title: "Certificat de Destruction VHU | Remis en Île-de-France – SIV",
    description:
      "Certificat destruction VHU ✓ Document officiel ✓ Radiation SIV ✓ Assurance ✓ Après enlèvement agréé IDF. Accompagnement étape par étape.",
    keywords: [
      "certificat de destruction",
      "certificat destruction VHU",
      "radier véhicule SIV",
      "destruction véhicule officielle",
    ],
  },
};

export function metadataForServicePath(path: string): Metadata {
  const e = entries[path];
  if (!e) {
    return { title: "Service" };
  }
  return buildMetadata({
    title: e.title,
    description: e.description,
    path,
    keywords: e.keywords,
    absoluteTitle: true,
  });
}
