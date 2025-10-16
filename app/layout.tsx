import { Analytics } from "@vercel/analytics/next";
import { Suspense } from "react";

import { siteMetadata, siteFonts } from "@/config/site";

import "./globals.css";
import { PageTransition } from "@/components/layout/page-transition";
import { FloatingActions } from "@/components/layout/floating-actions";

const { orbitron, robotoMono, inter } = siteFonts;

export const metadata = siteMetadata;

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
