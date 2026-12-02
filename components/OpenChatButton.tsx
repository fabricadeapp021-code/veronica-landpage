"use client";

import { useVeronicaChat } from "@/contexts/veronica-chat-context";

export default function OpenChatButton({ children }: { children: React.ReactNode }) {
  const { setIsOpen } = useVeronicaChat();
  return <button type="button" onClick={() => setIsOpen(true)} className="btn">{children}</button>;
}
