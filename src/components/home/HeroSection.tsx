import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";
import { AwardIcon, CheckIcon, ClockIcon, EuroIcon, PhoneIcon } from "@/components/ui/Icons";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0D2136] via-[#123049] to-primary text-white">
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-14 pt-10 md:grid-cols-[1.1fr_1fr] md:pb-20 md:pt-16">
        <div className="animate-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold ring-1 ring-white/15 md:text-sm">
            <span className="h-2 w-2 rounded-full bg-accent-light" aria-hidden />
            Enlèvement gratuit · Agréé Préfecture
          </p>

          <h1 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
            Épaviste agréé en <span className="text-secondary-light">Île-de-France</span>
          </h1>

          <p className="mt-5 max-w-xl text-lg text-white/85 md:text-xl">
            On vient chercher votre épave <strong className="text-white">gratuitement</strong> sous 24 à 48 h, on vous
            rachète les véhicules qui ont encore de la valeur et on vous remet le certificat de destruction.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={SITE_CONFIG.phoneHref}
              className="btn-shine inline-flex items-center justify-center gap-2.5 rounded-xl bg-secondary px-7 py-4 text-lg font-bold text-white shadow-lg shadow-black/25 transition hover:-translate-y-0.5 hover:bg-secondary-dark"
            >
              <PhoneIcon size={22} />
              <span className="whitespace-nowrap">Appeler le {SITE_CONFIG.phone}</span>
            </a>
            <Link
              href="#devis"
              className="inline-flex items-center justify-center rounded-xl bg-white/10 px-7 py-4 text-lg font-semibold ring-1 ring-white/30 transition hover:bg-white/15"
            >
              Estimation gratuite en 2 min
            </Link>
          </div>

          <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-3 text-sm text-white/90 md:text-base">
            <li className="flex items-center gap-2">
              <EuroIcon size={18} className="shrink-0 text-secondary-light" />
              0 € d’enlèvement
            </li>
            <li className="flex items-center gap-2">
              <ClockIcon size={18} className="shrink-0 text-secondary-light" />
              7j/7, de 7 h à 22 h
            </li>
            <li className="flex items-center gap-2">
              <AwardIcon size={18} className="shrink-0 text-secondary-light" />
              {`${SITE_CONFIG.vehiclesCount.toLocaleString("fr-FR")}+ véhicules enlevés`}
            </li>
            <li className="flex items-center gap-2">
              <CheckIcon size={18} className="shrink-0 text-secondary-light" />
              Membre FEDEREC
            </li>
          </ul>
        </div>

        <div className="relative animate-fade-up delay-200">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl ring-1 ring-white/15">
            <Image
              src="/realisations/enlevement-mazda-cx5-accidentee.webp"
              alt="Véhicule accidenté chargé sur la dépanneuse plateau d'Épaviste IDF Pro"
              fill
              priority
              fetchPriority="high"
              sizes="(min-width: 768px) 45vw, 100vw"
              className="animate-kenburns object-cover"
            />
          </div>
          <p className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium backdrop-blur">
            Photo réelle d’un de nos enlèvements
          </p>
        </div>
      </div>
    </section>
  );
}
