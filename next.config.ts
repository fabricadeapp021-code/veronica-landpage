import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Gera pasta/index.html: abre direto em hospedagem estática (Hostinger).
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "api.dicebear.com" },
    ],
  },
};

export default nextConfig;
