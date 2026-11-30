import bundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
        pathname: "/**",
      },
    ],
  },
  experimental: {
    optimizeCss: true,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.epaviste-idf-pro.fr",
          },
        ],
        destination: "https://epaviste-idf-pro.fr/:path*",
        permanent: true,
      },
      {
        source: "/:path+/",
        destination: "/:path+",
        permanent: true,
      },
      // Articles courts regroupés en guides complets (nov. 2026)
      { source: "/blog/epave-sans-carte-grise-78", destination: "/blog/epave-sans-carte-grise", permanent: true },
      { source: "/blog/epave-sans-carte-grise-75", destination: "/blog/epave-sans-carte-grise", permanent: true },
      { source: "/blog/epave-sans-carte-grise-77", destination: "/blog/epave-sans-carte-grise", permanent: true },
      { source: "/blog/epave-sans-carte-grise-91", destination: "/blog/epave-sans-carte-grise", permanent: true },
      { source: "/blog/epave-sans-carte-grise-92", destination: "/blog/epave-sans-carte-grise", permanent: true },
      { source: "/blog/epave-sans-carte-grise-93", destination: "/blog/epave-sans-carte-grise", permanent: true },
      { source: "/blog/epave-sans-carte-grise-94", destination: "/blog/epave-sans-carte-grise", permanent: true },
      { source: "/blog/epave-sans-carte-grise-montreuil", destination: "/blog/epave-sans-carte-grise", permanent: true },
      { source: "/blog/epave-sans-carte-grise-pontoise", destination: "/blog/epave-sans-carte-grise", permanent: true },
      { source: "/blog/epave-carte-grise-perdue-78", destination: "/blog/epave-sans-carte-grise", permanent: true },
      { source: "/blog/epave-documents-75", destination: "/blog/demarches-administratives-cession-epave", permanent: true },
      { source: "/blog/epave-documents-77", destination: "/blog/demarches-administratives-cession-epave", permanent: true },
      { source: "/blog/epave-documents-78", destination: "/blog/demarches-administratives-cession-epave", permanent: true },
      { source: "/blog/epave-documents-91", destination: "/blog/demarches-administratives-cession-epave", permanent: true },
      { source: "/blog/epave-documents-92", destination: "/blog/demarches-administratives-cession-epave", permanent: true },
      { source: "/blog/epave-documents-93", destination: "/blog/demarches-administratives-cession-epave", permanent: true },
      { source: "/blog/epave-documents-94", destination: "/blog/demarches-administratives-cession-epave", permanent: true },
      { source: "/blog/epave-documents-95", destination: "/blog/demarches-administratives-cession-epave", permanent: true },
      { source: "/blog/difference-cession-destruction-vhu", destination: "/blog/demarches-administratives-cession-epave", permanent: true },
      { source: "/blog/epave-sous-sol-75", destination: "/blog/epave-parking-sous-sol-comment-faire", permanent: true },
      { source: "/blog/epave-sous-sol-77", destination: "/blog/epave-parking-sous-sol-comment-faire", permanent: true },
      { source: "/blog/epave-sous-sol-78", destination: "/blog/epave-parking-sous-sol-comment-faire", permanent: true },
      { source: "/blog/epave-sous-sol-91", destination: "/blog/epave-parking-sous-sol-comment-faire", permanent: true },
      { source: "/blog/epave-sous-sol-92", destination: "/blog/epave-parking-sous-sol-comment-faire", permanent: true },
      { source: "/blog/epave-sous-sol-93", destination: "/blog/epave-parking-sous-sol-comment-faire", permanent: true },
      { source: "/blog/epave-sous-sol-94", destination: "/blog/epave-parking-sous-sol-comment-faire", permanent: true },
      { source: "/blog/epave-sous-sol-95", destination: "/blog/epave-parking-sous-sol-comment-faire", permanent: true },
      { source: "/blog/epave-sous-sol-creteil", destination: "/blog/epave-parking-sous-sol-comment-faire", permanent: true },
      { source: "/blog/epave-sous-sol-levallois", destination: "/blog/epave-parking-sous-sol-comment-faire", permanent: true },
      { source: "/blog/epave-sous-sol-vincennes", destination: "/blog/epave-parking-sous-sol-comment-faire", permanent: true },
      { source: "/blog/enlevement-vs-rachat-75", destination: "/blog/enlevement-gratuit-ou-rachat-epave", permanent: true },
      { source: "/blog/enlevement-vs-rachat-77", destination: "/blog/enlevement-gratuit-ou-rachat-epave", permanent: true },
      { source: "/blog/enlevement-vs-rachat-78", destination: "/blog/enlevement-gratuit-ou-rachat-epave", permanent: true },
      { source: "/blog/enlevement-vs-rachat-91", destination: "/blog/enlevement-gratuit-ou-rachat-epave", permanent: true },
      { source: "/blog/enlevement-vs-rachat-92", destination: "/blog/enlevement-gratuit-ou-rachat-epave", permanent: true },
      { source: "/blog/enlevement-vs-rachat-93", destination: "/blog/enlevement-gratuit-ou-rachat-epave", permanent: true },
      { source: "/blog/enlevement-vs-rachat-94", destination: "/blog/enlevement-gratuit-ou-rachat-epave", permanent: true },
      { source: "/blog/enlevement-vs-rachat-95", destination: "/blog/enlevement-gratuit-ou-rachat-epave", permanent: true },
      { source: "/blog/prix-rachat-epave-2024", destination: "/blog/enlevement-gratuit-ou-rachat-epave", permanent: true },
      { source: "/blog/rachat-epave-berline-colombes", destination: "/blog/enlevement-gratuit-ou-rachat-epave", permanent: true },
      { source: "/blog/enlevement-epave-gratuit-mythe-ou-realite", destination: "/blog/enlevement-gratuit-ou-rachat-epave", permanent: true },
      { source: "/blog/epave-non-gage-75", destination: "/blog/certificat-non-gage-epave-idf", permanent: true },
      { source: "/blog/non-gage-argenteuil-epave", destination: "/blog/certificat-non-gage-epave-idf", permanent: true },
      { source: "/blog/non-gage-neuilly-sur-seine", destination: "/blog/certificat-non-gage-epave-idf", permanent: true },
      { source: "/blog/epave-urgence-77", destination: "/blog/enlevement-epave-urgence-24h-idf", permanent: true },
      { source: "/blog/epave-urgence-92", destination: "/blog/enlevement-epave-urgence-24h-idf", permanent: true },
      { source: "/blog/epave-urgence-95", destination: "/blog/enlevement-epave-urgence-24h-idf", permanent: true },
      { source: "/blog/epave-bloque-sortie-garage-ivry", destination: "/blog/enlevement-epave-urgence-24h-idf", permanent: true },
      { source: "/blog/enlevement-epave-weekend-versailles", destination: "/blog/enlevement-epave-urgence-24h-idf", permanent: true },
      { source: "/blog/epave-weekend-78", destination: "/blog/enlevement-epave-urgence-24h-idf", permanent: true },
      { source: "/blog/epave-sans-cle-94", destination: "/blog/epave-sans-cle", permanent: true },
      { source: "/blog/epave-sans-cle-maisons-alfort", destination: "/blog/epave-sans-cle", permanent: true },
      { source: "/blog/epave-sans-cle-villejuif", destination: "/blog/epave-sans-cle", permanent: true },
      { source: "/blog/epave-sans-batterie-95", destination: "/blog/epave-sans-cle", permanent: true },
      { source: "/blog/epave-sans-batterie-sarcelles", destination: "/blog/epave-sans-cle", permanent: true },
      { source: "/blog/epave-accidentee-93", destination: "/blog/vendre-voiture-accidentee-idf", permanent: true },
      { source: "/blog/epave-accidentee-drancy-que-faire", destination: "/blog/vendre-voiture-accidentee-idf", permanent: true },
      { source: "/blog/rachat-epave-voiture-accidentee-saint-denis", destination: "/blog/vendre-voiture-accidentee-idf", permanent: true },
      { source: "/blog/epave-utilitaire-91", destination: "/blog/rachat-epave-utilitaire-societe-idf", permanent: true },
      { source: "/blog/epave-utilitaire-bobigny", destination: "/blog/rachat-epave-utilitaire-societe-idf", permanent: true },
      { source: "/blog/epave-utilitaire-nanterre-entreprise", destination: "/blog/rachat-epave-utilitaire-societe-idf", permanent: true },
      { source: "/blog/epave-succession-cergy", destination: "/blog/epave-suite-succession-demarches", permanent: true },
      { source: "/blog/epave-sans-ct-aubervilliers", destination: "/blog/epave-sans-controle-technique-que-faire", permanent: true },
    ];
  },
};

export default withBundleAnalyzer(nextConfig);
