import Image from "next/image";

const agents = [
  { name: "Ranny", photo: "/agents/ranny.jpg", role: "Consultora de imóveis", skills: ["Entende objetivo, região e orçamento", "Consulta o catálogo antes de sugerir", "Percebe a hora de propor a visita"] },
  { name: "Helena", photo: "/agents/helena.jpg", role: "Parcerias B2B", skills: ["Cadastra parceiros", "Entrega link rastreável por indicação", "Retoma quem parou de responder"] },
  { name: "Sara", photo: "/agents/sara.jpg", role: "Especialista em crédito", skills: ["Simula financiamento imobiliário", "Checa a elegibilidade básica", "Prepara o caso para o especialista"] },
];

export default function AITeam() {
  return (
    <section id="agentes" className="bg-paper py-16 lg:py-24">
      <div className="wrap">
        <h2 className="h2">Contrate por função</h2>
        <p className="mt-4 max-w-2xl text-lg text-ink-soft">
          Cada agente tem nome, cargo e limites, como alguém da equipe. Estas três trabalham no mercado
          imobiliário. Você também pode criar um para o seu negócio.
        </p>
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {agents.map((a) => (
            // Cartão em forma de crachá
            <li key={a.name} className="overflow-hidden rounded-xl border border-line bg-white">
              <div className="flex h-10 items-center justify-center bg-brand-600">
                <span aria-hidden className="h-2.5 w-14 rounded-full bg-paper" />
              </div>
              <div className="relative aspect-square md:aspect-[4/3]">
                <Image src={a.photo} alt={`Retrato de ${a.name}, agente de IA`} fill className="object-cover object-top" sizes="(min-width: 768px) 33vw, 100vw" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-extrabold">{a.name}</h3>
                <p className="font-semibold text-brand-600">{a.role} · Agente de IA</p>
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-ink-soft">
                  {a.skills.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
