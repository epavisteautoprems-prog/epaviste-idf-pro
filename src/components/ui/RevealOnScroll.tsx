"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Fait apparaître en douceur les sections de la page quand elles entrent à l'écran.
 * Le contenu reste dans le HTML (rien n'est masqué sans JavaScript, donc rien pour Google).
 * Désactivé si l'utilisateur a demandé moins d'animations.
 */
export function RevealOnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        "main section:not(:first-of-type) h2, main section:not(:first-of-type) .grid > *, main figure, main details, main [data-reveal]",
      ),
    ).filter((el) => !el.closest("[data-no-reveal]") && el.getBoundingClientRect().top > window.innerHeight * 0.9);

    // Décalage léger entre éléments d'une même grille.
    targets.forEach((el) => {
      const parent = el.parentElement;
      const idx = parent && parent.classList.contains("grid") ? Array.from(parent.children).indexOf(el) % 4 : 0;
      el.style.transitionDelay = `${idx * 80}ms`;
      el.classList.add("reveal");
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    targets.forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, [pathname]);

  return null;
}
