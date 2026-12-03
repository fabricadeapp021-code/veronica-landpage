import Image from "next/image";
import { Bell, Check, Mic, Play } from "lucide-react";

// Cada passo precisa existir no produto: áudio transcrito, catálogo, card no ClickUp e aviso por e-mail.
const bars = [3, 6, 9, 5, 11, 7, 4, 10, 6, 8, 12, 5, 9, 4, 7, 10, 6, 3];

function Step({ i, children, className = "" }: { i: number; children: React.ReactNode; className?: string }) {
  return (
    <div className={`demo-step ${className}`} style={{ animationDelay: `${0.4 + i * 0.9}s` }}>
      {children}
    </div>
  );
}

export default function HeroDemo() {
  return (
    <div className="relative mx-auto w-full max-w-md py-6" aria-label="Exemplo de atendimento da Ranny, corretora de IA" role="img">
      <div aria-hidden className="absolute left-1/2 top-1/2 aspect-square w-[110%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#dde8fb]" />
      <div aria-hidden className="relative space-y-3">
        <Step i={0}>
          <p className="mx-auto w-fit rounded-full bg-white px-4 py-1.5 text-sm font-medium shadow-sm">Nova mensagem no WhatsApp, 22h14</p>
        </Step>

        <Step i={1} className="mr-14">
          <div className="flex items-center gap-3 rounded-2xl rounded-bl-sm bg-white px-4 py-3 shadow-md">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-white"><Play className="h-4 w-4 fill-current" /></span>
            <span className="flex h-6 flex-1 items-center gap-[3px]">
              {bars.map((h, k) => <span key={k} className="w-[3px] rounded-full bg-ink/40" style={{ height: `${h * 2}px` }} />)}
            </span>
            <span className="font-mono text-sm text-ink-soft">0:12</span>
          </div>
          <p className="mt-1 pl-1 text-xs text-ink-soft">Cliente · áudio no WhatsApp</p>
        </Step>

        <Step i={2}>
          <p className="mx-auto flex w-fit items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium shadow-sm">
            <Mic className="h-3.5 w-3.5 text-brand-600" />
            Áudio transcrito: 2 quartos na Barra, até R$ 500 mil
          </p>
        </Step>

        <Step i={3} className="ml-10">
          <p className="rounded-2xl rounded-br-sm bg-wa-bubble px-4 py-3 shadow-md">
            Separei 3 opções do catálogo com 2 quartos na Barra. É para morar ou investir?
          </p>
          <p className="mt-1 flex items-center justify-end gap-2 text-xs text-ink-soft">
            Ranny, corretora de IA
            <Image src="/agents/ranny.jpg" alt="" width={22} height={22} className="h-[22px] w-[22px] rounded-full object-cover" />
          </p>
        </Step>

        <Step i={4}>
          <p className="ml-auto flex w-fit items-center gap-2 rounded-full bg-ink px-3 py-1.5 text-xs font-medium text-white shadow-sm">
            <Check className="h-3.5 w-3.5" />
            Card criado no ClickUp · lead qualificado
          </p>
        </Step>

        <Step i={5}>
          <div className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-md">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-600 text-white"><Bell className="h-4 w-4" /></span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold">Equipe avisada por e-mail</span>
              <span className="text-xs text-ink-soft">O corretor continua a conversa com o histórico</span>
            </span>
          </div>
        </Step>
      </div>
    </div>
  );
}
