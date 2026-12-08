const testimonials = [
  {
    name: "Rodrigo Mendes",
    role: "CEO, AutoMax Concessionária",
    text: "A Sofia, nossa agente de vendas, qualificou 340 leads em um mês e marcou 80 test-drives sem nenhuma intervenção humana. Nosso time de vendas agora foca só no fechamento.",
    metric: "340 leads qualificados/mês",
  },
  {
    name: "Dra. Camila Porto",
    role: "Diretora, Clínica BemViver",
    text: "Nossa recepcionista virtual agenda 95% das consultas sozinha, manda lembretes, confirma presença e ainda triagem os casos urgentes. Reduziu nosso no-show em 60%.",
    metric: "60% menos no-show",
  },
  {
    name: "Marcus Alves",
    role: "Head de Cobrança, FinanCell",
    text: "O Lucas, agente de cobrança, negocia dentro das faixas que definimos, emite acordo na hora e gera comprovante. Recuperamos R$ 800 mil em débitos no primeiro trimestre.",
    metric: "R$ 800k recuperados no Q1",
  },
  {
    name: "Juliana Costa",
    role: "Diretora de Operações, EduCorp",
    text: "Implementamos o Pedro para matrícula e a conversão de leads em alunos matriculados passou de 22% para 67%. O agente segue o processo à risca e nunca esquece de um follow-up.",
    metric: "3x aumento na conversão",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-paper py-16 lg:py-24">
      <div className="wrap">
        <h2 className="h2">O que dizem os clientes</h2>
        <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={t.name} className="border-t-2 border-ink pt-5">
              <p className="text-xl font-bold">{t.metric}</p>
              <blockquote className="mt-3 leading-relaxed text-ink-soft">“{t.text}”</blockquote>
              <figcaption className="mt-4 text-sm"><strong>{t.name}</strong>, {t.role}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
