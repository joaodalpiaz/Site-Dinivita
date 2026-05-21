import Image from "next/image";

export default function SobreHero() {
  return (
    <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 bg-[#061612] overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-30">
        <Image 
          src="https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398711/sobre-hero_olig0l.jpg" 
          alt="Pessoas na praia com a cadeira Divinità" 
          fill 
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061612] via-[#061612]/60 to-transparent"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <span className="text-[#34D399] font-bold tracking-widest uppercase text-xs mb-4 block">
          Nossa História
        </span>
        <h1 className="text-5xl md:text-6xl font-extrabold text-white tracking-tighter mb-6">
          Prazer, somos a <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D399] to-[#10A09A]">
            Green Innovation
          </span>
        </h1>
        <p className="text-lg md:text-xl text-slate-300 font-light max-w-3xl mx-auto leading-relaxed">
          Somos uma empresa brasileira líder em pesquisa e desenvolvimento em células de lítio e veículos elétricos. Nossa principal vocação é voltada para a gestão da inovação tecnológica.
        </p>
      </div>
    </section>
  );
}