import { Marked } from "marked";

/**
 * Artigos do blog, lidos da API da Verônica (`GET /public/blog/posts`) na hora
 * do build. O blog-autopilot publica terça e sexta; o GitHub Actions monta o
 * site depois e envia por FTP para a Hostinger.
 *
 * Com BLOG_REQUIRE_API=true (CI), API fora do ar derruba o build: melhor não
 * publicar do que publicar o blog vazio e apagar os artigos do servidor.
 */

const REQUIRE_API = process.env.BLOG_REQUIRE_API === "true";

const API_URL = (
  process.env.BLOG_API_URL ||
  process.env.NEXT_PUBLIC_OPENCLAW_API_URL ||
  "https://api-veronica.caprover.veronica-ai.com.br"
).replace(/\/$/, "");

export const BLOG_PATH = "/blog/";
export const postPath = (slug: string) => `/blog/${slug}/`;

export type BlogSource = { title: string; url: string };

export type BlogPostSummary = {
  slug: string;
  title: string;
  description: string;
  author: string;
  cluster?: string;
  image?: string;
  imageAlt?: string;
  /** AAAA-MM-DD */
  date: string;
  /** ISO completo, para o sitemap e o Google. */
  publishedAt: string;
  updatedAt?: string;
  readingMinutes: number;
};

export type BlogPost = BlogPostSummary & {
  cta?: string;
  sources: BlogSource[];
  /** HTML do corpo, já convertido. */
  html: string;
};

/** Nome de cada grupo de assunto, como aparece na página. */
export const CLUSTER_LABELS: Record<string, string> = {
  "ia-na-empresa": "IA na empresa",
  vendas: "Vendas e atendimento",
  tecnologia: "Tecnologia",
  custo: "Custo de IA",
  consultoria: "Consultoria",
};

type ApiSummary = {
  slug: string;
  title: string;
  description: string;
  author: string;
  cluster?: string;
  imageUrl?: string;
  imageAlt?: string;
  publishedAt: string;
  updatedAt?: string;
  readingMinutes: number;
};
type ApiPost = ApiSummary & { markdown: string; cta?: string; sources?: BlogSource[] };

async function api<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API_URL}${path}`, {
      cache: "force-cache",
      signal: AbortSignal.timeout(15000),
    });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as T;
  } catch (error) {
    const message = `[blog] ${API_URL}${path}: ${(error as Error).message}`;
    if (REQUIRE_API) throw new Error(message);
    console.error(message);
    return null;
  }
}

function summary(p: ApiSummary): BlogPostSummary {
  return {
    slug: p.slug,
    title: p.title,
    description: p.description,
    author: p.author,
    cluster: p.cluster,
    image: p.imageUrl,
    imageAlt: p.imageAlt,
    date: p.publishedAt.slice(0, 10),
    publishedAt: p.publishedAt,
    updatedAt: p.updatedAt,
    readingMinutes: p.readingMinutes,
  };
}

/** Artigos publicados, do mais novo ao mais antigo. */
export async function getPosts(): Promise<BlogPostSummary[]> {
  const data = await api<{ items: ApiSummary[] }>("/public/blog/posts?limit=200");
  return (data?.items ?? []).map(summary);
}

export async function getPost(slug: string): Promise<BlogPost | null> {
  if (!/^[a-z0-9-]{1,140}$/.test(slug)) return null;
  const p = await api<ApiPost>(`/public/blog/posts/${slug}`);
  if (!p) return null;
  return { ...summary(p), cta: p.cta, sources: p.sources ?? [], html: toHtml(p.markdown) };
}

const slugifyHeading = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const escAttr = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/**
 * Markdown → HTML. HTML cru do texto vira texto (o conteúdo vem de IA e de
 * páginas lidas na web). Link externo abre em outra aba; seção ganha âncora.
 */
function toHtml(markdown: string): string {
  const md = new Marked({ gfm: true });
  md.use({
    renderer: {
      html({ text }) {
        return escAttr(text);
      },
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        if (!/^(https?:\/\/|\/|#)/.test(href)) return text;
        const t = title ? ` title="${escAttr(title)}"` : "";
        return /^https?:\/\//.test(href)
          ? `<a href="${escAttr(href)}"${t} target="_blank" rel="noopener">${text}</a>`
          : `<a href="${escAttr(href)}"${t}>${text}</a>`;
      },
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        // Só existe um h1 na página (o título); o corpo começa em h2.
        const level = Math.max(depth, 2);
        return `<h${level} id="${slugifyHeading(text)}">${text}</h${level}>\n`;
      },
      image({ href, title, text }) {
        if (!/^(https?:\/\/|\/)/.test(href)) return "";
        const t = title ? ` title="${escAttr(title)}"` : "";
        return `<img src="${escAttr(href)}" alt="${escAttr(text)}"${t} loading="lazy" decoding="async" />`;
      },
    },
  });
  return md.parse(markdown, { async: false }) as string;
}

/** "3 de dezembro de 2026" */
export function formatDate(date: string): string {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** URL absoluta para Open Graph e dados estruturados. */
export function absoluteUrl(siteUrl: string, url: string): string {
  return /^https?:\/\//.test(url) ? url : `${siteUrl}${url}`;
}
