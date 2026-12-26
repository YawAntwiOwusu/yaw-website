const ROBOTS_TXT = `User-agent: Googlebot
Allow: /
Disallow: /firstdomain/admin/
Disallow: /api/

User-agent: Bingbot
Allow: /
Disallow: /firstdomain/admin/
Disallow: /api/

User-agent: GPTBot
Allow: /
Disallow: /firstdomain/admin/
Disallow: /api/

User-agent: OAI-SearchBot
Allow: /
Disallow: /firstdomain/admin/
Disallow: /api/

User-agent: ChatGPT-User
Allow: /
Disallow: /firstdomain/admin/
Disallow: /api/

User-agent: ClaudeBot
Allow: /
Disallow: /firstdomain/admin/
Disallow: /api/

User-agent: PerplexityBot
Allow: /
Disallow: /firstdomain/admin/
Disallow: /api/

User-agent: Twitterbot
Allow: /
Disallow: /firstdomain/admin/
Disallow: /api/

User-agent: *
Allow: /
Disallow: /firstdomain/admin/
Disallow: /api/

Sitemap: https://yawantwiowusu.com/sitemap.xml
`;

export function GET() {
  return new Response(ROBOTS_TXT, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
