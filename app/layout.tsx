import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { VeronicaChatProvider } from "@/contexts/veronica-chat-context";

// next/font hospeda a fonte no próprio site: nenhuma requisição ao Google na visita.
const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={sans.variable}>
      <body className="bg-white font-sans text-ink antialiased">
        <VeronicaChatProvider>{children}</VeronicaChatProvider>
      </body>
    </html>
  );
}
