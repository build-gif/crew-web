import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  // Retrospectiva 2026 mora no app (le a sessao para mostrar o "Seu 2026").
  // O link curto crewofbuilders.com/2026 e o que vai nos posts e na imagem.
  async redirects() {
    return [
      { source: "/2026", destination: "https://app.crewofbuilders.com/2026", permanent: false },
    ];
  },
};

export default nextConfig;
