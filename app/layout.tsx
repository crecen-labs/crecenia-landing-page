import type React from "react";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Suspense } from "react";

import { orbitron, robotoMono, inter, poppins } from "@/data/fonts";

import "./globals.css";

export const metadata: Metadata = {
  title:
    "Crecen IA | Agencia de Inteligencia Artificial y Automatización en Canarias",
  description:
    "Agencia digital especializada en IA aplicada, automatización de procesos y marketing inteligente. Ayudamos a empresas canarias a optimizar su operativa, atraer más clientes y crecer con tecnología avanzada.",
  keywords: [
    "agencia IA",
    "automatización de procesos",
    "chatbots inteligentes",
    "marketing con inteligencia artificial",
    "Canarias transformación digital",
    "Crecen IA",
  ],
  authors: [{ name: "Crecen IA", url: "https://www.crecenia.com" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${orbitron.variable} ${robotoMono.variable} ${inter.variable} ${poppins.variable} font-inter antialiased`}
      >
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  );
}
