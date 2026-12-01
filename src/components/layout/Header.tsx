"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { DEPARTMENTS, DEPT_ROUTE_BY_SLUG, SERVICE_PAGES, SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/cn";
import { ChevronDownIcon, PhoneIcon, TruckIcon } from "@/components/ui/Icons";

type MenuKey = "services" | "zones" | null;

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopMenu, setDesktopMenu] = useState<MenuKey>(null);
  const [mobileSection, setMobileSection] = useState<MenuKey>("services");
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<number | null>(null);

  const deptLinks = DEPARTMENTS.map((d) => ({
    label: `${d.name} (${d.code})`,
    href: DEPT_ROUTE_BY_SLUG[d.slug] ?? `/epaviste-${d.slug}`,
  }));

  // Ferme les menus à chaque changement de page.
  useEffect(() => {
    setMobileOpen(false);
    setDesktopMenu(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setDesktopMenu(null);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const openMenu = (k: MenuKey) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setDesktopMenu(k);
  };
  const closeMenuSoon = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setDesktopMenu(null), 180);
  };

  const dropdown = (key: Exclude<MenuKey, null>, label: string, items: readonly { href: string; label: string }[], wide = false) => (
    <div className="relative" onMouseEnter={() => openMenu(key)} onMouseLeave={closeMenuSoon}>
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={desktopMenu === key}
        onClick={() => setDesktopMenu(desktopMenu === key ? null : key)}
        className={cn(
          "flex items-center gap-1 rounded-lg px-2 py-2 font-medium transition-colors",
          desktopMenu === key ? "text-primary" : "text-neutral-800 hover:text-primary",
        )}
      >
        {label}
        <ChevronDownIcon size={16} className={cn("transition-transform duration-200", desktopMenu === key && "rotate-180")} />
      </button>
      {/* pt-3 : zone tampon sans trou entre le bouton et la liste */}
      <div
        className={cn(
          "absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 transition-all duration-200",
          desktopMenu === key ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        <div
          className={cn(
            "overflow-hidden rounded-2xl border border-neutral-200 bg-white p-2 shadow-2xl ring-1 ring-black/5",
            wide ? "grid w-[480px] grid-cols-2 gap-1" : "w-72",
          )}
        >
          {items.map((it) => (
            <Link
              key={it.href}
              href={it.href}
              className={cn(
                "block rounded-xl px-3 py-2.5 text-sm font-medium text-neutral-800 transition-colors hover:bg-primary/5 hover:text-primary",
                pathname === it.href && "bg-primary/5 text-primary",
              )}
            >
              {it.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b bg-white transition-shadow duration-300",
          scrolled ? "border-neutral-200 shadow-md" : "border-transparent shadow-sm",
        )}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link href="/" className="group flex items-center gap-2.5 leading-tight" aria-label={`${SITE_CONFIG.name} — accueil`}>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-white transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
              <TruckIcon size={22} />
            </span>
            <span className="flex flex-col">
              <span className="text-xl font-bold text-primary">{SITE_CONFIG.schemaBrandName}</span>
              <span className="text-xs font-medium text-neutral-600">Épaviste agréé · Île-de-France</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-2 md:flex" aria-label="Principale">
            {dropdown("services", "Services", SERVICE_PAGES)}
            {dropdown("zones", "Zones IDF", deptLinks, true)}
            {[
              { href: "/blog", label: "Blog" },
              { href: "/faq", label: "FAQ" },
              { href: "/contact", label: "Contact" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="relative rounded-lg px-2 py-2 font-medium text-neutral-800 transition-colors after:absolute after:inset-x-2 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-secondary after:transition-transform hover:text-primary hover:after:scale-x-100"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <a
            href={SITE_CONFIG.phoneHref}
            className="hidden items-center gap-2 rounded-full bg-secondary px-4 py-2.5 text-sm font-bold text-white shadow transition hover:-translate-y-0.5 hover:bg-secondary-dark hover:shadow-lg md:inline-flex"
          >
            <PhoneIcon size={16} />
            <span className="whitespace-nowrap">{SITE_CONFIG.phone}</span>
          </a>

          <button
            type="button"
            className="relative grid h-11 w-11 place-items-center rounded-xl bg-primary/5 text-primary md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="menu-mobile"
            aria-label="Ouvrir le menu"
            onClick={() => setMobileOpen(true)}
          >
            <span className="flex flex-col gap-1.5">
              <span className="h-0.5 w-6 rounded bg-current" />
              <span className="h-0.5 w-6 rounded bg-current" />
              <span className="h-0.5 w-4 rounded bg-current" />
            </span>
          </button>
        </div>
      </header>

      {/* Menu mobile : hors du <header> pour couvrir tout l'écran */}
      <div
        className={cn(
          "fixed inset-0 z-[90] bg-[#0D2136]/60 backdrop-blur-sm transition-opacity duration-300 md:hidden",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={() => setMobileOpen(false)}
        aria-hidden
      />
      <div
        id="menu-mobile"
        className={cn(
          "fixed inset-y-0 right-0 z-[100] flex w-[min(88vw,360px)] flex-col bg-white shadow-2xl transition-transform duration-300 ease-out md:hidden",
          mobileOpen ? "translate-x-0" : "translate-x-full",
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <div className="flex items-center justify-between bg-primary px-5 py-4 text-white">
          <span className="text-lg font-bold">Menu</span>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-2xl leading-none"
            aria-label="Fermer le menu"
            onClick={() => setMobileOpen(false)}
          >
            ×
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-4" aria-label="Menu mobile">
          {(
            [
              { key: "services" as const, label: "Nos services", items: SERVICE_PAGES },
              { key: "zones" as const, label: "Zones d’intervention", items: deptLinks },
            ]
          ).map((sec) => (
            <div key={sec.key} className="border-b border-neutral-100 py-1">
              <button
                type="button"
                className="flex w-full items-center justify-between py-3 text-left text-base font-semibold text-primary"
                aria-expanded={mobileSection === sec.key}
                onClick={() => setMobileSection(mobileSection === sec.key ? null : sec.key)}
              >
                {sec.label}
                <ChevronDownIcon size={18} className={cn("transition-transform duration-200", mobileSection === sec.key && "rotate-180")} />
              </button>
              <div
                className={cn(
                  "grid transition-all duration-300",
                  mobileSection === sec.key ? "grid-rows-[1fr] pb-2 opacity-100" : "grid-rows-[0fr] opacity-0",
                )}
              >
                <div className="overflow-hidden">
                  {sec.items.map((it) => (
                    <Link
                      key={it.href}
                      href={it.href}
                      className="block rounded-xl px-3 py-2.5 text-[15px] text-neutral-800 active:bg-primary/5"
                      onClick={() => setMobileOpen(false)}
                    >
                      {it.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {[
            { href: "/blog", label: "Blog & conseils" },
            { href: "/faq", label: "Questions fréquentes" },
            { href: "/contact", label: "Contact" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="block border-b border-neutral-100 py-3.5 text-base font-semibold text-primary"
              onClick={() => setMobileOpen(false)}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="border-t border-neutral-100 p-4" style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}>
          <a
            href={SITE_CONFIG.phoneHref}
            className="flex items-center justify-center gap-2 rounded-xl bg-secondary py-3.5 text-base font-bold text-white shadow"
          >
            <PhoneIcon size={18} />
            Appeler le {SITE_CONFIG.phone}
          </a>
          <p className="mt-2 text-center text-xs text-neutral-500">7j/7 de 7 h à 22 h · Enlèvement gratuit</p>
        </div>
      </div>
    </>
  );
}
