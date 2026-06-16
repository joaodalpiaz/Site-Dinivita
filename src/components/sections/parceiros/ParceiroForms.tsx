"use client";

import { useState, useRef } from "react";
import { submeterParceria } from "@/actions/parceiros"; 
import { Turnstile, TurnstileInstance } from '@marsidev/react-turnstile';

export default function ParceiroForms() {
  const [formDataEmpresa, setFormDataEmpresa] = useState({ razao: "", fantasia: "", cnpj: "", whatsapp: "", email: "", mensagem: "" });
  const [formDataLiberal, setFormDataLiberal] = useState({ nome: "", cpf: "", whatsapp: "", email: "", mensagem: "" });
  
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  
  const [isSubmittingEmpresa, setIsSubmittingEmpresa] = useState(false);
  const [isSubmittingLiberal, setIsSubmittingLiberal] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const [tokenEmpresa, setTokenEmpresa] = useState<string>("");
  const [tokenLiberal, setTokenLiberal] = useState<string>("");

  const turnstileEmpresaRef = useRef<TurnstileInstance>(null);
  const turnstileLiberalRef = useRef<TurnstileInstance>(null);

  const maskCPF = (value: string) => {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2")
      .substring(0, 14);
  };

  const maskCNPJ = (value: string) => {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{2})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1/$2")
      .replace(/(\d{4})(\d{1,2})$/, "$1-$2")
      .substring(0, 18);
  };

  const maskWhatsApp = (value: string) => {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{5})(\d{4})$/, "$1-$2")
      .substring(0, 15);
  };

  const validateCPF = (cpf: string) => {
    const cleanCPF = cpf.replace(/\D/g, "");
    if (cleanCPF.length !== 11 || !!cleanCPF.match(/(\d)\1{10}/)) return false;
    let sum = 0, rest;
    for (let i = 1; i <= 9; i++) sum = sum + parseInt(cleanCPF.substring(i - 1, i)) * (11 - i);
    rest = (sum * 10) % 11;
    if (rest === 10 || rest === 11) rest = 0;
    if (rest !== parseInt(cleanCPF.substring(9, 10))) return false;
    sum = 0;
    for (let i = 1; i <= 10; i++) sum = sum + parseInt(cleanCPF.substring(i - 1, i)) * (12 - i);
    rest = (sum * 10) % 11;
    if (rest === 10 || rest === 11) rest = 0;
    return rest === parseInt(cleanCPF.substring(10, 11));
  };

  const validateCNPJ = (cnpj: string) => {
    const cleanCNPJ = cnpj.replace(/\D/g, "");
    if (cleanCNPJ.length !== 14 || !!cleanCNPJ.match(/(\d)\1{13}/)) return false;
    let size = cleanCNPJ.length - 2;
    let numbers = cleanCNPJ.substring(0, size);
    const digits = cleanCNPJ.substring(size);
    let sum = 0, pos = size - 7;
    for (let i = size; i >= 1; i--) {
      sum += parseInt(numbers.charAt(size - i)) * pos--;
      if (pos < 2) pos = 9;
    }
    let result = sum % 11 < 2 ? 0 : 11 - (sum % 11);
    if (result !== parseInt(digits.charAt(0))) return false;
    size = size + 1;
    numbers = cleanCNPJ.substring(0, size);
    sum = 0;
    pos = size - 7;
    for (let i = size; i >= 1; i--) {
      sum += parseInt(numbers.charAt(size - i)) * pos--;
      if (pos < 2) pos = 9;
    }
    result = sum % 11 < 2 ? 0 : 11 - (sum % 11);
    return result === parseInt(digits.charAt(1));
  };

  const handleSubmitEmpresa = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackMessage(null);

    if (!tokenEmpresa) {
      setFeedbackMessage({ type: 'error', text: "Por favor, aguarde a verificação de segurança no formulário de Empresa." });
      return;
    }

    if (!validateCNPJ(formDataEmpresa.cnpj)) {
      setErrors({ ...errors, cnpj: "CNPJ Inválido" });
      return;
    }
    
    setIsSubmittingEmpresa(true);
    const response = await submeterParceria({
      nomeOuRazao: formDataEmpresa.razao,
      fantasia: formDataEmpresa.fantasia,
      documento: formDataEmpresa.cnpj,
      email: formDataEmpresa.email,
      whatsapp: formDataEmpresa.whatsapp,
      mensagem: formDataEmpresa.mensagem,
      turnstileToken: tokenEmpresa
    }, "Empresa");
    
    setIsSubmittingEmpresa(false);
    
    if (response.success) {
      setFeedbackMessage({ type: 'success', text: response.message });
      setFormDataEmpresa({ razao: "", fantasia: "", cnpj: "", whatsapp: "", email: "", mensagem: "" });
      
      setTokenEmpresa(""); 
      turnstileEmpresaRef.current?.reset();
    } else {
      setFeedbackMessage({ type: 'error', text: response.message });
    }
  };

  const handleSubmitLiberal = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackMessage(null);

    if (!tokenLiberal) {
      setFeedbackMessage({ type: 'error', text: "Por favor, aguarde a verificação de segurança no formulário de Profissional Liberal." });
      return;
    }

    if (!validateCPF(formDataLiberal.cpf)) {
      setErrors({ ...errors, cpf: "CPF Inválido" });
      return;
    }
    
    setIsSubmittingLiberal(true);
    const response = await submeterParceria({
      nomeOuRazao: formDataLiberal.nome,
      documento: formDataLiberal.cpf,
      email: formDataLiberal.email,
      whatsapp: formDataLiberal.whatsapp,
      mensagem: formDataLiberal.mensagem,
      turnstileToken: tokenLiberal
    }, "Profissional Liberal");
    
    setIsSubmittingLiberal(false);
    
    if (response.success) {
      setFeedbackMessage({ type: 'success', text: response.message });
      setFormDataLiberal({ nome: "", cpf: "", whatsapp: "", email: "", mensagem: "" });
      
      setTokenLiberal(""); 
      turnstileLiberalRef.current?.reset();
    } else {
      setFeedbackMessage({ type: 'error', text: response.message });
    }
  };

  const inputStyle = "w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#10A09A] focus:ring-1 focus:ring-[#10A09A] transition-all text-slate-700 placeholder:text-slate-400";
  const errorStyle = "text-xs text-red-500 mt-1 ml-2";

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight inline-block bg-clip-text text-transparent bg-gradient-to-r from-[#10A09A] to-[#34D399] mb-4">
            Seja um parceiro
          </h2>
          <p className="text-lg text-slate-600">Envie sua mensagem, será um prazer lhe atender.</p>
        </div>

        {feedbackMessage && (
          <div className={`max-w-2xl mx-auto mb-10 p-6 rounded-2xl border text-center transition-all animate-fade-in-up ${
            feedbackMessage.type === 'success' ? "bg-[#34D399]/10 border-[#34D399] text-[#061612]" : "bg-red-50 border-red-200 text-red-700"
          }`}>
            <p className="font-bold text-lg">{feedbackMessage.text}</p>
          </div>
        )}

        <div className="flex flex-col lg:flex-row items-start justify-center gap-8 lg:gap-16">
          
          <div className="w-full lg:w-5/12 bg-white p-8 md:p-10 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40">
            <h3 className="text-3xl font-bold text-[#10A09A] text-center mb-8 tracking-tight">Empresa</h3>
            <form className="space-y-5" onSubmit={handleSubmitEmpresa}>
              <input type="text" placeholder="Razão social" className={inputStyle} value={formDataEmpresa.razao} onChange={e => setFormDataEmpresa({...formDataEmpresa, razao: e.target.value})} required />
              <input type="text" placeholder="Nome fantasia" className={inputStyle} value={formDataEmpresa.fantasia} onChange={e => setFormDataEmpresa({...formDataEmpresa, fantasia: e.target.value})} required />
              <div>
                <input 
                  type="text" 
                  placeholder="CNPJ" 
                  className={`${inputStyle} ${errors.cnpj ? 'border-red-300' : ''}`}
                  value={formDataEmpresa.cnpj}
                  onChange={(e) => {
                    setFormDataEmpresa({...formDataEmpresa, cnpj: maskCNPJ(e.target.value)});
                    setErrors({...errors, cnpj: ""});
                  }}
                  required 
                />
                {errors.cnpj && <p className={errorStyle}>{errors.cnpj}</p>}
              </div>
              <input type="email" placeholder="E-mail" className={inputStyle} value={formDataEmpresa.email} onChange={e => setFormDataEmpresa({...formDataEmpresa, email: e.target.value})} required />
              <input 
                type="tel" 
                placeholder="WhatsApp" 
                className={inputStyle}
                value={formDataEmpresa.whatsapp}
                onChange={(e) => setFormDataEmpresa({...formDataEmpresa, whatsapp: maskWhatsApp(e.target.value)})}
                required 
              />
              <textarea placeholder="Descreva aqui sua intenção de parceria" rows={4} className={`${inputStyle} resize-none`} value={formDataEmpresa.mensagem} onChange={e => setFormDataEmpresa({...formDataEmpresa, mensagem: e.target.value})} required />
              
              <div className="pt-2 min-h-[65px] flex justify-center">
                <Turnstile 
                  ref={turnstileEmpresaRef}
                  siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!} 
                  onSuccess={(t) => setTokenEmpresa(t)}
                  onExpire={() => setTokenEmpresa("")}
                  options={{ theme: 'light' }}
                />
              </div>

              <div className="pt-4 text-center">
                <button 
                  type="submit" 
                  disabled={isSubmittingEmpresa || !tokenEmpresa}
                  className={`btn-gradient px-12 py-4 rounded-full font-bold text-lg shadow-md transition-all text-white w-full ${(isSubmittingEmpresa || !tokenEmpresa) ? "opacity-70 cursor-not-allowed scale-95" : "hover:scale-105"}`}
                >
                  {isSubmittingEmpresa ? "A enviar..." : "Enviar"}
                </button>
              </div>
            </form>
          </div>

          <div className="w-full lg:w-auto flex flex-row lg:flex-col items-center justify-center py-4 lg:py-0 lg:mt-48">
            <div className="w-14 h-14 bg-slate-50 border border-slate-200 rounded-full flex items-center justify-center text-slate-500 font-bold text-xl my-4 shadow-sm">Ou</div>
          </div>

          <div className="w-full lg:w-5/12 bg-white p-8 md:p-10 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40">
            <h3 className="text-3xl font-bold text-[#10A09A] text-center mb-8 tracking-tight">Profissional Liberal</h3>
            <form className="space-y-5" onSubmit={handleSubmitLiberal}>
              <input type="text" placeholder="Nome" className={inputStyle} value={formDataLiberal.nome} onChange={e => setFormDataLiberal({...formDataLiberal, nome: e.target.value})} required />
              <input type="email" placeholder="E-mail" className={inputStyle} value={formDataLiberal.email} onChange={e => setFormDataLiberal({...formDataLiberal, email: e.target.value})} required />
              <div>
                <input 
                  type="text" 
                  placeholder="CPF" 
                  className={`${inputStyle} ${errors.cpf ? 'border-red-300' : ''}`}
                  value={formDataLiberal.cpf}
                  onChange={(e) => {
                    setFormDataLiberal({...formDataLiberal, cpf: maskCPF(e.target.value)});
                    setErrors({...errors, cpf: ""});
                  }}
                  required 
                />
                {errors.cpf && <p className={errorStyle}>{errors.cpf}</p>}
              </div>
              <input 
                type="tel" 
                placeholder="WhatsApp" 
                className={inputStyle}
                value={formDataLiberal.whatsapp}
                onChange={(e) => setFormDataLiberal({...formDataLiberal, whatsapp: maskWhatsApp(e.target.value)})}
                required 
              />
              <textarea placeholder="Descreva aqui sua intenção de parceria" rows={4} className={`${inputStyle} resize-none`} value={formDataLiberal.mensagem} onChange={e => setFormDataLiberal({...formDataLiberal, mensagem: e.target.value})} required />
              
              <div className="pt-2 min-h-[65px] flex justify-center">
                <Turnstile 
                  ref={turnstileLiberalRef}
                  siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!} 
                  onSuccess={(t) => setTokenLiberal(t)}
                  onExpire={() => setTokenLiberal("")}
                  options={{ theme: 'light' }}
                />
              </div>

              <div className="pt-4 text-center">
                <button 
                  type="submit" 
                  disabled={isSubmittingLiberal || !tokenLiberal}
                  className={`btn-gradient px-12 py-4 rounded-full font-bold text-lg shadow-md transition-all text-white w-full ${(isSubmittingLiberal || !tokenLiberal) ? "opacity-70 cursor-not-allowed scale-95" : "hover:scale-105"}`}
                >
                  {isSubmittingLiberal ? "A enviar..." : "Enviar"}
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}