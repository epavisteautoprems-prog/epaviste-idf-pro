import Image from "next/image";
import { REALISATIONS } from "@/lib/realisations";
import { SITE_CONFIG } from "@/lib/constants";
import { PhoneIcon } from "@/components/ui/Icons";

export function Realisations() {
  const [first, ...rest] = REALISATIONS;
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-center text-3xl font-bold text-primary md:text-4xl">Nos derniers enlèvements</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-lg text-neutral-600">
          De vraies photos de nos interventions en Île-de-France : véhicules accidentés, anciens ou hors d’usage, chargés
          sur notre plateau.
        </p>

        <div className="mt-10 grid gap-3 md:grid-cols-4 md:grid-rows-2">
          <figure className="group relative overflow-hidden rounded-2xl md:col-span-2 md:row-span-2">
            <div className="relative aspect-[4/3] md:h-full md:aspect-auto">
              <Image src={first.src} alt={first.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
            </div>
            <figcaption className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur">
              {first.caption}
            </figcaption>
          </figure>
          {rest.map((r) => (
            <figure key={r.src} className="group relative overflow-hidden rounded-2xl">
              <div className="relative aspect-[4/3]">
                <Image src={r.src} alt={r.alt} fill sizes="(min-width: 768px) 25vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <figcaption className="absolute bottom-2 left-2 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
                {r.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 text-center">
          <p className="text-neutral-700">
            <strong>Votre véhicule est le prochain ?</strong> Enlèvement gratuit, certificat de destruction remis sur place.
          </p>
          <a
            href={SITE_CONFIG.phoneHref}
            className="btn-shine inline-flex items-center gap-2 rounded-xl bg-secondary px-6 py-3.5 text-base font-bold text-white shadow hover:bg-secondary-dark"
          >
            <PhoneIcon size={18} />
            <span className="whitespace-nowrap">Appeler le {SITE_CONFIG.phone}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
