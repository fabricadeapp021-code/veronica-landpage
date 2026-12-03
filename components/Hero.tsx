import Image from "next/image";
import OpenChatButton from "./OpenChatButton";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-paper pt-16">
      <div className="wrap grid items-center gap-14 py-16 lg:min-h-[640px] lg:grid-cols-[1.1fr_1fr] lg:py-20">
        <div>
          <h1 className="text-[clamp(1.8rem,9.2vw,3.4rem)] font-semibold leading-[1.15] tracking-tight lg:text-5xl xl:text-[3.4rem]">
            Seu cliente chamou.{" "}
            <span className="block w-fit box-decoration-clone bg-[linear-gradient(#ffd54a,#ffd54a)] bg-[length:100%_42%] bg-[position:0_88%] bg-no-repeat px-1 -mx-1">
              A IA já respondeu.
            </span>
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-ink-soft">
            A Verônica IA coloca um funcionário de IA no WhatsApp da sua empresa. Ele atende, consulta
            seus sistemas e chama sua equipe quando precisa.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <OpenChatButton>Conversar com a Verônica</OpenChatButton>
            <a href="#contact" className="btn-line">Pedir demonstração</a>
          </div>
          <p className="mt-6 text-sm text-ink-soft">API oficial do WhatsApp. Conta em nome da sua empresa.</p>
        </div>

        <div className="relative mx-auto w-full max-w-md py-10">
          <div aria-hidden className="absolute left-1/2 top-1/2 aspect-square w-[105%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#dde8fb]" />
          <div className="relative space-y-4">
            <p className="mx-auto w-fit rounded-full bg-white px-4 py-1.5 text-sm font-medium shadow-sm">Nova mensagem no WhatsApp, 22h14</p>
            <div className="mr-8">
              <p className="rounded-2xl rounded-bl-sm bg-white px-5 py-4 shadow-md">Oi! Vocês têm apartamento de 2 quartos na Barra?</p>
              <p className="mt-1.5 pl-1 text-sm text-ink-soft">Cliente</p>
            </div>
            <div className="ml-8">
              <p className="rounded-2xl rounded-br-sm bg-wa-bubble px-5 py-4 shadow-md">Temos sim! É para morar ou investir? Já separo as opções do catálogo.</p>
              <p className="mt-1.5 flex items-center justify-end gap-2 text-sm text-ink-soft">
                Ranny, agente de IA
                <Image src="/agents/ranny.jpg" alt="" width={28} height={28} className="h-7 w-7 rounded-full object-cover" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
