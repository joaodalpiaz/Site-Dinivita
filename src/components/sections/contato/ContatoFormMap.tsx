"use client";

import { useState } from "react";

export default function ContatoFormMap() {
  const [formData, setFormData] = useState({ nome: "", email: "", telefone: "", mensagem: "" });

  const maskTelefone = (value: string) => {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{5})(\d{4})$/, "$1-$2")
      .substring(0, 15);
  };

  const inputStyle = "w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#10A09A] focus:ring-1 focus:ring-[#10A09A] transition-all text-slate-700 placeholder:text-slate-400";

  return (
    <section className="pb-24 pt-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          
          {/* Lado Esquerdo: Formulário */}
          <div className="w-full lg:w-1/2 bg-white p-8 md:p-10 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40">
            <h2 className="text-3xl md:text-4xl font-bold text-[#061612] tracking-tight mb-8">
              Envie uma <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#10A09A] to-[#34D399]">Mensagem</span>
            </h2>
            
            <form className="space-y-5" onSubmit={(e) => {
              e.preventDefault();
              alert("Mensagem enviada com sucesso!");
            }}>
              <input type="text" placeholder="Nome completo" className={inputStyle} required />
              <input type="email" placeholder="E-mail" className={inputStyle} required />
              <input 
                type="tel" 
                placeholder="Telefone / WhatsApp" 
                className={inputStyle}
                value={formData.telefone}
                onChange={(e) => setFormData({...formData, telefone: maskTelefone(e.target.value)})}
                required 
              />
              <textarea 
                placeholder="Como podemos ajudar?" 
                rows={5} 
                className={`${inputStyle} resize-none`} 
                required 
              />
              <div className="pt-2">
                <button type="submit" className="btn-gradient px-12 py-4 rounded-full font-bold text-lg shadow-md transition-all hover:scale-105 active:scale-95 text-white w-full md:w-auto">
                  Enviar Mensagem
                </button>
              </div>
            </form>
          </div>

          {/* Lado Direito: Mapa do Google com URL atualizada */}
          <div className="w-full lg:w-1/2 h-[500px] lg:h-auto min-h-[500px] rounded-3xl overflow-hidden shadow-xl shadow-slate-200/40 border border-slate-100 relative">
            <iframe 
              width="100%" 
              height="100%" 
              style={{ border: 0, position: 'absolute', top: 0, left: 0 }} 
              loading="lazy" 
              allowFullScreen 
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2927.919882165257!2d-49.80624399595556!3d-29.22640296398639!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9522137738572199%3A0x9808acd4d2fe0e1!2sGreen%20Innovation%20-%20Mobilidade%20Pessoal%20-%20Cadeiras%20de%20Rodas%20Motorizadas%20Divinita%20-%20S%C3%A3o%20Jo%C3%A3o%20do%20Sul-SC!5e0!3m2!1spt-BR!2sbr!4v1776952035958!5m2!1spt-BR!2sbr"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
}