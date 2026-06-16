"use client";

import { useState, useRef } from "react";
import { enviarContato } from "@/actions/contato";
import { Turnstile, TurnstileInstance } from '@marsidev/react-turnstile';

export default function ContatoFormMap() {
  const [formData, setFormData] = useState({ nome: "", email: "", telefone: "", mensagem: "" });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  
  const [turnstileToken, setTurnstileToken] = useState<string>("");
  
  const turnstileRef = useRef<TurnstileInstance>(null);

  const maskTelefone = (value: string) => {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{5})(\d{4})$/, "$1-$2")
      .substring(0, 15);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackMessage(null);

    if (!turnstileToken) {
      setFeedbackMessage({ type: 'error', text: "Por favor, aguarde a verificação de segurança." });
      return;
    }

    setIsSubmitting(true);

    const response = await enviarContato({ ...formData, turnstileToken });

    setIsSubmitting(false);

    if (response.success) {
      setFeedbackMessage({ type: 'success', text: response.message });
      setFormData({ nome: "", email: "", telefone: "", mensagem: "" });
      
      setTurnstileToken(""); 
      
      turnstileRef.current?.reset();
    } else {
      setFeedbackMessage({ type: 'error', text: response.message });
    }
  };

  const inputStyle = "w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#10A09A] focus:ring-1 focus:ring-[#10A09A] transition-all text-slate-700 placeholder:text-slate-400";

  return (
    <section className="pb-24 pt-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          
          <div className="w-full lg:w-1/2 bg-white p-8 md:p-10 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40">
            <h2 className="text-3xl md:text-4xl font-bold text-[#061612] tracking-tight mb-8">
              Envie uma <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#10A09A] to-[#34D399]">Mensagem</span>
            </h2>
            
            {feedbackMessage && (
              <div className={`mb-6 p-4 rounded-xl border transition-all animate-fade-in-up ${
                feedbackMessage.type === 'success' ? "bg-[#34D399]/10 border-[#34D399] text-[#061612]" : "bg-red-50 border-red-200 text-red-700"
              }`}>
                <p className="font-bold text-sm">{feedbackMessage.text}</p>
              </div>
            )}
            
            <form className="space-y-5" onSubmit={handleSubmit}>
              <input 
                type="text" 
                placeholder="Nome completo" 
                className={inputStyle} 
                value={formData.nome}
                onChange={(e) => setFormData({...formData, nome: e.target.value})}
                required 
              />
              <input 
                type="email" 
                placeholder="E-mail" 
                className={inputStyle} 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required 
              />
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
                value={formData.mensagem}
                onChange={(e) => setFormData({...formData, mensagem: e.target.value})}
                required 
              />
              
              <div className="pt-2 min-h-[65px]">
                <Turnstile 
                  ref={turnstileRef}
                  siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!} 
                  onSuccess={(token) => setTurnstileToken(token)}
                  onExpire={() => setTurnstileToken("")}
                  options={{ theme: 'light' }}
                />
              </div>

              <div className="pt-2">
                <button 
                  type="submit" 
                  disabled={isSubmitting || !turnstileToken}
                  className={`btn-gradient px-12 py-4 rounded-full font-bold text-lg shadow-md transition-all text-white w-full md:w-auto ${
                    (isSubmitting || !turnstileToken) ? "opacity-70 cursor-not-allowed scale-95" : "hover:scale-105 active:scale-95"
                  }`}
                >
                  {isSubmitting ? "Enviando..." : "Enviar Mensagem"}
                </button>
              </div>
            </form>
          </div>

          <div className="w-full lg:w-1/2 h-[500px] lg:h-auto min-h-[500px] rounded-3xl overflow-hidden shadow-xl shadow-slate-200/40 border border-slate-100 relative">
            <iframe 
              width="100%" 
              height="100%" 
              style={{ border: 0, position: 'absolute', top: 0, left: 0 }} 
              loading="lazy" 
              allowFullScreen 
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1740.952675923056!2d-49.80565666659829!3d-29.226338381711713!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9522137738572199%3A0x9808acd4d2fe0e1!2sGreen%20Innovation%20-%20Mobilidade%20Pessoal%20-%20Cadeiras%20de%20Rodas%20Motorizadas%20Divinita%20-%20S%C3%A3o%20Jo%C3%A3o%20do%20Sul-SC!5e0!3m2!1spt-BR!2sbr!4v1778335603834!5m2!1spt-BR!2sbr"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
}