import Link from "next/link";

export default function Distribuidor() {
  const benefits = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line>
        </svg>
      ),
      title: "Estoque e logística",
      description: "Peças e produtos com reposição rápida em território nacional."
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path>
        </svg>
      ),
      title: "Treinamento",
      description: "Capacitação comercial e técnica com materiais oficiais."
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m11.5 15-7-14 18 7-14 7z"></path>
        </svg>
      ),
      title: "Co-marketing",
      description: "Campanhas, materiais de PDV e ativações locais."
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
        </svg>
      ),
      title: "Suporte dedicado",
      description: "Canal exclusivo para parceiros e atendimento prioritário."
    }
  ];

  return (
    <section className="py-24 bg-[#032612] relative overflow-hidden">
      
      {/* Glow Superior */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#10A09A]/40 rounded-full blur-[130px] pointer-events-none"></div>
      
      {/* Glow Inferior */}
      <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-[#10B981]/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-5 text-center lg:text-left">
            <span className="text-[#34D399] font-bold tracking-widest uppercase text-xs mb-4 block">
              Oportunidade de Negócio
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tighter mb-6">
              Seja Distribuidor da Divinità
            </h2>
            <p className="text-lg text-slate-300 font-light leading-relaxed mb-10">
              Leve a Divinità e nossa linha de mobilidade premium para a sua região. Faça parte da nossa rede com suporte técnico, peças nacionais e treinamento.
            </p>
            
            <Link 
              href="/seja-parceiro" 
              className="btn-gradient px-10 py-5 rounded-full font-bold text-lg shadow-xl shadow-[#10A09A]/30 transition-all transform hover:-translate-y-1 w-full sm:w-auto text-center inline-block"
            >
              Quero ser um parceiro
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="bg-white/5 border border-white/5 p-6 rounded-3xl backdrop-blur-xl hover:bg-white/10 hover:border-[#10A09A]/40 transition-all duration-500 group flex items-start gap-5"
              >
                <div className="w-12 h-12 shrink-0 bg-[#10A09A]/20 rounded-xl flex items-center justify-center text-[#34D399] group-hover:scale-110 group-hover:bg-[#10A09A] group-hover:text-white transition-all duration-300">
                  {benefit.icon}
                </div>
                
                <div>
                  <h3 className="text-lg font-bold text-white mb-2 tracking-tight">
                    {benefit.title}
                  </h3>
                  <p className="text-slate-400 font-light leading-relaxed text-sm">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}