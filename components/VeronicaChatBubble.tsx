"use client";

import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import VeronicaChat from "./VeronicaChat";

export default function VeronicaChatBubble() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {isOpen && (
        <div className="max-h-[85vh] overflow-y-auto">
          <VeronicaChat />
        </div>
      )}
      <button
        onClick={() => setIsOpen((current) => !current)}
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-white bg-brand-600 text-white shadow-lg transition-colors hover:bg-brand-700"
        aria-label={isOpen ? "Fechar chat da Verônica" : "Conversar com a Verônica"}
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
