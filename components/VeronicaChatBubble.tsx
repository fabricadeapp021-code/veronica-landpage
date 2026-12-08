"use client";

import { useEffect } from "react";
import { MessageCircle, X } from "lucide-react";
import VeronicaChat from "./VeronicaChat";
import { useVeronicaChat } from "@/contexts/veronica-chat-context";

export default function VeronicaChatBubble() {
  const { isOpen, setIsOpen } = useVeronicaChat();

  // No celular o chat ocupa a tela inteira: trava a rolagem da página atrás
  // dele, senão o dedo rola o site em vez das mensagens.
  useEffect(() => {
    if (!isOpen || !window.matchMedia("(max-width: 639px)").matches) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  return (
    <>
      {isOpen && (
        // Celular: tela cheia (100dvh acompanha a barra do navegador e o teclado).
        // Desktop: painel alto ao lado da bolha, até 720px ou a altura da tela.
        <div
          role="dialog"
          aria-label="Chat com a Verônica"
          className="fixed inset-0 z-50 h-[100dvh] sm:inset-auto sm:bottom-24 sm:right-5 sm:h-[min(720px,calc(100dvh-8rem))] sm:w-[440px]"
        >
          <VeronicaChat onClose={() => setIsOpen(false)} />
        </div>
      )}
      <button
        onClick={() => setIsOpen((current) => !current)}
        className={`fixed bottom-5 right-5 z-50 h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-brand-600 text-white shadow-lg transition-colors hover:bg-brand-700 ${
          isOpen ? "hidden sm:flex" : "flex"
        }`}
        aria-label={isOpen ? "Fechar chat da Verônica" : "Conversar com a Verônica"}
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </>
  );
}
