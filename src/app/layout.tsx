import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CixFactor — Previsão e prevenção de churn para agências",
  description: "Preveja e previna churn antes do cancelamento. O CixFactor lê mood, saúde, custo de saída e metas de cada cliente — para a agência crescer por expansão, não por reposição.",
  openGraph: {
    title: "CixFactor — Previsão e prevenção de churn para agências",
    description: "Cada churn obriga vendas a fechar dois clientes só para crescer. Veja o risco semanas antes e proteja a base.",
    siteName: "CixFactor",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
