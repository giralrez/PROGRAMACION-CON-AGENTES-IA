import { timelineEvents } from "@/data/predictions";

export const dynamic = "force-static";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

const MONTHS: Record<string, string> = {
  Enero: "Jan",
  Febrero: "Feb",
  Marzo: "Mar",
  Abril: "Apr",
  Mayo: "May",
  Junio: "Jun",
  Julio: "Jul",
  Agosto: "Aug",
  Septiembre: "Sep",
  Octubre: "Oct",
  Noviembre: "Nov",
  Diciembre: "Dec",
};

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toRfc822(date: string, year: number): string {
  const month = MONTHS[date.split(" ")[0]] ?? "Jan";
  return `01 ${month} ${year} 00:00:00 +0000`;
}

export function GET() {
  const items = timelineEvents
    .map((event) => {
      const link = `${SITE_URL}/#${event.id}`;
      return [
        "    <item>",
        `      <title>${escapeXml(`${event.figure} — ${event.date}`)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid>${escapeXml(link)}</guid>`,
        `      <pubDate>${toRfc822(event.date, event.year)}</pubDate>`,
        `      <description>${escapeXml(event.quote)}</description>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0">',
    "  <channel>",
    "    <title>Profecías Incumplidas</title>",
    `    <link>${escapeXml(SITE_URL)}</link>`,
    "    <description>La línea del tiempo de los que anunciaron el fin de los programadores.</description>",
    "    <language>es</language>",
    `    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>`,
    items,
    "  </channel>",
    "</rss>",
  ].join("\n");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
