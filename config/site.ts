import { Orbitron, Roboto_Mono, Inter } from "next/font/google";
import type { Metadata } from "next";

export const siteMetadata: Metadata = {
  title:
    "Crecen IA - Agencia de IA, Automatización y Marketing Inteligente",
  description:
    "Agencia digital especializada en IA aplicada, automatización de procesos y marketing inteligente. Ayudamos a empresas canarias a optimizar su operativa, atraer más clientes y crecer con tecnología avanzada.",
  keywords: [
    "agencia IA",
    "automatización de procesos",
    "chatbots inteligentes",
    "marketing con inteligencia artificial",
    "Canarias transformación digital",
    "Crecen IA",
    "optimización operativa",
    "tecnología avanzada",
    "crecimiento empresarial",
    "soluciones IA personalizadas",
    "agencia digital Canarias",
    "IA para pymes",
    "automatización empresarial",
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

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  weight: ["400", "700", "900"],
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  variable: "--font-roboto-mono",
  weight: ["400", "500", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

export const siteFonts = { orbitron, robotoMono, inter };

