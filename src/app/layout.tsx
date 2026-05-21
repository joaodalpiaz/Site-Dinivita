import type { Metadata } from "next";
import Script from "next/script";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import { GoogleTagManager } from '@next/third-parties/google';
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";


const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.cadeiraderodasleve.com.br"),
  title: "Divinità | Cadeira de Rodas Motorizada Ultra Leve",
  description: "Conheça a Divinità. A cadeira de rodas motorizada pesando apenas 26kg. Modular, off-road e projetada para garantir sua total autonomia.",
  keywords: ["cadeira de rodas motorizada", "cadeira de rodas elétrica", "cadeira de rodas ultra leve", "divinità", "mobilidade", "cadeira dobrável", "kit cross", "cadeira de rodas na praia"],
  authors: [{ name: "Green Innovation", url: "https://www.cadeiraderodasleve.com.br" }],
  publisher: "Green Innovation",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Divinità | Cadeira de Rodas Motorizada Ultra Leve",
    description: "Pesa apenas 26kg, é dobrável e modular. Ande na praia! Recupere sua autonomia com a tecnologia mais avançada do mercado.",
    url: "https://www.cadeiraderodasleve.com.br",
    siteName: "Divinità",
    images: [
      {
        url: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398706/og-image_fm0egv.jpg",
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
    images: ["https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398706/og-image_fm0egv.jpg"],
  },
  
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
        <GoogleTagManager gtmId="GTM-P47WDHNB" />
        <Header />
        {children}
        <Footer />
        <FloatingWhatsApp />

        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "egy84t3hej");
          `}
        </Script>
      </body>
    </html>
  );
}