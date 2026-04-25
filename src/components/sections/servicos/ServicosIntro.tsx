import Image from "next/image";

export default function ServicosIntro() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Lado Esquerdo: Imagem com efeito de bloco deslocado */}
          <div className="relative">
            {/* Bloco verde de fundo (A sombra sólida) */}
            <div className="absolute -bottom-6 -left-6 w-full h-full bg-[#10A09A] rounded-3xl z-0"></div>
            
            {/* Imagem Principal */}
            <div className="relative z-10 w-full aspect-[4/3] rounded-3xl overflow-hidden border-4 border-white shadow-lg">
              <Image 
                src="/images/servicos-intro.JPG" 
                alt="Equipe Green Innovation levantando a cadeira Divinità" 
                fill 
                className="object-cover"
              />
            </div>
          </div>

          {/* Lado Direito: Texto */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#061612] mb-6 tracking-tight leading-tight">
              Você está <br />
              com a <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#10A09A] to-[#34D399]">melhor</span>
            </h2>
            <p className="text-slate-600 leading-relaxed text-lg">
              Somos uma empresa brasileira líder em pesquisa e desenvolvimento para mobilidade pessoal. Nossa principal vocação é voltada para a gestão da inovação tecnológica focada em produtos de mobilidade pessoal. Para isso, contamos com uma equipe multidisciplinar capacitada.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}