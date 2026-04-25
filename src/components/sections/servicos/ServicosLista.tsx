import { Users, Settings, HeartPulse, Edit, Wrench } from "lucide-react";

export default function ServicosLista() {
  const servicos = [
    {
      icon: <Users size={28} />,
      title: "Consultoria",
      description: "Conte com a experiência de nossos consultores especialistas, fazendo uma seleção assertiva."
    },
    {
      icon: <Settings size={28} />,
      title: "Técnica",
      description: "Contamos com um equipamento multidisciplinar desenvolvendo inovação em mobilidade pessoal."
    },
    {
      icon: <HeartPulse size={28} />,
      title: "Experiência",
      description: "Conte com o atendimento de pessoas com experiência e capacidade para atender suas necessidades e desejos."
    },
    {
      icon: <Edit size={28} />,
      title: "Personalização",
      description: "Divinità é uma cadeira de rodas modular através de opções que se ajustam a diferentes tamanhos e necessidades."
    },
    {
      icon: <Wrench size={28} />,
      title: "Manutenção",
      description: "A Divinità é de baixíssima manutenção, tem assistência técnica em todo o Brasil, atendimento ao cliente..."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Título da Seção - Agora MUITO maior no mobile (text-5xl) e no desktop (md:text-6xl) */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight inline-block bg-clip-text text-transparent bg-gradient-to-r from-[#10A09A] to-[#34D399] pb-2">
            Serviços
          </h2>
        </div>

        {/* Grid Flexível */}
        <div className="flex flex-wrap justify-center gap-8">
          
          {servicos.map((servico, index) => (
            <div 
              key={index} 
              className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] bg-slate-50 border border-slate-100 p-8 md:p-10 rounded-3xl hover:border-[#10A09A]/30 hover:shadow-xl hover:shadow-[#10A09A]/5 transition-all duration-500 group flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 bg-[#10A09A]/10 rounded-2xl flex items-center justify-center text-[#10A09A] mb-6 group-hover:scale-110 group-hover:bg-[#10A09A] group-hover:text-white transition-all duration-300">
                {servico.icon}
              </div>
              
              <h3 className="text-xl font-bold text-[#10A09A] mb-4 tracking-tight">
                {servico.title}
              </h3>
              
              <p className="text-slate-600 leading-relaxed text-base">
                {servico.description}
              </p>
            </div>
          ))}

        </div>

        {/* Botão Saiba Mais */}
        <div className="mt-16 flex justify-center">
          <a 
            href="https://api.whatsapp.com/send?phone=5511970973613" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-gradient px-10 py-4 rounded-full font-bold text-lg shadow-md transition-all hover:scale-105 active:scale-95 uppercase tracking-wider text-white"
          >
            Saiba Mais
          </a>
        </div>

      </div>
    </section>
  );
}