// Gera public/og/*.png (1200x630). Rodar quando mudar um título: node scripts/og-images.mjs
import { writeFileSync } from "node:fs";
import { createElement as h } from "react";
import og from "next/og.js";

const pages = {
  home: "Um funcionário de IA que atende no WhatsApp da sua empresa",
  imobiliarias: "IA para imobiliárias que atende no WhatsApp",
  "atendimento-whatsapp": "Agente de IA para atendimento no WhatsApp",
  "qualificacao-de-leads": "Qualificação de leads com IA no WhatsApp",
};
for (const [slug, title] of Object.entries(pages)) {
  const image = new og.ImageResponse(
    h("div", { style: { width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#2148c0", color: "white" } },
      h("div", { style: { fontSize: 40, color: "#ffd54a" } }, "Verônica IA"),
      h("div", { style: { fontSize: 76, lineHeight: 1.15 } }, title),
      h("div", { style: { fontSize: 32, color: "#ffffff" } }, "veronica-ai.com.br")),
    { width: 1200, height: 630 },
  );
  writeFileSync(`public/og/${slug}.png`, Buffer.from(await image.arrayBuffer()));
}
