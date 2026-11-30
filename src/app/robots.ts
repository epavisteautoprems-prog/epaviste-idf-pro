import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/constants";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/", "/merci"],
      },
      // Moteurs de réponse IA (GEO) : autorisés explicitement à lire le site.
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-SearchBot",
          "PerplexityBot",
          "Google-Extended",
          "Applebot-Extended",
          "Bingbot",
        ],
        allow: "/",
        disallow: ["/api/", "/admin/", "/merci"],
      },
    ],
    sitemap: `${SITE_CONFIG.url.replace(/\/$/, "")}/sitemap.xml`,
    host: SITE_CONFIG.url.replace(/\/$/, ""),
  };
}
