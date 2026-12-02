const plans = [
  {
    name: "Starter",
    price: "R$ 699",
    period: "/mês",
    description: "Para empresas que querem começar com 1 agente focado.",
    highlight: false,
    features: [
      "1 agente de IA ativo",
      "1 número de WhatsApp dedicado",
      "Até 2.000 conversas/mês",
      "3 workflows configuráveis",
      "Memória de clientes (90 dias)",
      "2 integrações via API",
      "Painel de monitoramento",
      "Suporte por e-mail",
    ],
    cta: "Começar agora",
  },
  {
    name: "Growth",
    price: "R$ 2.497",
    period: "/mês",
    description: "Para empresas crescendo com equipes de IA multifuncionais.",
    highlight: true,
    badge: "Mais popular",
    features: [
      "Até 5 agentes de IA ativos",
      "5 números de WhatsApp dedicados",
      "Até 15.000 conversas/mês",
      "Workflows ilimitados",
      "Memória persistente (365 dias)",
      "Integrações ilimitadas",
      "Voz e áudio no WhatsApp",
      "Escalada inteligente para humanos",
      "Dashboard de analytics avançado",
      "Suporte prioritário (chat + vídeo)",
    ],
    cta: "Começar agora",
  },
  {
    name: "Enterprise",
    price: "Sob consulta",
    period: "",
    description: "Para operações que exigem escala, conformidade e controle total.",
    highlight: false,
    features: [
      "Agentes ilimitados",
      "Infraestrutura dedicada",
      "Conversas ilimitadas",
      "SLA de uptime 99.9%",
      "Isolamento total de tenant",
      "Auditoria e logs exportáveis",
      "Integração com SSO e RBAC",
      "Treinamento personalizado",
      "Gerente de conta dedicado",
      "Suporte 24/7",
    ],
    cta: "Falar com especialista",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 lg:py-24">
      <div className="wrap">
        <h2 className="h2">Preços</h2>
        <p className="mt-4 max-w-2xl text-lg text-ink-soft">
          O plano cobre a plataforma. O consumo de IA é pago direto ao seu provedor, com a sua chave.
        </p>
        <div className="mt-10 grid border border-line lg:grid-cols-3">
          {plans.map((plan) => (
            <div key={plan.name} className={`flex flex-col border-line p-7 max-lg:border-b max-lg:last:border-b-0 lg:border-r lg:last:border-r-0 ${plan.highlight ? "bg-brand-50" : ""}`}>
              <h3 className="text-lg font-bold">
                {plan.name}
                {plan.badge && <span className="ml-3 bg-sun px-2 py-0.5 text-sm">{plan.badge}</span>}
              </h3>
              <p className="mt-3 text-3xl font-extrabold">
                {plan.price}<span className="text-base font-normal text-ink-soft">{plan.period}</span>
              </p>
              <p className="mt-2 text-ink-soft">{plan.description}</p>
              <ul className="my-6 flex-1 list-disc space-y-2 pl-5">
                {plan.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <a href="#contact" className={plan.highlight ? "btn" : "btn-line"}>{plan.cta}</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
