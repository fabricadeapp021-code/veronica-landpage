import type { Metadata } from "next";
import Header from "@/components/Header";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import VeronicaChatBubble from "@/components/VeronicaChatBubble";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Tecnologia: RAG, MCP, A2A e guardrails | Verônica IA",
  description:
    "Como os agentes da Verônica IA funcionam por dentro: RAG, MCP, colaboração entre agentes (A2A), guardrails e sua própria chave de IA, explicados em linguagem simples.",
  path: "/tecnologia/",
  image: "/og/home.png",
});

/** Só o que existe no produto hoje. Fine-tuning não entra: a plataforma não treina modelos. */
const TERMS = [
  {
    term: "RAG",
    name: "Respostas com base nos seus documentos",
    plain: "Antes de responder, o agente procura nos manuais, tabelas e arquivos da sua empresa e usa o que encontrou. Assim ele não inventa a resposta.",
    detail: "A busca combina significado e palavra-chave, reordena os trechos por relevância e acrescenta contexto a cada trecho na hora de guardar o documento.",
  },
  {
    term: "MCP",
    name: "Conexão com outras ferramentas",
    plain: "MCP é um padrão aberto para ligar a IA a sistemas externos. Com ele, o agente usa ferramentas de outros fornecedores sem programação nova.",
    detail: "Além do MCP, a plataforma tem conexões prontas com WhatsApp, Google, ClickUp, HubSpot, Slack e outros.",
  },
  {
    term: "A2A",
    name: "Agentes que trabalham juntos",
    plain: "Um agente pode pedir ajuda a outro: a corretora passa um caso para o agente de crédito, por exemplo.",
    detail: "Você decide quem pode pedir o quê a quem. Cada pedido entre agentes fica registrado.",
  },
  {
    term: "Guardrails",
    name: "Regras de segurança",
    plain: "Verificações que revisam o que entra e o que sai da conversa: dados pessoais como CPF, tentativas de enganar o agente (prompt injection) e respostas sem base nos documentos.",
    detail: "Nesta fase, as verificações registram os casos para ajuste das regras antes de passar a bloquear.",
  },
  {
    term: "Agentes com ferramentas",
    name: "IA que faz, não só conversa",
    plain: "O agente consulta catálogo, cria card no CRM, marca na agenda e envia e-mail, dentro das permissões que você liga.",
    detail: "Cada ferramenta é ligada por agente: ele só faz o que você permitiu.",
  },
  {
    term: "BYOK",
    name: "Sua chave de IA",
    plain: "Você usa a chave do seu provedor de IA, como a OpenAI, e paga o consumo direto a ele, sem crédito intermediário.",
    detail: "A chave fica guardada criptografada e só é usada pelos agentes da sua empresa.",
  },
];

export default function TechnologyPage() {
  return (
    <main>
      <Header />
      <article className="mx-auto max-w-4xl space-y-14 px-4 pb-8 pt-28 sm:px-6 lg:pt-36">
        <header className="space-y-6">
          <p className="text-sm font-semibold text-brand-600">Tecnologia</p>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Como os agentes funcionam por dentro</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-ink-soft">
            Os termos que aparecem em toda conversa sobre IA, explicados em linguagem simples, e como cada um é usado na Verônica IA.
          </p>
        </header>

        <div className="grid gap-5 sm:grid-cols-2">
          {TERMS.map((t) => (
            <section key={t.term} className="space-y-3 rounded-lg border border-line bg-white p-6">
              <p className="w-fit rounded-full bg-brand-50 px-3 py-1 text-sm font-bold text-brand-700">{t.term}</p>
              <h2 className="text-xl font-bold">{t.name}</h2>
              <p className="leading-relaxed">{t.plain}</p>
              <p className="text-sm leading-relaxed text-ink-soft">{t.detail}</p>
            </section>
          ))}
        </div>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">O que a plataforma não faz</h2>
          <ul className="list-disc space-y-3 pl-5 text-ink-soft">
            <li>Não treina modelos próprios (fine-tuning). Os agentes usam modelos de mercado com os seus documentos e as suas regras.</li>
            <li>Não usa as conversas de um cliente para atender outro: cada empresa tem os seus dados separados.</li>
          </ul>
        </section>
      </article>
      <CTA />
      <Footer />
      <VeronicaChatBubble />
    </main>
  );
}
