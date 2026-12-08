import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Roda como servidor no CapRover (antes: export estático por FTP na Hostinger).
  // O blog lê artigos da API e se atualiza sozinho, sem build novo.
  output: "standalone",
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
