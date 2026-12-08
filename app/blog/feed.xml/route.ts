import { BLOG_PATH, getPosts, postPath } from "@/lib/blog";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** RSS do blog em /blog/feed.xml (gerado no build). */
export async function GET() {
  const posts = await getPosts();
  const items = posts
    .map((p) => {
      const url = `${SITE_URL}${postPath(p.slug)}`;
      return `    <item>
      <title>${esc(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${esc(p.description)}</description>
      <pubDate>${new Date(p.publishedAt).toUTCString()}</pubDate>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Blog ${esc(SITE_NAME)}</title>
    <link>${SITE_URL}${BLOG_PATH}</link>
    <description>Agentes de IA na empresa, atendimento e vendas.</description>
    <language>pt-BR</language>
    <atom:link href="${SITE_URL}/blog/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
