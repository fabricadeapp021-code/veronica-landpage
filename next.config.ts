import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Site estático na Hostinger. O GitHub Actions monta e envia por FTP a cada
  // merge e na terça/sexta, depois do robô do blog (.github/workflows).
  output: "export",
  // Mantém as URLs com barra final que já estão indexadas (/solucoes/x/).
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "api.dicebear.com" },
    ],
  },
};

export default nextConfig;
