"use client";

import { useState } from "react";
import { Play, X } from "lucide-react";

export default function Hero() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <>
      <section className="relative w-full h-screen min-h-[100svh] overflow-hidden flex flex-col justify-between bg-[#061612]">
        
        {/* Vídeos de Fundo (Desktop e Mobile separados como no seu original) */}
        <div className="absolute inset-0 z-0 w-full h-full">
          {/* Vídeo Desktop */}
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="hidden md:block w-full h-full object-cover opacity-50"
          >
            <source src="/videos/copy-divinita.mp4" type="video/mp4" />
          </video>
          
          {/* Vídeo Mobile */}
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="block md:hidden w-full h-full object-cover opacity-50"
          >
            <source src="/videos/copy-divinita-vertical.mp4" type="video/mp4" />
          </video>

          {/* Gradiente de escurecimento para garantir a leitura perfeita do texto e dos cards */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#061612]/90 via-transparent to-[#061612]/95"></div>
        </div>

        {/* PARTE SUPERIOR: Título e Parágrafo original */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 md:pt-40 text-center flex flex-col items-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tighter mb-6 leading-tight drop-shadow-2xl">
            Projetada por quem <br className="md:hidden" />
            <span className="text-gradient-green" style={{ background: 'linear-gradient(90deg, #34D399 0%, #A7F3D0 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              entende
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-200 font-light leading-relaxed mb-10 max-w-2xl drop-shadow-md">
            Criada por um brasileiro que tem duas irmãs cadeirantes, a Divinità não é apenas uma cadeira de rodas, é uma plataforma de mobilidade pessoal.
          </p>
        </div>

        {/* PARTE INFERIOR: Cards de Especificações e Botões */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-16 flex flex-col items-center">
          
          {/* Grid de Cards (Original restaurado) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 w-full max-w-4xl">
            <div className="bg-white/5 p-4 md:p-6 rounded-2xl border border-white/10 backdrop-blur-md text-center transition-all duration-300 hover:bg-white/10 hover:border-[#10A09A]/40">
              <span className="text-white font-bold text-2xl md:text-3xl block drop-shadow-md">26kg</span>
              <span className="text-xs md:text-sm text-slate-300 font-medium uppercase tracking-wider">Ultra leve</span>
            </div>
            
            <div className="bg-white/5 p-4 md:p-6 rounded-2xl border border-white/10 backdrop-blur-md text-center transition-all duration-300 hover:bg-white/10 hover:border-[#10A09A]/40">
              <span className="text-white font-bold text-2xl md:text-3xl block drop-shadow-md">3 em 1</span>
              <span className="text-xs md:text-sm text-slate-300 font-medium uppercase tracking-wider">Modular</span>
            </div>

            <div className="bg-white/5 p-4 md:p-6 rounded-2xl border border-white/10 backdrop-blur-md text-center transition-all duration-300 hover:bg-white/10 hover:border-[#10A09A]/40">
              <span className="text-white font-bold text-2xl md:text-3xl block drop-shadow-md">10 anos</span>
              <span className="text-xs md:text-sm text-slate-300 font-medium uppercase tracking-wider">Garantia</span>
            </div>

            <div className="bg-white/5 p-4 md:p-6 rounded-2xl border border-white/10 backdrop-blur-md text-center transition-all duration-300 hover:bg-white/10 hover:border-[#10A09A]/40">
              <span className="text-white font-bold text-2xl md:text-3xl block drop-shadow-md">50+</span>
              <span className="text-xs md:text-sm text-slate-300 font-medium uppercase tracking-wider">Acessórios</span>
            </div>
          </div>

          {/* Botões de Ação */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full max-w-2xl">
            <a 
              href="https://api.whatsapp.com/send?phone=5511970973613" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-gradient px-8 py-4 rounded-full font-bold text-lg w-full sm:w-auto text-center shadow-xl shadow-[#10A09A]/20 transition-transform hover:scale-105"
            >
              Quero minha Divinità
            </a>
            
            <button 
              onClick={() => setIsVideoOpen(true)}
              className="group flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 px-8 py-4 rounded-full font-bold text-lg text-white shadow-xl transition-all duration-300 w-full sm:w-auto hover:scale-105"
            >
              <div className="w-8 h-8 rounded-full flex items-center justify-center bg-[#10A09A] text-white">
                <Play fill="currentColor" size={14} className="ml-1" />
              </div>
              Assistir Completo
            </button>
          </div>

        </div>
      </section>

      {/* MODAL DE VÍDEO FULLSCREEN COM FUNDO TRANSLÚCIDO (GLASSMORPHISM) */}
      {isVideoOpen && (
        // Alterei bg-black/95 para bg-white/10 para criar o efeito translúcido
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white/10 backdrop-blur-xl transition-opacity p-4">
          
          {/* Botão de Fechar AJUSTADO PARA FUNDO CLARO */}
          <button 
            onClick={() => setIsVideoOpen(false)}
            // Alterei a cor do texto para text-slate-900 e o fundo para bg-white/50
            className="absolute top-6 right-6 md:top-10 md:right-10 text-slate-900 hover:text-[#10A09A] transition-colors z-[110] bg-white/50 p-2 rounded-full hover:bg-white/80"
          >
            <X size={32} />
          </button>

          {/* Player de Vídeo em HD */}
          <div className="relative w-full max-w-6xl aspect-video rounded-2xl overflow-hidden shadow-2xl">
            <video 
              src="/videos/copy-divinita.mp4" 
              controls 
              autoPlay 
              className="w-full h-full object-contain bg-black outline-none"
            />
          </div>
        </div>
      )}
    </>
  );
}