import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";

/**
 * Artigos do blog: um `.md` por artigo em `content/blog/`, lido no build.
 * O formato é o que o blog-autopilot da API grava (frontmatter + Markdown);
 * artigo escrito à mão segue o mesmo formato. Arquivos que começam com `_`
 * (ex.: `_casa.md`, fatos da casa) não viram página.
 */

const DIR = path.join(process.cwd(), "content", "blog");

export const BLOG_PATH = "/blog/";
export const postPath = (slug: string) => `/blog/${slug}/`;

export type BlogSource = { title: string; url: string };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  /** AAAA-MM-DD */
  date: string;
  updated?: string;
  author: string;
  cluster?: string;
  cta?: string;
  image?: string;
  imageAlt?: string;
  sources: BlogSource[];
  /** HTML do corpo, já convertido. */
  html: string;
  readingMinutes: number;
};

/** Nome de cada grupo de assunto, como aparece na página. */
export const CLUSTER_LABELS: Record<string, string> = {
  "ia-na-empresa": "IA na empresa",
  vendas: "Vendas e atendimento",
  tecnologia: "Tecnologia",
  custo: "Custo de IA",
  consultoria: "Consultoria",
};

const slugifyHeading = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Markdown → HTML. Link externo abre em outra aba; título de seção ganha âncora. */
function toHtml(markdown: string): string {
  const md = new Marked({ gfm: true });
  md.use({
    renderer: {
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        const t = title ? ` title="${title}"` : "";
        const external = /^https?:\/\//.test(href);
        return external
          ? `<a href="${href}"${t} target="_blank" rel="noopener">${text}</a>`
          : `<a href="${href}"${t}>${text}</a>`;
      },
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        // Só existe um h1 na página (o título); o corpo começa em h2.
        const level = Math.max(depth, 2);
        return `<h${level} id="${slugifyHeading(text)}">${text}</h${level}>\n`;
      },
      image({ href, title, text }) {
        const t = title ? ` title="${title}"` : "";
        return `<img src="${href}" alt="${text}"${t} loading="lazy" decoding="async" />`;
      },
    },
  });
  return md.parse(markdown, { async: false }) as string;
}

const str = (v: unknown) => (typeof v === "string" ? v : v instanceof Date ? v.toISOString().slice(0, 10) : undefined);

function readPost(file: string): BlogPost | null {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const { data, content } = matter(raw);
  if (data.draft === true) return null;

  const slug = file.replace(/\.md$/, "");
  const title = str(data.title);
  const description = str(data.description);
  const date = str(data.date);
  if (!title || !description || !date) {
    throw new Error(`content/blog/${file}: faltam title, description ou date no frontmatter`);
  }

  const words = content.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    title,
    description,
    date,
    updated: str(data.updated),
    author: str(data.author) ?? "Equipe Verônica IA",
    cluster: str(data.cluster),
    cta: str(data.cta),
    image: str(data.image),
    imageAlt: str(data.imageAlt),
    sources: Array.isArray(data.sources)
      ? data.sources.filter((s: BlogSource) => s?.title && s?.url)
      : [],
    html: toHtml(content),
    readingMinutes: Math.max(1, Math.round(words / 200)),
  };
}

let cache: BlogPost[] | undefined;

/** Artigos publicados, do mais novo ao mais antigo. Data no futuro fica de fora. */
export function getPosts(): BlogPost[] {
  if (cache) return cache;
  if (!fs.existsSync(DIR)) return (cache = []);
  const today = new Date().toISOString().slice(0, 10);
  cache = fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map(readPost)
    .filter((p): p is BlogPost => p !== null && p.date <= today)
    .sort((a, b) => b.date.localeCompare(a.date));
  return cache;
}

export const getPost = (slug: string) => getPosts().find((p) => p.slug === slug);

/** "3 de dezembro de 2026" */
export function formatDate(date: string): string {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
