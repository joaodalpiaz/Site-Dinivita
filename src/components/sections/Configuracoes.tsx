import Image from "next/image";


export default function Configuracoes() {
  const options = [
  {
    badge: "Kit Cross",
    title: "Kit Cross",
    description: "Mobilidade off-road: areia, grama, brita e barro.",
    image: "/images/kit-cross.png",
    alt: "Cadeira de rodas motorizada Divinità equipada com Kit Cross para terrenos off-road" 
  },
  {
    badge: "Full Power",
    title: "Full Power",
    description: "Engate rápido de alta performance imbatível.",
    image: "/images/full-power.png",
    alt: "Acessório Full Power de engate rápido de alta performance para cadeira de rodas elétrica" 
  }
];

  return (
    // Fundo revertido para a cor clara original (bg-slate-50)
    <section id="configuracoes" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cabeçalho Ajustado para Fundo Claro */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-text-dark tracking-tighter mb-4">
            A Divinità evolui com <span className="text-gradient-green">você</span>
          </h2>
          <p className="text-xl text-text-base/80 font-light leading-relaxed">
            Module sua cadeira em até três tamanhos diferentes, com mais de 50 acessórios exclusivos.
          </p>
        </div>

        {/* Grid de Cards com Imagens (Mantido conforme você pediu) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {options.map((option, index) => (
            <div 
              key={index}
              className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden group shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-white/5 hover:border-[#34D399]/50"
            >
              {/* 1. A Imagem como VERDADEIRO Fundo (object-cover) */}
              <Image 
                src={option.image} 
                alt={option.alt} 
                fill 
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* 2. O Degradê Escuro (Mascára para o texto ter leitura perfeita) */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#061612] via-[#061612]/60 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-75"></div>

              {/* 3. Os Textos posicionados no rodapé do Card */}
              <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end pointer-events-none">
                <div className="mb-3">
                  <span className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#34D399] bg-[#34D399]/10 rounded-full border border-[#34D399]/20 backdrop-blur-md">
                    {option.badge}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2 tracking-tight">
                  {option.title}
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {option.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}