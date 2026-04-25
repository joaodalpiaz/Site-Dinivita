"use client"; // Necessário para usar hooks como useState

import { useState } from "react";

export default function ParceiroForms() {
  // Estados para os formulários
  const [formDataEmpresa, setFormDataEmpresa] = useState({ cnpj: "", whatsapp: "", email: "" });
  const [formDataLiberal, setFormDataLiberal] = useState({ cpf: "", whatsapp: "", email: "" });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // --- FUNÇÕES DE MÁSCARA ---
  const maskCPF = (value: string) => {
    return value
      .replace(/\D/g, "")
      .replace(/(\={11}).*/, "$1") // Limite de 11 dígitos
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2")
      .substring(0, 14);
  };

  const maskCNPJ = (value: string) => {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{2})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$3")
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

  // --- FÓRMULAS DE VALIDAÇÃO ---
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

  const inputStyle = "w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#10A09A] focus:ring-1 focus:ring-[#10A09A] transition-all text-slate-700 placeholder:text-slate-400";
  const errorStyle = "text-xs text-red-500 mt-1 ml-2";

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight inline-block bg-clip-text text-transparent bg-gradient-to-r from-[#10A09A] to-[#34D399] mb-4">
            Seja um parceiro
          </h2>
          <p className="text-lg text-slate-600">Envie sua mensagem, será um prazer lhe atender.</p>
        </div>

        <div className="flex flex-col lg:flex-row items-start justify-center gap-8 lg:gap-16">
          
          {/* Formulário: Empresa */}
          <div className="w-full lg:w-5/12 bg-white p-8 md:p-10 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40">
            <h3 className="text-3xl font-bold text-[#10A09A] text-center mb-8 tracking-tight">Empresa</h3>
            <form className="space-y-5" onSubmit={(e) => {
              e.preventDefault();
              if(!validateCNPJ(formDataEmpresa.cnpj)) setErrors({...errors, cnpj: "CNPJ Inválido"});
              else alert("Enviando proposta de Empresa...");
            }}>
              <input type="text" placeholder="Razão social" className={inputStyle} required />
              <input type="text" placeholder="Nome fantasia" className={inputStyle} required />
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
              <input type="email" placeholder="E-mail" className={inputStyle} required />
              <input 
                type="tel" 
                placeholder="WhatsApp" 
                className={inputStyle}
                value={formDataEmpresa.whatsapp}
                onChange={(e) => setFormDataEmpresa({...formDataEmpresa, whatsapp: maskWhatsApp(e.target.value)})}
                required 
              />
              <textarea placeholder="Descreva aqui sua intenção de parceria" rows={4} className={`${inputStyle} resize-none`} required />
              <div className="pt-4 text-center">
                <button type="submit" className="btn-gradient px-12 py-4 rounded-full font-bold text-lg shadow-md transition-all hover:scale-105 text-white w-full">
                  Enviar
                </button>
              </div>
            </form>
          </div>

          <div className="w-full lg:w-auto flex flex-row lg:flex-col items-center justify-center py-4 lg:py-0 lg:mt-48">
            <div className="w-14 h-14 bg-slate-50 border border-slate-200 rounded-full flex items-center justify-center text-slate-500 font-bold text-xl my-4">Ou</div>
          </div>

          {/* Formulário: Profissional Liberal */}
          <div className="w-full lg:w-5/12 bg-white p-8 md:p-10 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40">
            <h3 className="text-3xl font-bold text-[#10A09A] text-center mb-8 tracking-tight">Profissional Liberal</h3>
            <form className="space-y-5" onSubmit={(e) => {
              e.preventDefault();
              if(!validateCPF(formDataLiberal.cpf)) setErrors({...errors, cpf: "CPF Inválido"});
              else alert("Enviando proposta de Profissional...");
            }}>
              <input type="text" placeholder="Nome" className={inputStyle} required />
              <input type="email" placeholder="E-mail" className={inputStyle} required />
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
              <textarea placeholder="Descreva aqui sua intenção de parceria" rows={4} className={`${inputStyle} resize-none`} required />
              <div className="pt-4 text-center">
                <button type="submit" className="btn-gradient px-12 py-4 rounded-full font-bold text-lg shadow-md transition-all hover:scale-105 text-white w-full">
                  Enviar
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}