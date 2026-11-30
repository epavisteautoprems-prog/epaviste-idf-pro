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
import { EnlevementEpaveGratuitLongForm } from "@/content/seo/ServiceLongForm";
import { FAQ_ENLEVEMENT_EPAVE } from "@/content/seo/serviceFaqs";
import { PhoneIcon } from "@/components/ui/Icons";

const path = "/enlevement-epave-gratuit";

export const metadata: Metadata = metadataForServicePath(path);

const crumbs = [
  { name: "Accueil", path: "/" },
  { name: "Enlèvement épave gratuit", path },
];

export default function Page() {
  return (
    <>
      <BreadcrumbSchema items={crumbs} />
      <FAQSchema faqs={FAQ_ENLEVEMENT_EPAVE} />
      <JsonLd
        data={serviceSchema({
          name: "Enlèvement épave gratuit",
          description:
            "Déplacement et prise en charge sans frais pour le particulier dans le cadre réglementaire VHU agréé, sur tout le territoire d’Île-de-France.",
          url: `${SITE_CONFIG.url}${path}`,
          areaServed: "Île-de-France",
        })}
      />
      <div className="bg-primary py-16 text-white">
        <div className="mx-auto max-w-4xl px-4">
          <nav className="text-sm text-white/70">
            <Link href="/" className="hover:text-white">
              Accueil
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white">Enlèvement épave gratuit</span>
          </nav>
          <h1 className="mt-6 text-4xl font-black md:text-5xl">
            Enlèvement d’épave gratuit en Île-de-France | Épaviste 7j/7
          </h1>
          <p className="mt-4 text-xl text-white/90">
            Déplacement offert, prise en charge par épaviste agréé VHU,
            certificat de destruction remis pour votre tranquillité
            administrative.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-6 py-3 text-base font-bold text-white shadow-md transition hover:bg-secondary-dark"
            >
              <PhoneIcon size={18} />
              <span>Enlèvement gratuit, appelez : {SITE_CONFIG.phone}</span>
            </a>
            <a
              href="#devis"
              className="inline-flex items-center justify-center rounded-full border border-white/40 px-6 py-3 text-base font-semibold text-white transition hover:bg-white/10"
            >
              Planifier l’enlèvement →
            </a>
          </div>
        </div>
      </div>
      <article className="mx-auto max-w-3xl px-4 py-12 prose prose-lg prose-neutral">
        <EnlevementEpaveGratuitLongForm />
        <ServiceFaqBlock faqs={FAQ_ENLEVEMENT_EPAVE} />
      </article>
      <QuoteForm />
    </>
  );
}
