"use client";

import { 
  MessageCircle, 
  Lightbulb, 
  Settings, 
  HelpCircle, 
  PackageSearch, 
  Wrench,
  AlertCircle,
  Phone,
  Clock
} from "lucide-react";

export default function SacContent() {
  const assuntos = [
    { id: 1, title: "Sugestão", icon: Lightbulb },
    { id: 2, title: "Acessórios", icon: Settings },
    { id: 3, title: "Dúvidas sobre o produto", icon: HelpCircle },
    { id: 4, title: "Rastreio de produto", icon: PackageSearch },
    { id: 5, title: "Assistência Técnica", icon: Wrench },
  ];

  return (
    <section className="py-20 md:py-32 bg-slate-50 relative z-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl shadow-slate-200/50 border border-slate-100 mb-12 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#10A09A] to-[#34D399]"></div>
          
          <div className="w-20 h-20 bg-[#10A09A]/10 rounded-full flex items-center justify-center mx-auto mb-6 text-[#10A09A]">
            <MessageCircle size={40} strokeWidth={1.5} />
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4 tracking-tight">
            Atendimento via WhatsApp
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
            Escolha um dos assuntos abaixo e envie juntamente com o <strong className="text-[#10A09A]">número de série da sua Cadeira</strong> para o nosso WhatsApp oficial.
          </p>
          
          <a 
            href="https://api.whatsapp.com/send?phone=5551980460446" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 btn-gradient px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:scale-105 transition-transform text-white"
          >
            <MessageCircle size={24} />
            (51) 98046-0446
          </a>
        </div>

        <div className="mb-12">
          <h3 className="text-xl font-bold text-slate-800 mb-6 text-center">Assuntos de Atendimento:</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {assuntos.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.id} className="bg-white p-6 rounded-2xl border border-slate-200 text-center hover:border-[#10A09A] hover:shadow-md transition-all group">
                  <div className="w-12 h-12 bg-slate-50 group-hover:bg-[#10A09A]/10 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-500 group-hover:text-[#10A09A] transition-colors">
                    <Icon size={24} />
                  </div>
                  <span className="font-bold text-slate-700 text-sm">{item.id}. {item.title}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 flex items-start gap-4 mb-12">
          <AlertCircle className="text-amber-500 flex-shrink-0 mt-1" size={28} />
          <div>
            <h4 className="font-bold text-amber-900 text-lg mb-1">Atenção ao Número de Série</h4>
            <p className="text-amber-800">
              Anote seu número de protocolo e aguarde o contato de um de nossos técnicos. <strong className="font-black">Não esqueça de enviar o número de série da cadeira</strong> na sua mensagem inicial para agilizar o suporte.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-6">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-[#10A09A] flex-shrink-0">
              <Clock size={32} />
            </div>
            <div>
              <span className="text-sm font-bold text-slate-400 uppercase tracking-wider block mb-1">Horário de Atendimento</span>
              <p className="text-slate-700 font-medium leading-relaxed">
                Segunda a sexta-feira <br/>(exceto feriados)<br/>
                <span className="text-[#10A09A] font-bold">09:00 às 11:30</span> e <span className="text-[#10A09A] font-bold">14:00 às 17:00</span>
              </p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-6">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-[#10A09A] flex-shrink-0">
              <Phone size={32} />
            </div>
            <div>
              <span className="text-sm font-bold text-slate-400 uppercase tracking-wider block mb-1">Contato SAC</span>
              <p className="text-slate-700 font-medium mb-1">Para ligações gratuitas:</p>
              <a href="tel:08006484855" className="text-2xl font-black text-[#10A09A] hover:underline">
                0800 648 4855
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}