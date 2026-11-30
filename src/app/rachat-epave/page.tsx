import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";
import { metadataForServicePath } from "@/lib/service-page-meta";
import { QuoteForm } from "@/components/home/QuoteForm";
import { serviceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { FAQSchema } from "@/components/seo/FAQSchema";
import { ServiceFaqBlock } from "@/components/seo/ServiceFaqBlock";
import { RachatEpaveLongForm } from "@/content/seo/ServiceLongForm";
import { FAQ_RACHAT_EPAVE } from "@/content/seo/serviceFaqs";
import { PhoneIcon } from "@/components/ui/Icons";

const path = "/rachat-epave";

export const metadata: Metadata = metadataForServicePath(path);

const crumbs = [
  { name: "Accueil", path: "/" },
  { name: "Rachat épave", path },
];

export default function Page() {
  return (
    <>
      <BreadcrumbSchema items={crumbs} />
      <FAQSchema faqs={FAQ_RACHAT_EPAVE} />
      <JsonLd
        data={serviceSchema({
          name: "Rachat d’épave",
          description:
            "Estimation par téléphone, rachat comptant ou virement le jour de l’enlèvement, selon l’état du véhicule et la valorisation des pièces et métaux.",
          url: `${SITE_CONFIG.url}${path}`,
        })}
      />
      <div className="bg-primary py-16 text-white">
        <div className="mx-auto max-w-4xl px-4">
          <nav className="text-sm text-white/70">
            <Link href="/" className="hover:text-white">
              Accueil
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white">Rachat épave</span>
          </nav>
          <h1 className="mt-6 text-4xl font-black md:text-5xl">
            Rachat d’épave voiture en Île-de-France | Estimation gratuite
          </h1>
          <p className="mt-4 text-xl text-white/90">
            Estimation transparente avant déplacement, règlement immédiat si
            accord.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-6 py-3 text-base font-bold text-white shadow-md transition hover:bg-secondary-dark"
            >
              <PhoneIcon size={18} />
              <span>Faire estimer mon épave : {SITE_CONFIG.phone}</span>
            </a>
            <a
              href="#devis"
              className="inline-flex items-center justify-center rounded-full border border-white/40 px-6 py-3 text-base font-semibold text-white transition hover:bg-white/10"
            >
              Demander une estimation →
            </a>
          </div>
        </div>
      </div>
      <article className="mx-auto max-w-3xl px-4 py-12 prose prose-lg prose-neutral">
        <RachatEpaveLongForm />
        <ServiceFaqBlock faqs={FAQ_RACHAT_EPAVE} />
      </article>
      <QuoteForm />
    </>
  );
}
