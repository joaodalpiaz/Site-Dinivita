import Image from "next/image";

export default function ContatoHero() {
  return (
    <section className="relative pt-48 pb-32 md:pt-56 md:pb-40 bg-[#061612] overflow-hidden flex flex-col justify-center">
      <div className="absolute inset-0 z-0 opacity-30">
        <Image 
          src="https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398705/contato-hero-v2_fo1wva.jpg" 
          alt="Pessoa colocando a cadeira Divinità no porta-malas do carro" 
          fill 
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061612] via-[#061612]/60 to-transparent"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <span className="text-[#34D399] font-bold tracking-widest uppercase text-xs mb-4 block">
          Atendimento
        </span>
        <h1 className="text-5xl md:text-6xl font-extrabold text-white tracking-tighter mb-6">
          Entre em <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D399] to-[#10A09A]">
            Contato
          </span>
        </h1>
        <p className="text-lg md:text-xl text-slate-300 font-light max-w-3xl mx-auto leading-relaxed">
          Nossa equipe de especialistas está pronta para tirar todas as suas dúvidas. Fale conosco através dos nossos canais oficiais ou preencha o formulário abaixo.
        </p>
      </div>
    </section>
  );
}