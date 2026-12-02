import type { Metadata } from "next";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Showcase from "@/components/Showcase";
import WhatsAppConnect from "@/components/WhatsAppConnect";
import Faq from "@/components/Faq";
import AITeam from "@/components/AITeam";
import Connectors from "@/components/Connectors";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import VeronicaChatBubble from "@/components/VeronicaChatBubble";
import { SITE_NAME, SITE_URL, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Agente de IA para WhatsApp da sua empresa | Verônica IA",
  description:
    "Funcionário de IA que atende no WhatsApp pela API oficial, consulta seus sistemas e chama sua equipe quando precisa. Para imobiliárias e outros negócios.",
  path: "/",
  image: "/og/home.png",
});

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  email: "suporte@veronica-ai.com.br",
};

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      <Header />
      <Hero />
      <Showcase />
      <WhatsAppConnect />
      <AITeam />
      <Connectors />
      <Testimonials />
      <Pricing />
      <Faq />
      <CTA />
      <Footer />
      <VeronicaChatBubble />
    </main>
  );
}
