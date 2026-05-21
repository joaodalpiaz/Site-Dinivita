"use client";

import Image from "next/image";

export default function Configuracoes() {
  const options = [
    {
      badge: "Kit Cross",
      title: "Kit Cross",
      description: "Mobilidade off-road: areia, grama, brita e barro.",
      image: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398706/kit-cross_vz08oj.png",
      alt: "Cadeira de rodas motorizada Divinità equipada com Kit Cross para terrenos off-road" 
    },
    {
      badge: "Full Power",
      title: "Full Power",
      description: "Engate rápido de alta performance imbatível.",
      image: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398710/full-power_bphnwx.png",
      alt: "Acessório Full Power de engate rápido de alta performance para cadeira de rodas elétrica" 
    },
    {
      badge: "Rebking",
      title: "Rebking",
      description: "Robustez e agilidade para superar qualquer desafio urbano.",
      image: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398707/rebking_eizk0a.png",
      alt: "Cadeira de rodas motorizada Divinità modelo Rebking" 
    }
  ];

  return (
    <section id="configuracoes" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#061612] tracking-tighter mb-4">
            A Divinità evolui com <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10A09A] to-[#34D399]">você</span>
          </h2>
          <p className="text-xl text-slate-600 font-light leading-relaxed">
            Módulos e acessórios pensados para transformar a sua experiência de mobilidade em diferentes contextos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {options.map((option, index) => (
            <div 
              key={index}
              className="relative aspect-[4/3] rounded-3xl overflow-hidden group shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-white/5"
            >
              <Image 
                src={option.image} 
                alt={option.alt} 
                fill 
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#061612] via-[#061612]/60 to-transparent opacity-90"></div>

              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="mb-3">
                  <span className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#34D399] bg-[#34D399]/10 rounded-full border border-[#34D399]/20 backdrop-blur-md">
                    {option.badge}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">
                  {option.title}
                </h3>
                
                <p className="text-slate-300 text-sm leading-relaxed">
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