import Image from "next/image";
import OpenChatButton from "./OpenChatButton";

export default function Hero() {
  return (
    <section className="bg-paper pt-16">
      <div className="wrap grid items-center gap-12 py-14 lg:grid-cols-[1.25fr_1fr] lg:py-20">
        <div className="space-y-7">
          <h1 className="text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Um funcionário de IA que atende no WhatsApp da sua empresa
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-ink-soft">
            Ele conversa com o cliente, consulta seus sistemas, registra o que foi combinado e chama
            uma pessoa da equipe quando o assunto pede.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <OpenChatButton>Conversar com a Verônica</OpenChatButton>
            <a href="#exemplo" className="btn-line">Ver um atendimento</a>
          </div>
        </div>
        <figure className="mx-auto w-full max-w-md pb-6">
          <div className="relative">
            <Image src="/agents/ranny.jpg" alt="Retrato de Ranny, agente de IA" width={720} height={720} priority className="aspect-square w-full rounded-xl object-cover" />
            <p className="absolute -bottom-6 left-5 right-5 rounded-lg rounded-tl-none bg-wa-bubble px-4 py-3 shadow-md sm:-left-6 sm:right-16">
              Oi! Sou a Ranny, agente de IA. Que tipo de imóvel você procura?
            </p>
          </div>
        </figure>
      </div>
    </section>
  );
}
