// src/app/layout.tsx
import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import FloatingWhatsApp from "../components/layout/FloatingWhatsApp";
import TopBar from "@/components/layout/TopBar";


// Configuração das Fontes...
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });

export const metadata: Metadata = {
  title: "Divinità | Cadeira de Rodas Motorizada Ultra Leve",
  description: "Conheça a Divinità. A cadeira de rodas motorizada pesando apenas 26kg. Modular, off-road e projetada para garantir sua total autonomia.",
  keywords: ["cadeira de rodas motorizada", "cadeira de rodas elétrica", "cadeira de rodas ultra leve", "divinità", "mobilidade", "cadeira dobrável", "kit cross", "cadeira de rodas na praia"],

  openGraph: {
    title: "Divinità | Cadeira de Rodas Motorizada Ultra Leve",
    description: "Pesa apenas 26kg, é dobrável e modular. Ande na praia! Recupere sua autonomia com a tecnologia mais avançada do mercado.",
    url: "https://www.cadeiraderodasleve.com.br", // Troque pelo domínio real do site
    siteName: "Divinità",
    images: [
      {
        url: "/images/og-image.jpg", // Imagem que vai aparecer na prévia do WhatsApp
        width: 1200,
        height: 630,
        alt: "Cadeira de rodas motorizada Divinità na praia com o Kit Cross",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Divinità | Cadeira de Rodas Motorizada",
    description: "Pesa apenas 26kg, é dobrável e modular. Ande na praia! Recupere sua autonomia com a tecnologia mais avançada do mercado.",
    images: ["/images/og-image.jpg"],
  },
  
  // Ícone que aparece na aba do navegador
  icons: {
    icon: "/favicon.ico",
  },
};



export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`scroll-smooth ${spaceGrotesk.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased text-text-base">
        <Header />
        {children}
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}