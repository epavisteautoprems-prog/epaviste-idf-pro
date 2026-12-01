"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

/**
 * Mesure d'audience Google Analytics 4 + comptage des clics sur le numéro de téléphone.
 * - Inactif tant que NEXT_PUBLIC_GA_ID n'est pas défini dans Vercel.
 * - Consentement refusé par défaut (Consent Mode v2) : aucun cookie sans accord.
 * - Événement « click_tel » à chaque clic sur un lien tel:, avec la page d'origine.
 */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const STORAGE_KEY = "consent-mesure-audience";

type Gtag = (...args: unknown[]) => void;

function gtag(...args: unknown[]) {
  const w = window as unknown as { gtag?: Gtag; dataLayer?: unknown[] };
  if (!w.gtag) {
    // gtag pas encore chargé : même file d'attente que le snippet officiel.
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    };
  }
  w.gtag(...args);
}

function readChoice(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function saveChoice(v: string) {
  try {
    window.localStorage.setItem(STORAGE_KEY, v);
  } catch {
    /* stockage indisponible : on ne mémorise pas */
  }
}

export function CallAnalytics() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    if (!GA_ID) return;
    const choice = readChoice();
    if (!choice) setShowBanner(true);

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href^='tel:']");
      if (!a) return;
      // Emplacement du bouton : permet de savoir quels appels à l'action convertissent le mieux.
      const zone = a.closest("[data-cta]")?.getAttribute("data-cta")
        ?? (a.closest("header") ? "en-tete"
          : a.closest("footer") ? "pied-de-page"
          : a.closest(".fixed") ? "bouton-flottant"
          : a.closest("main section:first-of-type") ? "haut-de-page"
          : "contenu");
      gtag("event", "click_tel", {
        page_path: window.location.pathname,
        link_text: (a.textContent ?? "").trim().slice(0, 60),
        cta_location: zone,
      });
      // Événement de conversion distinct, à marquer comme « événement clé » dans GA4.
      gtag("event", "generate_lead", { method: "telephone", cta_location: zone, page_path: window.location.pathname });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  if (!GA_ID) return null;

  const decide = (granted: boolean) => {
    saveChoice(granted ? "granted" : "denied");
    gtag("consent", "update", { analytics_storage: granted ? "granted" : "denied" });
    setShowBanner(false);
  };

  return (
    <>
      <Script id="ga-consent-default" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
try{if(localStorage.getItem('${STORAGE_KEY}')==='granted'){gtag('consent','update',{analytics_storage:'granted'});}}catch(e){}
gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      {showBanner ? (
        <div
          role="dialog"
          aria-label="Mesure d'audience"
          style={{
            position: "fixed",
            left: 12,
            right: 12,
            bottom: 12,
            zIndex: 60,
            maxWidth: 520,
            margin: "0 auto",
            background: "#fff",
            color: "#0f172a",
            border: "1px solid #e2e8f0",
            borderRadius: 16,
            boxShadow: "0 10px 30px rgba(0,0,0,.15)",
            padding: 16,
            fontSize: 14,
            lineHeight: 1.4,
          }}
        >
          <p style={{ margin: 0 }}>
            Nous mesurons la fréquentation du site pour l’améliorer. Acceptez-vous les cookies de mesure d’audience ?
          </p>
          <div style={{ display: "flex", gap: 8, marginTop: 12, justifyContent: "flex-end" }}>
            <button
              type="button"
              onClick={() => decide(false)}
              style={{ padding: "8px 14px", borderRadius: 10, border: "1px solid #cbd5e1", background: "#fff", cursor: "pointer" }}
            >
              Refuser
            </button>
            <button
              type="button"
              onClick={() => decide(true)}
              style={{ padding: "8px 14px", borderRadius: 10, border: 0, background: "#0f172a", color: "#fff", cursor: "pointer" }}
            >
              Accepter
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
