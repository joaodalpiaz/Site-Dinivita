// src/components/sections/sobre/SobreCultura.tsx

export default function SobreCultura() {
  return (
    <section className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          
          {/* Card Conduta Ética */}
          <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100 hover:border-[#10A09A]/30 transition-all duration-300 flex flex-col items-start">
            {/* Ícone Padronizado */}
            <div className="w-14 h-14 bg-[#10A09A]/10 rounded-2xl flex items-center justify-center text-[#10A09A] mb-8">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>
              </svg>
            </div>
            
            <h3 className="text-2xl font-bold text-[#061612] mb-4 tracking-tight">
              Como gostamos de fazer nossos negócios
            </h3>
            <p className="text-slate-600 leading-relaxed text-base">
              "Nós da Green Innovation consideramos que a concretização dos nossos interesses está alicerçada no estrito cumprimento dos mais elevados padrões de conduta ética. Por isso, as nossas preocupações diárias com a eficiência ou o crescimento econômico não podem ser dissociadas de uma conduta ética e responsável. Como tal, assumimos um comportamento consciente em todas as relações que construímos e estes valores têm um impacto positivo no nosso trabalho diário e nas nossas promessas futuras, bem como nos nossos clientes, fornecedores, produto e meio ambiente. Se você partilha desses princípios, entre em contato conosco."
            </p>
          </div>

          {/* Card Missão */}
          <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100 hover:border-[#10A09A]/30 transition-all duration-300 flex flex-col items-start">
            {/* Ícone Padronizado (Mesma cor e container) */}
            <div className="w-14 h-14 bg-[#10A09A]/10 rounded-2xl flex items-center justify-center text-[#10A09A] mb-8">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>
              </svg>
            </div>

            <h3 className="text-2xl font-bold text-[#061612] mb-4 tracking-tight">
              Nossa Missão
            </h3>
            <p className="text-slate-600 leading-relaxed text-base">
              "Oferecer as melhores oportunidades de negócio, realizar sonhos e contribuir com a autoestima das pessoas, através de produtos e serviços inovadores. Sempre de forma sustentável, positiva e responsável."
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}