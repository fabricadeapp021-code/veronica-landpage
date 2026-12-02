import VeronicaChat from "./VeronicaChat";

export default function Hero() {
  return (
    <section className="bg-paper pt-16">
      <div className="wrap grid items-center gap-12 py-14 lg:grid-cols-[1.15fr_1fr] lg:py-20">
        <div className="space-y-7">
          <h1 className="text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Um funcionário de IA que atende no WhatsApp da sua empresa
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-ink-soft">
            Ele conversa com o cliente, consulta seus sistemas, registra o que foi combinado e chama
            uma pessoa da equipe quando o assunto pede.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="btn">Pedir demonstração</a>
            <a href="#exemplo" className="btn-line">Ver um atendimento</a>
          </div>
        </div>
        <div className="space-y-3 lg:justify-self-end">
          <p className="text-sm font-semibold">Teste agora: a Verônica é um agente da própria plataforma.</p>
          <VeronicaChat />
        </div>
      </div>
    </section>
  );
}
