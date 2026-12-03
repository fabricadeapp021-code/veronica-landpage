import HeroDemo from "./HeroDemo";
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

        <HeroDemo />
      </div>
    </section>
  );
}
