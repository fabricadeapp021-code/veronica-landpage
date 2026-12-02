/**
 * Páginas de solução (/solucoes/<slug>/). Só descrever o que o produto faz hoje:
 * sem número, depoimento ou integração que não exista no código.
 */
export interface Solution {
  slug: string;
  menuLabel: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  problems: string[];
  steps: { title: string; text: string }[];
  limits: string[];
  faq: { q: string; a: string }[];
}

const byok = {
  q: "Preciso pagar a IA à parte?",
  a: "Sim. Você usa a chave do seu provedor de IA, como a OpenAI, e paga o consumo direto a ele. A plataforma não vende créditos de IA.",
};

export const SOLUTIONS: Solution[] = [
  {
    slug: "imobiliarias",
    menuLabel: "Imobiliárias",
    title: "IA para imobiliárias: atendimento no WhatsApp | Verônica IA",
    description:
      "Corretora de IA que busca no seu catálogo, simula financiamento e passa o lead para o corretor, pelo WhatsApp.",
    h1: "IA para imobiliárias que atende no WhatsApp",
    intro:
      "Uma corretora de IA conversa com o interessado, entende o que ele procura, apresenta imóveis do seu catálogo e entrega a conversa ao seu corretor na hora da visita.",
    problems: [
      "O interessado chama à noite ou no fim de semana e ninguém responde.",
      "O corretor gasta tempo com quem ainda não sabe região, valor ou tipo de imóvel.",
      "O histórico fica espalhado no celular de cada um.",
    ],
    steps: [
      { title: "Você sobe o catálogo", text: "Por planilha ou sincronizando o site em WordPress. A IA é orientada a apresentar só imóveis do catálogo." },
      { title: "A IA entende o perfil", text: "Pergunta objetivo, região, orçamento e tipo de imóvel, e busca as opções." },
      { title: "Simula o financiamento", text: "Usa as taxas e os limites dos bancos que você cadastrou. É uma estimativa, não uma aprovação." },
      { title: "Passa para o corretor", text: "O lead é registrado no CRM e pode virar um card no ClickUp, com o histórico da conversa." },
    ],
    limits: [
      "Não aprova crédito nem substitui a análise do banco.",
      "Não fecha contrato nem substitui o corretor.",
      "A resposta depende de um catálogo atualizado.",
    ],
    faq: [
      { q: "Preciso trocar meu número de WhatsApp?", a: "Depende da conexão escolhida. Conte como você usa o número hoje e avaliamos o melhor caminho antes de conectar." },
      { q: "Funciona com o meu site?", a: "Se ele for em WordPress, o catálogo pode ser sincronizado. Nos outros casos, use uma planilha." },
      byok,
    ],
  },
  {
    slug: "atendimento-whatsapp",
    menuLabel: "Atendimento no WhatsApp",
    title: "Agente de IA para atendimento no WhatsApp | Verônica IA",
    description:
      "Agente de IA que responde no WhatsApp com base nos seus documentos, usa suas ferramentas e chama uma pessoa quando precisa.",
    h1: "Agente de IA para atendimento no WhatsApp",
    intro:
      "Seu cliente manda mensagem e recebe resposta a qualquer hora, com base nos documentos da sua empresa. Quando o assunto pede uma pessoa, o agente encaminha.",
    problems: [
      "As mesmas perguntas chegam todos os dias e tomam o tempo da equipe.",
      "O cliente espera horas por uma resposta simples.",
      "O robô de menu não entende o que a pessoa escreveu.",
    ],
    steps: [
      { title: "Conecte o WhatsApp", text: "Pela API oficial da Meta, com a conta em nome da sua empresa." },
      { title: "Ensine o agente", text: "Envie documentos e defina o tom, as regras e o que ele não deve responder." },
      { title: "Ligue as ferramentas", text: "Agenda, planilhas e e-mail do Google, ClickUp, HubSpot, Slack e outras conexões." },
      { title: "Acompanhe", text: "Veja as conversas no painel e ajuste as instruções com casos reais." },
    ],
    limits: [
      "Como toda IA, pode errar: comece com assuntos simples e revise as conversas.",
      "Na API oficial, iniciar conversa exige modelo de mensagem aprovado pela Meta.",
      "Não deve decidir sozinho sobre temas médicos, jurídicos ou financeiros.",
    ],
    faq: [
      { q: "Qual é a diferença para um chatbot de menu?", a: "O chatbot de menu segue opções fixas. O agente entende texto livre, consulta seus documentos e usa ferramentas, dentro das regras que você define." },
      { q: "Posso testar antes?", a: "Sim. Você pode conversar agora com a Verônica, no chat desta página. Ela é um agente da própria plataforma." },
      byok,
    ],
  },
  {
    slug: "qualificacao-de-leads",
    menuLabel: "Qualificação de leads",
    title: "Qualificação de leads com IA no WhatsApp | Verônica IA",
    description:
      "Agente de IA que conversa com o lead, descobre o que ele precisa, registra no CRM e avisa a hora de o vendedor entrar.",
    h1: "Qualificação de leads com IA no WhatsApp",
    intro:
      "O agente faz a primeira conversa, coleta as informações que o seu vendedor precisa e organiza tudo no funil. Sua equipe foca em quem está pronto para comprar.",
    problems: [
      "O lead esfria antes do primeiro contato.",
      "O vendedor liga sem saber o que a pessoa quer.",
      "Ninguém lembra de retomar quem parou de responder.",
    ],
    steps: [
      { title: "O lead chega", text: "Pelo WhatsApp, pelo chat do site, por uma planilha ou por campanha." },
      { title: "O agente pergunta", text: "Você define as perguntas e o que torna um lead qualificado." },
      { title: "O funil é atualizado", text: "O lead fica no CRM da plataforma e pode ser acompanhado no ClickUp." },
      { title: "A conversa é retomada", text: "Você configura se e quando o agente volta a falar com quem parou de responder." },
    ],
    limits: [
      "Campanhas devem ir só para quem pode recebê-las, e o pedido para sair precisa ser respeitado.",
      "A qualidade da qualificação depende das perguntas que você define.",
      "O fechamento continua com o seu vendedor.",
    ],
    faq: [
      { q: "Funciona com a minha lista de contatos?", a: "Sim, por planilha. Use contatos que autorizaram receber mensagens da sua empresa." },
      { q: "Preciso ter ClickUp?", a: "Não. Os leads ficam no CRM da plataforma, e o ClickUp é opcional." },
      byok,
    ],
  },
];

export const solutionPath = (slug: string) => `/solucoes/${slug}/`;
