/**
 * Produtos (/produtos/<slug>/) e domínios da Verônica IA (/dominios/<slug>/).
 * Mesma regra das soluções: só descrever o que existe no código hoje.
 */
export interface InfoPage {
  slug: string;
  kind: "produto" | "dominio";
  menuLabel: string;
  /** Uma linha no menu. */
  tagline: string;
  icon: "agent" | "send" | "search" | "home" | "image" | "school";
  badge?: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  forWho: string[];
  steps: { title: string; text: string }[];
  access?: { title: string; text: string }[];
  limits: string[];
  faq: { q: string; a: string }[];
}

const byok = {
  q: "Preciso pagar a IA à parte?",
  a: "Sim. Você usa a chave do seu provedor de IA, como a OpenAI, e paga o consumo direto a ele. A plataforma não vende créditos de IA.",
};

export const PRODUCTS: InfoPage[] = [
  {
    slug: "agentes-de-ia",
    kind: "produto",
    menuLabel: "Verônica IA",
    tagline: "Funcionários de IA que atendem no WhatsApp",
    icon: "agent",
    title: "Agentes de IA para WhatsApp e site | Verônica IA",
    description:
      "Crie funcionários de IA que atendem no WhatsApp e no site, consultam seus documentos, usam suas ferramentas e chamam sua equipe.",
    h1: "Funcionários de IA para a sua empresa",
    intro:
      "Cada agente tem um nome, uma função e as ferramentas certas para o trabalho. Ele conversa com seus clientes no WhatsApp ou no site e faz a parte repetitiva, enquanto a sua equipe cuida do que precisa de gente.",
    forWho: [
      "Empresas que recebem muitas mensagens e demoram para responder.",
      "Equipes de vendas que perdem leads antes do primeiro contato.",
      "Quem quer IA trabalhando nos sistemas que já usa, não um chatbot de menu.",
    ],
    steps: [
      { title: "Escolha a função", text: "Atendimento, vendas, suporte, agendamento ou cobrança. Ou comece por um domínio pronto, como Imobiliária." },
      { title: "Ensine com os seus documentos", text: "Envie manuais, tabelas e perguntas frequentes. O agente consulta esse material antes de responder." },
      { title: "Ligue as ferramentas", text: "WhatsApp oficial, Google Agenda, Gmail, ClickUp, HubSpot, Slack e outras conexões." },
      { title: "Acompanhe e ajuste", text: "Veja as conversas no painel e corrija as instruções com casos reais." },
    ],
    access: [
      { title: "Agentes que trabalham juntos", text: "Um agente pode pedir ajuda a outro, dentro dos vínculos que você define." },
      { title: "Sua chave de IA", text: "O consumo de IA é pago direto ao seu provedor, sem crédito intermediário." },
    ],
    limits: [
      "Como toda IA, pode errar: comece com assuntos simples e revise as conversas.",
      "Não deve decidir sozinho sobre temas médicos, jurídicos ou financeiros.",
      "Na API oficial do WhatsApp, iniciar conversa exige modelo de mensagem aprovado pela Meta.",
    ],
    faq: [
      { q: "Qual é a diferença para um chatbot de menu?", a: "O chatbot de menu segue opções fixas. O agente entende texto livre, consulta seus documentos e usa ferramentas, dentro das regras que você define." },
      { q: "Posso testar antes?", a: "Sim. Converse agora com a Verônica, no chat desta página. Ela é um agente da própria plataforma." },
      byok,
    ],
  },
  {
    slug: "sender",
    kind: "produto",
    menuLabel: "Verônica Sender",
    tagline: "Campanhas de WhatsApp para a sua lista",
    icon: "send",
    title: "Disparo de campanhas no WhatsApp | Verônica Sender",
    description:
      "Envie campanhas de WhatsApp para a sua lista de contatos, com modelos aprovados, envio agendado e relatório de entrega e leitura.",
    h1: "Campanhas de WhatsApp para a sua lista",
    intro:
      "O Verônica Sender envia mensagens para a sua lista de contatos em lotes e mostra, contato por contato, quem recebeu, quem leu e onde deu falha.",
    forWho: [
      "Empresas e instituições que avisam muitas pessoas de uma vez.",
      "Quem já tem a lista e precisa de um painel simples para enviar e medir.",
      "Instituições que precisam prestar contas do que foi enviado.",
    ],
    steps: [
      { title: "Suba a lista", text: "Importe os contatos por planilha. Telefones repetidos viram um contato só." },
      { title: "Escolha a mensagem", text: "Use um modelo aprovado pela Meta, com variáveis como o nome do contato." },
      { title: "Agende o envio", text: "Dispare agora ou marque o horário. O envio sai em lotes." },
      { title: "Acompanhe o resultado", text: "Veja enviadas, entregues, lidas e falhas, e baixe o relatório em PDF." },
    ],
    access: [
      { title: "WhatsApp oficial", text: "Pela API oficial da Meta, com a conta em nome da sua empresa." },
      { title: "Relatório para prestar contas", text: "O resultado de cada campanha sai em PDF, com o status de cada contato." },
    ],
    limits: [
      "Envie só para quem autorizou receber mensagens da sua empresa.",
      "Disparos grandes para números frios podem levar a Meta a bloquear o número.",
      "Na API oficial, a primeira mensagem precisa de um modelo aprovado.",
      "O Sender envia campanhas. Responder às pessoas fica com a sua equipe ou com a Verônica IA, contratada à parte.",
    ],
    faq: [
      { q: "Preciso ter a Verônica IA para usar o Sender?", a: "Não. O Sender é um produto separado, com painel próprio." },
      { q: "Posso agendar a campanha?", a: "Sim. Você escolhe o dia e o horário, e o envio começa sozinho." },
    ],
  },
  {
    slug: "leads",
    kind: "produto",
    menuLabel: "Verônica Leads",
    tagline: "Encontra empresas para você prospectar",
    icon: "search",
    title: "Máquina de leads B2B com IA | Verônica Leads",
    description:
      "Encontra empresas e profissionais com sinal de interesse em dados públicos, classifica com IA e entrega a lista pronta. Pelo painel ou pela API.",
    h1: "Encontre as empresas certas para prospectar",
    intro:
      "Você diz quem quer encontrar e onde. A Verônica Leads procura em fontes públicas, entende quem tem perfil para o seu produto, dá uma nota para cada lead e entrega a lista pronta para a sua equipe ou para um agente de IA.",
    forWho: [
      "Times de vendas B2B que passam horas montando lista no Google.",
      "Empresas que vendem para um nicho, como imobiliárias, clínicas ou lojas.",
      "Equipes técnicas que querem leads entrando direto no próprio sistema.",
    ],
    steps: [
      { title: "Defina a busca", text: "Tipo de empresa, cidade, bairros e quantidade. Dá para pedir só quem tem telefone." },
      { title: "A máquina procura", text: "Em fontes públicas, como buscas do Google, Google Maps e dados abertos de CNPJ." },
      { title: "A IA classifica", text: "Cada lead recebe uma nota de 0 a 100, com o motivo da nota. Repetidos viram um só." },
      { title: "Você recebe a lista", text: "Em planilha, no painel da Verônica IA ou pela API, pronta para a campanha." },
    ],
    access: [
      { title: "No painel", text: "Instalada na sua conta da Verônica IA: busque, veja e importe os leads." },
      { title: "Pela API", text: "Sua equipe técnica usa uma chave própria e recebe os leads no sistema da empresa." },
      { title: "Sozinha ou junto", text: "Contrate só a máquina de leads, ou junto com os agentes e o Sender." },
    ],
    limits: [
      "Usa só dados comerciais públicos de empresas e profissionais.",
      "Não acessa Instagram, Facebook ou LinkedIn diretamente.",
      "Quem pediu para não ser contatado fica fora das próximas listas.",
    ],
    faq: [
      { q: "De onde vêm os leads?", a: "De fontes públicas na internet, como resultados do Google, Google Maps e a base aberta de CNPJ. Nada de dado pessoal comprado." },
      { q: "Posso integrar com o meu CRM?", a: "Sim, pela API. Sua equipe técnica consulta as buscas e baixa os leads com uma chave de acesso própria." },
      { q: "Preciso usar a Verônica IA junto?", a: "Não. Ela pode ser contratada sozinha. Junto com a Verônica IA, os leads entram direto no seu funil." },
    ],
  },
];

export const DOMAINS: InfoPage[] = [
  {
    slug: "imobiliaria",
    kind: "dominio",
    menuLabel: "Imobiliária",
    tagline: "Corretora de IA, catálogo e simulação",
    icon: "home",
    title: "Domínio Imobiliária: equipe de IA para imobiliárias | Verônica IA",
    description:
      "Instale uma equipe de IA pronta para imobiliárias: corretora que atende clientes, assistente da equipe, catálogo de imóveis e simulação de financiamento.",
    h1: "Uma imobiliária de IA pronta para instalar",
    intro:
      "Em vez de montar agente por agente, você instala o domínio Imobiliária. Ele já vem com a equipe, as ferramentas e as telas que uma imobiliária usa, e um passo a passo para configurar.",
    forWho: [
      "Imobiliárias e corretores que atendem pelo WhatsApp.",
      "Equipes que querem o lead registrado no funil, com o histórico da conversa.",
    ],
    steps: [
      { title: "Conte sobre a imobiliária", text: "Nome, regiões e tipos de imóvel. O passo a passo usa isso para preparar a equipe." },
      { title: "Receba a equipe", text: "Uma corretora de IA que atende clientes e uma assistente que atende a sua equipe." },
      { title: "Ligue o catálogo e os bancos", text: "Planilha ou WordPress para os imóveis, e as taxas dos bancos para simular o financiamento." },
      { title: "Organize o funil", text: "Leads e campanhas filtrados para a imobiliária, com o ClickUp opcional." },
    ],
    limits: [
      "Não aprova crédito nem substitui a análise do banco.",
      "Não fecha contrato nem substitui o corretor.",
      "A resposta depende de um catálogo atualizado.",
    ],
    faq: [
      { q: "Posso usar os meus agentes atuais?", a: "Sim. O domínio não muda os agentes que você já tem. Ele cria a equipe nova pelo passo a passo." },
      { q: "Onde vejo como a corretora atende?", a: "Na página de solução para imobiliárias, com o passo a passo do atendimento." },
      byok,
    ],
  },
  {
    slug: "estudio",
    kind: "dominio",
    menuLabel: "Estúdio",
    tagline: "Posts, carrosséis e vídeos curtos",
    icon: "image",
    title: "Domínio Estúdio: posts e vídeos com IA | Verônica IA",
    description:
      "Diretora criativa de IA que cria posts, carrosséis e vídeos curtos com a sua marca, no formato de cada rede, prontos para postar.",
    h1: "Um estúdio de conteúdo com IA",
    intro:
      "Peça um post, um carrossel ou um vídeo curto. A diretora criativa de IA cria a peça com a sua marca e entrega as versões no formato de cada rede, com as legendas.",
    forWho: [
      "Empresas que precisam postar com frequência e não têm designer fixo.",
      "Agências que adaptam a mesma peça para várias redes.",
    ],
    steps: [
      { title: "Cadastre a sua marca", text: "Logo, cores e fontes. As peças saem com a cara da sua empresa." },
      { title: "Peça a peça", text: "Converse com a diretora criativa ou monte pela tela." },
      { title: "Receba as versões", text: "Cada rede no seu formato: feed, stories, Reels e Shorts." },
      { title: "Baixe e publique", text: "Um arquivo com as artes e as legendas de cada rede. A publicação passa pela sua aprovação." },
    ],
    limits: [
      "Imagem, vídeo e narração usam as chaves de IA da sua empresa.",
      "Nada é publicado sem a sua aprovação.",
      "Vídeos longos e videoclipes ainda não fazem parte do domínio.",
    ],
    faq: [byok],
  },
  {
    slug: "escola-virtual",
    kind: "dominio",
    menuLabel: "Escola Virtual",
    tagline: "Cursos com professor e corretor de IA",
    icon: "school",
    badge: "Em breve",
    title: "Domínio Escola Virtual: cursos com IA | Verônica IA",
    description:
      "Venda cursos com professor, corretor e analista de IA: o aluno tira dúvidas, recebe correção e acompanha o progresso.",
    h1: "Uma escola com professores de IA",
    intro:
      "O domínio Escola Virtual monta a estrutura de uma escola online: cursos com módulos e aulas, e uma equipe de IA que ensina, corrige e acompanha cada aluno.",
    forWho: [
      "Quem quer vender cursos sem montar uma plataforma do zero.",
      "Escolas que querem dar atenção individual a muitos alunos.",
    ],
    steps: [
      { title: "Crie a escola", text: "Nome e endereço da escola. O passo a passo prepara a equipe." },
      { title: "Monte o curso", text: "Módulos e aulas, ou complete o rascunho que a IA sugere." },
      { title: "A equipe de IA trabalha", text: "Professor tira dúvidas, corretor avalia as atividades e o analista acompanha a turma." },
      { title: "Publique", text: "O curso publicado aparece na vitrine para os alunos." },
    ],
    limits: [
      "Domínio em fase final de testes. Fale com a gente para participar.",
      "A correção da IA deve ser revisada em avaliações que valem nota.",
    ],
    faq: [byok],
  },
];

export const productPath = (p: InfoPage) => `/${p.kind === "produto" ? "produtos" : "dominios"}/${p.slug}/`;
