import OpenChatButton from "./OpenChatButton";

export default function Hero() {
  return (
    <section className="bg-paper pt-16">
      <div className="wrap pb-10 pt-12 lg:pb-12 lg:pt-16">
        <h1 className="max-w-4xl text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
          Um funcionário de IA que atende no WhatsApp da sua empresa
        </h1>
        <div className="mt-6 grid items-end gap-7 lg:grid-cols-[1fr_auto]">
          <p className="max-w-xl text-lg leading-relaxed text-ink-soft">
            Ele conversa com o cliente, consulta seus sistemas, registra o que foi combinado e chama
            uma pessoa da equipe quando o assunto pede.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <OpenChatButton>Conversar com a Verônica</OpenChatButton>
            <a href="#contact" className="btn-line">Pedir demonstração</a>
          </div>
        </div>
      </div>
    </section>
  );
}
