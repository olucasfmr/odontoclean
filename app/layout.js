import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata = {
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

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
