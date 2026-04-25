import Image from "next/image";

export default function ParceiroHero() {
  return (
    <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 bg-[#061612] overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-30">
        <Image 
          src="/images/parceiro-hero-v2.jpg" 
          alt="Duas pessoas conversando e segurando uma bola, representando parceria" 
          fill 
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061612] via-[#061612]/60 to-transparent"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <span className="text-[#34D399] font-bold tracking-widest uppercase text-xs mb-4 block">
          Expanda seus negócios
        </span>
        <h1 className="text-5xl md:text-6xl font-extrabold text-white tracking-tighter mb-6">
          Seja <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D399] to-[#10A09A]">
            Parceiro
          </span>
        </h1>
        {/* Este é o parágrafo que estava faltando e que iguala a altura do banner com o resto do site */}
        <p className="text-lg md:text-xl text-slate-300 font-light max-w-3xl mx-auto leading-relaxed">
          Junte-se à revolução da mobilidade. Oferecemos oportunidades exclusivas para empresas e profissionais liberais que desejam representar a Divinità e a Green Innovation.
        </p>
      </div>
    </section>
  );
}