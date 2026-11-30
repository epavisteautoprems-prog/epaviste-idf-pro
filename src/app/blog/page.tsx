import type { Metadata } from "next";
import Link from "next/link";
import { getAllPostsSorted } from "@/lib/blog";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { SITE_CONFIG } from "@/lib/constants";

const essentials = [
  { label: "Épave sans carte grise", href: "/blog/epave-sans-carte-grise" },
  { label: "Documents à préparer", href: "/blog/demarches-administratives-cession-epave" },
  { label: "Enlèvement gratuit ou rachat ?", href: "/blog/enlevement-gratuit-ou-rachat-epave" },
  { label: "Épave en parking souterrain", href: "/blog/epave-parking-sous-sol-comment-faire" },
  { label: "Enlèvement en urgence / week-end", href: "/blog/enlevement-epave-urgence-24h-idf" },
  { label: "Épave sans clés ou sans batterie", href: "/blog/epave-sans-cle" },
  { label: "Certificat de non-gage", href: "/blog/certificat-non-gage-epave-idf" },
  { label: "Certificat de destruction", href: "/blog/certificat-destruction-vhu" },
  { label: "Voiture accidentée", href: "/blog/vendre-voiture-accidentee-idf" },
  { label: "Utilitaire de société", href: "/blog/rachat-epave-utilitaire-societe-idf" },
  { label: "Succession / proche décédé", href: "/blog/epave-suite-succession-demarches" },
  { label: "Sans contrôle technique", href: "/blog/epave-sans-controle-technique-que-faire" },
];

export const metadata: Metadata = {
  title: "Blog épaviste — guides VHU & enlèvement IDF",
  description:
    "Articles pratiques : enlèvement gratuit, rachat d’épave, certificat de destruction, démarches en Île-de-France.",
  alternates: { canonical: `${SITE_CONFIG.url}/blog` },
};

export default function BlogIndexPage() {
  const posts = getAllPostsSorted();

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-4xl font-black text-primary">Blog épaviste IDF</h1>
      <p className="mt-4 max-w-2xl text-lg text-neutral-600">
        Guides rédigés par notre équipe pour vendre, faire enlever ou détruire
        légalement votre véhicule hors d’usage.
      </p>
      <section className="mt-8 rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
        <h2 className="text-xl font-bold text-primary">Les guides essentiels</h2>
        <p className="mt-2 text-sm text-neutral-600">
          Les réponses aux questions qu’on nous pose le plus souvent avant un enlèvement d’épave.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {essentials.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg border border-neutral-200 bg-white px-4 py-3 text-sm font-semibold text-primary transition hover:border-secondary hover:bg-neutral-100"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </section>
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <ArticleCard key={p.slug} post={p} />
        ))}
      </div>
      <div className="mt-12 text-center">
        <Link
          href="/#devis"
          className="inline-flex rounded-full bg-secondary px-6 py-3 font-bold text-white hover:bg-secondary-dark"
        >
          Devis gratuit en 2 minutes
        </Link>
      </div>
    </div>
  );
}
