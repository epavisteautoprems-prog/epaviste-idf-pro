import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";
import { PhoneIcon } from "@/components/ui/Icons";

/** Mobile : barre d'appel fixe en bas d'écran. Ordinateur : bouton d'appel discret en bas à droite. */
export function FloatingCTA() {
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-neutral-200 bg-white/95 backdrop-blur md:hidden">
        <div className="flex items-center gap-2 px-3 py-2.5" style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}>
          <a
            href={SITE_CONFIG.phoneHref}
            className="btn-shine flex flex-1 items-center justify-center gap-2 rounded-xl bg-secondary px-4 py-3 text-base font-bold text-white shadow-sm"
          >
            <PhoneIcon size={18} />
            <span className="whitespace-nowrap">Appeler · {SITE_CONFIG.phone}</span>
          </a>
          <Link href="/#devis" className="rounded-xl border border-neutral-300 px-3 py-3 text-sm font-semibold text-primary">
            Devis
          </Link>
        </div>
      </div>
      <a
        href={SITE_CONFIG.phoneHref}
        aria-label={`Appeler ${SITE_CONFIG.phone}`}
        className="animate-soft-pulse fixed bottom-8 right-8 z-50 hidden items-center gap-2 rounded-full bg-secondary px-5 py-3 text-sm font-bold text-white shadow-xl ring-4 ring-white transition hover:bg-secondary-dark md:flex"
      >
        <PhoneIcon size={18} />
        <span className="whitespace-nowrap">{SITE_CONFIG.phone}</span>
      </a>
    </>
  );
}
