import Image from "next/image";

export function OuvidoriaHero() {
  return (
    <section className="relative pt-48 pb-24 md:pt-48 md:pb-32 bg-[#061612] overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-30">
        <Image 
          src="/images/parceiro-hero-v2.jpg" 
          alt="Atendimento Ouvidoria" 
          fill 
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061612] via-[#061612]/60 to-transparent"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <span className="text-[#34D399] font-bold tracking-widest uppercase text-xs mb-4 block">
          Canal de Comunicação
        </span>
        <h1 className="text-5xl md:text-6xl font-extrabold text-white tracking-tighter mb-6">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D399] to-[#10A09A]">
            Ouvidoria
          </span>
        </h1>
        <p className="text-lg md:text-xl text-slate-300 font-light max-w-3xl mx-auto leading-relaxed">
          Este é um canal dedicado ao recebimento de manifestações, sugestões, elogios, reclamações e solicitações. Nosso compromisso é analisar cada caso com atenção e transparência.
        </p>
      </div>
    </section>
  );
}