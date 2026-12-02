import type { Metadata } from "next";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AITeam from "@/components/AITeam";
import Features from "@/components/Features";
import Connectors from "@/components/Connectors";
import HowItWorks from "@/components/HowItWorks";
import UseCases from "@/components/UseCases";
import Vision from "@/components/Vision";
import Testimonials from "@/components/Testimonials";
import Deployment from "@/components/Deployment";
import Pricing from "@/components/Pricing";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import VeronicaChatBubble from "@/components/VeronicaChatBubble";
import { SITE_NAME, SITE_URL, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Verônica IA — Funcionários de IA para sua Empresa",
  description:
    "Contrate funcionários de IA que atendem seus clientes pelo WhatsApp com memória, workflows, voz e ferramentas integradas.",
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
      <AITeam />
      <Features />
      <Connectors />
      <HowItWorks />
      <UseCases />
      <Vision />
      <Testimonials />
      <Deployment />
      <Pricing />
      <CTA />
      <Footer />
      <VeronicaChatBubble />
    </main>
  );
}
