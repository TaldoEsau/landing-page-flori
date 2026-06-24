import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Fixa a raiz de tracing neste projeto (há outro lockfile no diretório do usuário).
  outputFileTracingRoot: process.cwd(),
  // Lint roda via `npm run lint`; não bloqueia o build de produção.
  eslint: { ignoreDuringBuilds: true },
  images: {
    // Demo usa placeholders SVG locais; o cliente troca por fotos reais.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      // Adicione aqui domínios de imagens externas do cliente, se houver.
    ],
  },
};

export default nextConfig;
