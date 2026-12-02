import type { Metadata } from "next";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { VeronicaChatProvider } from "@/contexts/veronica-chat-context";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="dark">
      <body className="bg-[#08080f] text-white antialiased">
        <VeronicaChatProvider>{children}</VeronicaChatProvider>
      </body>
    </html>
  );
}
