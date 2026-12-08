import type { Metadata } from "next";

export const SITE_URL = "https://veronica-ai.com.br";
export const SITE_NAME = "Verônica IA";
/** Documentação pública (Mintlify). Troca aqui quando existir docs.veronica-ai.com.br. */
export const DOCS_URL = process.env.NEXT_PUBLIC_DOCS_URL || "https://veronica-ia.mintlify.site";

/** Metadados próprios de cada página: título, descrição, canonical e imagem de compartilhamento. */
export function pageMetadata(input: { title: string; description: string; path: string; image: string }): Metadata {
  const { title, description, path, image } = input;
  const images = [{ url: image, width: 1200, height: 630, alt: title }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SITE_NAME, locale: "pt_BR", type: "website", images },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
