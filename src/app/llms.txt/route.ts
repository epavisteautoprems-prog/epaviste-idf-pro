import { CITIES, DEPARTMENTS, DEPT_ROUTE_BY_SLUG, SERVICE_PAGES, SITE_CONFIG } from "@/lib/constants";
import { getAllPostsSorted, THIN_POST_WORDS } from "@/lib/blog";

export const dynamic = "force-static";

/** llms.txt : résumé factuel du site pour les moteurs de réponse IA (ChatGPT, Perplexity, Claude…). */
export function GET() {
  const base = SITE_CONFIG.url.replace(/\/+$/, "");
  const lines = [
    `# ${SITE_CONFIG.schemaBrandName}`,
    "",
    "> Épaviste agréé VHU en Île-de-France : enlèvement d'épave gratuit à domicile, rachat de véhicules hors d'usage, remise du certificat de destruction officiel. Intervention dans les 8 départements franciliens.",
    "",
    "## Informations pratiques",
    `- Téléphone : ${SITE_CONFIG.phone}`,
    `- Horaires : ${SITE_CONFIG.openingHours}`,
    `- Adresse : ${SITE_CONFIG.address}`,
    "- Zone d'intervention : Paris (75), Seine-et-Marne (77), Yvelines (78), Essonne (91), Hauts-de-Seine (92), Seine-Saint-Denis (93), Val-de-Marne (94), Val-d'Oise (95)",
    "",
    "## Services",
    ...SERVICE_PAGES.map((s) => `- [${s.label}](${base}${s.href})`),
    "",
    "## Départements",
    ...DEPARTMENTS.map((d) => {
      const path = DEPT_ROUTE_BY_SLUG[d.slug];
      return path ? `- [Épaviste ${d.name} (${d.code})](${base}${path})` : `- ${d.name} (${d.code})`;
    }),
    "",
    "## Villes",
    ...CITIES.map((c) => `- [Épaviste ${c.name} (${c.dept})](${base}/epaviste-${c.slug})`),
    "",
    "## Guides",
    `- [FAQ](${base}/faq)`,
    ...getAllPostsSorted()
      .filter((p) => (p.wordCount ?? 0) >= THIN_POST_WORDS)
      .map((p) => `- [${p.title}](${base}/blog/${p.slug})`),
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=86400" },
  });
}
