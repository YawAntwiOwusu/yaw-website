import { eq } from "drizzle-orm";
import { getAllNotes } from "@/lib/notes";
import { SITE_URL } from "@/lib/site";
import { getDb, winners } from "@/lib/firstdomain/db";

type SitemapEntry = {
  loc: string;
  lastmod?: string;
};

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

async function publishedWinnerEntries(): Promise<SitemapEntry[]> {
  const db = getDb();
  if (!db) return [];

  try {
    const rows = await db
      .select({
        slug: winners.slug,
        updatedAt: winners.updatedAt,
      })
      .from(winners)
      .where(eq(winners.published, true));

    return rows.map((winner) => ({
      loc: `${SITE_URL}/firstdomain/winners/${winner.slug}`,
      lastmod: winner.updatedAt
        ? new Date(winner.updatedAt).toISOString().slice(0, 10)
        : undefined,
    }));
  } catch {
    return [];
  }
}

export async function buildSitemapXml(): Promise<string> {
  const notes = getAllNotes();
  const winnerEntries = await publishedWinnerEntries();

  const entries: SitemapEntry[] = [
    { loc: `${SITE_URL}/` },
    { loc: `${SITE_URL}/about` },
    { loc: `${SITE_URL}/notes` },
    ...notes.map((note) => ({
      loc: `${SITE_URL}/${note.slug}`,
      lastmod: note.datePublished,
    })),
    { loc: `${SITE_URL}/firstdomain` },
    { loc: `${SITE_URL}/firstdomain/builders` },
    { loc: `${SITE_URL}/firstdomain/winners` },
    ...winnerEntries,
  ];

  const urls = entries
    .map((entry) => {
      const lastmod = entry.lastmod
        ? `\n    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`
        : "";
      return `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>${lastmod}\n  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
