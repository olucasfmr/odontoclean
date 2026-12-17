import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";
import "lenis/dist/lenis.css";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Odontoclean | Dentista em Lauro de Freitas",
  description:
    "Clínica odontológica no Centro de Lauro de Freitas. Implantes, estética dental, próteses e ortodontia. Agende sua avaliação pelo WhatsApp.",
  openGraph: {
    title: "Odontoclean | Dentista em Lauro de Freitas",
    description: "Implantes, estética dental, próteses e ortodontia no Centro de Lauro de Freitas.",
    locale: "pt_BR",
    type: "website",
  },
};

// Barra do navegador no celular da mesma cor do cabeçalho.
export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} antialiased`}>
      <body className="font-sans">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
