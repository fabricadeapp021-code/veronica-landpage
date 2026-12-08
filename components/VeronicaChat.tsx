"use client";

import { FormEvent, useEffect, useRef } from "react";
import { Loader2, Send, X } from "lucide-react";
import MarkdownRenderer from "./MarkdownRenderer";
import { useVeronicaChat } from "@/contexts/veronica-chat-context";

const quickPrompts = [
  "Como funciona a Verônica IA?",
  "Quero uma demo",
  "Integra com WhatsApp e CRM?",
];

export default function VeronicaChat({ onClose }: { onClose?: () => void }) {
  const { messages, input, setInput, isSending, error, sendMessage } = useVeronicaChat();
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const container = messagesContainerRef.current;
    if (!container) return;
    container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
  }, [messages, isSending]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(input);
  }

  return (
    // Ocupa a altura que o pai der (h-full): no celular a tela inteira, no
    // desktop um painel alto. Só a lista de mensagens rola.
    <div className="flex h-full w-full flex-col overflow-hidden bg-white sm:rounded-xl sm:border sm:border-line sm:shadow-2xl">
      <div className="flex shrink-0 items-center justify-between bg-ink px-4 py-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:pt-3">
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
            V
            <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-ink bg-green-400" />
          </div>
          <div>
            <p className="text-sm font-bold text-white">Verônica</p>
            <p className="text-xs text-white/80">Atendente de IA</p>
          </div>
        </div>
        {/* No desktop a própria bolha fecha; no celular ela some e o X fica aqui. */}
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white sm:hidden"
            aria-label="Fechar chat da Verônica"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <div
        ref={messagesContainerRef}
        className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain bg-paper px-4 py-4"
      >
        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[86%] whitespace-pre-line rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                message.role === "user"
                  ? "rounded-tr-sm bg-brand-600 text-white"
                  : "rounded-tl-sm border border-line bg-white text-ink"
              }`}
            >
              {message.role === "assistant" ? (
                <MarkdownRenderer content={message.content} />
              ) : (
                <span className="whitespace-pre-line">{message.content}</span>
              )}
            </div>
          </div>
        ))}

        {messages.length === 1 && (
          <div className="space-y-2 pt-2">
            <p className="text-sm text-ink-soft">Comece por uma pergunta:</p>
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => void sendMessage(prompt)}
                disabled={isSending}
                className="block w-full rounded-md border border-brand-600 bg-white px-4 py-2.5 text-left text-sm font-semibold text-brand-600 transition-colors hover:bg-brand-600 hover:text-white disabled:opacity-60"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        {/* Some assim que o primeiro pedaço de texto chega (streaming real) — a
            última mensagem já vira a resposta da Veronica sendo escrita ao vivo,
            em vez de continuar mostrando "digitando" por cima dela. */}
        {isSending && messages[messages.length - 1]?.role !== "assistant" && (
          <div className="flex justify-start">
            <div className="flex items-center gap-2 rounded-2xl rounded-tl-sm border border-line bg-white px-3 py-2 text-sm text-ink-soft">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-brand-600" />
              digitando
            </div>
          </div>
        )}
      </div>

      <div className="shrink-0 border-t border-line bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:pb-3">
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Pergunte para a Verônica"
            aria-label="Mensagem para a Verônica"
            className="min-w-0 flex-1 rounded-md border border-line bg-white px-3 py-2.5 text-base text-ink placeholder:text-ink-soft"
          />
          <button
            type="submit"
            disabled={isSending || !input.trim()}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-brand-600 text-white transition-colors hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Enviar mensagem"
          >
            {isSending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </button>
        </form>
        {error && <p className="mt-2 text-xs text-red-700">{error}</p>}
      </div>
    </div>
  );
}
