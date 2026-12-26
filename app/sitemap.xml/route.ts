import { buildSitemapXml } from "@/lib/sitemap.server";

export async function GET() {
  const xml = await buildSitemapXml();
  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
