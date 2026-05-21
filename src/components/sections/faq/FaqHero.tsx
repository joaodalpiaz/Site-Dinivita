import Image from "next/image";

export default function FaqHero() {
  return (
    <section className="relative block pt-40 pb-28 md:pt-48 md:pb-32 bg-[#061612] overflow-hidden">
      
      <div className="absolute top-0 left-0 w-full h-full z-0 opacity-30">
        <Image 
          src="https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398705/faq-hero_za3fut.jpg" 
          alt="Pessoa sorrindo e recebendo atendimento sobre a cadeira Divinità" 
          fill 
          className="object-cover object-center transform scale-110 origin-center"
          priority
        />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-[#061612] via-[#061612]/60 to-transparent"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <span className="text-[#34D399] font-bold tracking-widest uppercase text-xs mb-4 block">
          Central de Ajuda
        </span>
        
        <h1 className="text-5xl md:text-6xl font-extrabold text-white tracking-tighter mb-6">
          Como podemos <br className="md:hidden" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D399] to-[#10A09A]">
            ajudar?
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-300 font-light max-w-3xl mx-auto leading-relaxed">
          Tire todas as suas dúvidas sobre a cadeira de rodas motorizada mais inovadora do mercado. Nossa equipe separou as principais informações para você.
        </p>
      </div>
    </section>
  );
}