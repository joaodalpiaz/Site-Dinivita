"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Download, ChevronDown, ChevronRight, HelpCircle, Headset } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { 
      name: "Sobre", 
      href: "/sobre",
      subLinks: [
        { name: "Perguntas Frequentes", href: "/perguntas-frequentes", icon: HelpCircle }
      ]
    },
    { name: "Serviços", href: "/servicos" },
    { name: "Vídeos", href: "https://www.youtube.com/channel/UC7Ihqujw3JFTLg4aGK51Etg", external: true },
    { name: "Companhias Aéreas", href: "/companhias-aereas" },
    { name: "Seja Parceiro", href: "/seja-parceiro" },
    { 
      name: "Contato", 
      href: "/contato",
      subLinks: [
        { name: "SAC", href: "/sac", icon: Headset }
      ]
    },
  ];

  return (
    <>
      <header 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled 
            ? "bg-[#061612]/90 backdrop-blur-md shadow-lg border-b border-white/10" 
            : "bg-transparent border-b border-transparent"
        }`}
      >
        
        <div 
          className={`w-full overflow-hidden transition-all duration-500 origin-top flex items-center ${
            isScrolled 
              ? "bg-transparent h-0 opacity-0 md:h-8 md:opacity-80" 
              : "bg-[#10A09A] h-auto py-2 md:h-10 md:py-0 opacity-100" 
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

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex items-center justify-between transition-all duration-500 ${
            isScrolled ? "py-2 md:py-3" : "py-4 md:py-6"
          }`}>
            
            <Link href="/" className="flex-shrink-0 flex items-center group">
              <Image 
                src="https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398705/logo-header_funxyj.png" 
                alt="Logo Divinità" 
                width={150}
                height={50}
                className="w-36 md:w-48 h-auto object-contain cursor-pointer transition-transform hover:scale-105"
              />
            </Link>

            <nav className="hidden md:flex space-x-6 lg:space-x-8 items-center">
              {navLinks.map((link) => (
                <div key={link.name} className="relative group py-4">
                  <Link
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-1 text-sm font-medium text-slate-300 hover:text-white transition-colors duration-300 whitespace-nowrap"
                  >
                    {link.name}
                    {link.subLinks && <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />}
                  </Link>

                  {link.subLinks && (
                    <div className="absolute top-full left-0 w-64 -mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-1 group-hover:translate-y-0 z-50">
                      
                      <div className="bg-[#061612]/95 backdrop-blur-2xl rounded-2xl shadow-2xl border border-white/10 p-2 flex flex-col gap-1">
                        
                        {link.subLinks.map((subLink) => {
                          const Icon = subLink.icon;
                          return (
                            <Link
                              key={subLink.name}
                              href={subLink.href}
                              className="group/item flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                            >
                              <div className="flex items-center gap-3">
                                {Icon && <Icon size={18} className="text-slate-400 group-hover/item:text-[#34D399] transition-colors" />}
                                <span>{subLink.name}</span>
                              </div>
                              
                              <ChevronRight size={16} className="text-slate-600 group-hover/item:text-white transition-colors" />
                            </Link>
                          );
                        })}

                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <div className="hidden md:block ml-4">
              <a 
                href="https://api.whatsapp.com/send?phone=5511970973613" 
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gradient px-6 py-2.5 rounded-full font-bold text-sm shadow-md transition-all hover:scale-105 active:scale-95 text-white"
              >
                Crédito BB em 60x
              </a>
            </div>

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

      <div 
        className={`fixed inset-0 z-40 bg-[#061612]/95 backdrop-blur-3xl transform transition-transform duration-300 md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-6 px-6 overflow-y-auto pt-20 pb-10">
          {navLinks.map((link) => (
            <div key={link.name} className="flex flex-col items-center">
              <Link
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-bold text-white hover:text-[#34D399] transition-colors"
              >
                {link.name}
              </Link>
              
              {link.subLinks && (
                <div className="flex flex-col items-center mt-3 space-y-3 border-t border-white/10 pt-3 w-full">
                  {link.subLinks.map((subLink) => (
                    <Link
                      key={subLink.name}
                      href={subLink.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-lg font-medium text-slate-300 hover:text-[#34D399] transition-colors flex items-center gap-2"
                    >
                      {subLink.icon && <subLink.icon size={20} />}
                      {subLink.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <a 
            href="https://api.whatsapp.com/send?phone=5511970973613" 
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="btn-gradient w-full text-center px-8 py-4 rounded-full font-bold text-lg shadow-lg mt-8 transition-all hover:scale-105 active:scale-95 text-white"
          >
            Crédito BB em 60x
          </a>
        </div>
      </div>
    </>
  );
}