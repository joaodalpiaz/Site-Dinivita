"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Detecta o scroll para ativar o "vidro fosco" e as animações
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Sobre", href: "/sobre" },
    { name: "Serviços", href: "/servicos" },
    { name: "Vídeos", href: "https://www.youtube.com/channel/UC7Ihqujw3JFTLg4aGK51Etg", external: true },
    { name: "Companhias Aéreas", href: "/companhias-aereas" },
    { name: "Seja Parceiro", href: "/seja-parceiro" },
    { name: "Contato", href: "/contato" },
  ];

  return (
    <>
      {/* Header principal com background dinâmico colado no topo */}
      <header 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled 
            ? "bg-[#061612]/90 backdrop-blur-md shadow-lg border-b border-white/10" 
            : "bg-transparent border-b border-transparent"
        }`}
      >
        
        {/* 1. TOP BAR (Barra de Download) - Animada */}
        <div 
          className={`w-full overflow-hidden transition-all duration-500 origin-top flex items-center ${
            isScrolled 
              ? "bg-transparent h-0 opacity-0 md:h-8 md:opacity-80" // Some no mobile ao rolar; no desktop fica transparente e menor
              : "bg-[#10A09A] h-auto py-2 md:h-10 md:py-0 opacity-100" // Cor original e tamanho normal no topo
          }`}
        >
          <div className={`max-w-7xl mx-auto flex flex-col md:flex-row justify-center items-center gap-2 md:gap-3 w-full px-4 transition-all duration-500 ${
            isScrolled ? "scale-95" : "scale-100"
          }`}>
            <span className={`font-medium tracking-wide text-white transition-all duration-500 text-center ${
              isScrolled ? "text-[10px]" : "text-xs"
            }`}>
              Baixe o manual da Divinità:
            </span>
            
            <a 
              href="/manual-divinita.pdf" 
              download="Manual_Divinita.pdf"
              className={`flex items-center justify-center gap-2 bg-white text-[#10A09A] hover:bg-[#061612] hover:text-white rounded-full font-bold transition-all duration-300 shadow-sm hover:shadow-md active:scale-95 uppercase tracking-wider ${
                isScrolled ? "px-3 py-1 text-[9px]" : "px-4 py-1.5 text-[10px]"
              }`}
            >
              <Download size={isScrolled ? 12 : 14} className="transition-all duration-500" />
              Baixar Manual
            </a>
          </div>
        </div>

        {/* 2. MENU PRINCIPAL */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Espaçamento interno animado (encolhe ao rolar) */}
          <div className={`flex items-center justify-between transition-all duration-500 ${
            isScrolled ? "py-2 md:py-3" : "py-4 md:py-6"
          }`}>
            
            {/* Logo */}
            <Link href="/" className="flex-shrink-0 flex items-center group">
              <Image 
                src="/images/logo-header.png" 
                alt="Logo Divinità" 
                width={150}
                height={50}
                className="w-36 md:w-48 h-auto object-contain cursor-pointer transition-transform hover:scale-105"
              />
            </Link>

            {/* Menu Desktop */}
            <nav className="hidden md:flex space-x-6 lg:space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-300 whitespace-nowrap"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Botão Call to Action (Desktop) */}
            <div className="hidden md:block ml-4">
              <a 
                href="https://api.whatsapp.com/send?phone=5511970973613" 
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gradient px-6 py-2.5 rounded-full font-bold text-sm shadow-md transition-all hover:scale-105 active:scale-95"
              >
                Crédito BB em 60x
              </a>
            </div>

            {/* Menu Mobile (Hamburguer Icon) */}
            <div className="md:hidden">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-white p-2 focus:outline-none"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Menu Mobile Expandido */}
      <div 
        className={`fixed inset-0 z-40 bg-[#061612]/95 backdrop-blur-3xl transform transition-transform duration-300 md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-6 px-6 overflow-y-auto pt-20 pb-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              onClick={() => setMobileMenuOpen(false)}
              className="text-2xl font-bold text-white hover:text-[#34D399] transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <a 
            href="https://api.whatsapp.com/send?phone=5511970973613" 
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="btn-gradient w-full text-center px-8 py-4 rounded-full font-bold text-lg shadow-lg mt-8 transition-all hover:scale-105 active:scale-95"
          >
            Crédito BB em 60x
          </a>
        </div>
      </div>
    </>
  );
}