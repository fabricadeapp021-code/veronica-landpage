"use client";

import { FormEvent, useEffect, useRef } from "react";
import { Loader2, Send } from "lucide-react";
import MarkdownRenderer from "./MarkdownRenderer";
import { useVeronicaChat } from "@/contexts/veronica-chat-context";

const quickPrompts = [
  "Como funciona a Verônica IA?",
  "Quero uma demo",
  "Integra com WhatsApp e CRM?",
];

export default function VeronicaChat() {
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
    <div className="relative w-full max-w-[380px] lg:max-w-[420px]">
      <div className="overflow-hidden rounded-xl border border-line bg-white shadow-lg">
        <div className="flex items-center justify-between bg-ink px-4 py-3">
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
        </div>

        <div
          ref={messagesContainerRef}
          className="h-[340px] space-y-3 overflow-y-auto bg-paper px-3 py-4"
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

        <div className="border-t border-line bg-white p-3">
          <div className="mb-3 flex flex-wrap gap-2">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => void sendMessage(prompt)}
                disabled={isSending}
                className="rounded-full border border-line px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-brand-600 hover:text-brand-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {prompt}
              </button>
            ))}
          </div>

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
    </div>
  );
}
