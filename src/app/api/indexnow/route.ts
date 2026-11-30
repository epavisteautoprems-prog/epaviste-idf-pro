import sitemap from "@/app/sitemap";

/**
 * IndexNow : signale les pages nouvelles ou modifiées à Bing (et donc à ChatGPT, Copilot,
 * DuckDuckGo, Yandex…). Appelé chaque jour par la tâche planifiée Vercel (vercel.json → crons).
 * ?all=1 envoie toutes les URL du sitemap (utile une seule fois, au lancement).
 */
const KEY = "3373a714ac7ea7ddca3de90d4b825835";
const HOST = "epaviste-idf-pro.fr";
const RECENT_DAYS = 3;

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const all = url.searchParams.get("all") === "1";
  const fromCron = (req.headers.get("user-agent") ?? "").includes("vercel-cron");
  if (!fromCron && url.searchParams.get("key") !== KEY) {
    return Response.json({ ok: false, error: "forbidden" }, { status: 403 });
  }

  const since = Date.now() - RECENT_DAYS * 24 * 60 * 60 * 1000;
  const urlList = (await Promise.resolve(sitemap()))
    .filter((e) => {
      if (all) return true;
      const lm = e.lastModified ? new Date(e.lastModified).getTime() : 0;
      return lm >= since;
    })
    .map((e) => e.url)
    .slice(0, 10000);

  if (!urlList.length) return Response.json({ ok: true, submitted: 0 });

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
    cache: "no-store",
  });
  return Response.json({ ok: res.ok, status: res.status, submitted: urlList.length });
}
