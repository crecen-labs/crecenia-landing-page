import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Suspense } from "react";

import { orbitron, robotoMono, inter } from "@/data/fonts";

import "./globals.css";
import { PageTransition } from "@/components/layout/page-transition";
import { FloatingActions } from "@/components/layout/floating-actions";

export const metadata: Metadata = {
  title:
    "Crecen IA",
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
  icons: {
    icon: [
      { url: "/favicon/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/favicon/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon/favicon.ico", type: "image/x-icon" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: [{ url: "/favicon/favicon.ico" }],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${orbitron.variable} ${robotoMono.variable} ${inter.variable} font-inter antialiased`}
      >
        <Suspense fallback={null}>
          <PageTransition>{children}</PageTransition>
        </Suspense>
        <FloatingActions />
        <Analytics />
      </body>
    </html>
  );
}
