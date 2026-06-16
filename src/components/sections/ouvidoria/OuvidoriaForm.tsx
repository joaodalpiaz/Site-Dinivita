'use client'

import { useState, useRef } from 'react';
import { enviarOuvidoria } from '@/actions/ouvidoria';
import { Turnstile, TurnstileInstance } from '@marsidev/react-turnstile';

export function OuvidoriaForm() {
  const [carregando, setCarregando] = useState(false);
  const [mensagemSucesso, setMensagemSucesso] = useState<{ protocolo: string } | null>(null);
  const [mensagemErro, setMensagemErro] = useState<string | null>(null);
  
  const [telefone, setTelefone] = useState("");
  
  const [turnstileToken, setTurnstileToken] = useState<string>("");

  const turnstileRef = useRef<TurnstileInstance>(null);

  const maskWhatsApp = (value: string) => {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{5})(\d{4})$/, "$1-$2")
      .substring(0, 15);
  };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!turnstileToken) {
      setMensagemErro("Por favor, aguarde a verificação de segurança.");
      return;
    }

    setCarregando(true);
    setMensagemErro(null);
    setMensagemSucesso(null);

    const formData = new FormData(event.currentTarget);
    formData.append("turnstileToken", turnstileToken);

    const resultado = await enviarOuvidoria(formData);

    if (resultado.sucesso && resultado.protocolo) {
      setMensagemSucesso({ protocolo: resultado.protocolo });
      (event.target as HTMLFormElement).reset();
      setTelefone("");
      
      setTurnstileToken(""); 
      
      turnstileRef.current?.reset();
    } else {
      setMensagemErro(resultado.erro || 'Erro ao enviar manifestação.');
    }

    setCarregando(false);
  }

  const inputStyle = "w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#10A09A] focus:ring-1 focus:ring-[#10A09A] transition-all text-slate-700 placeholder:text-slate-400";

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {mensagemSucesso && (
          <div className="max-w-2xl mx-auto mb-10 p-6 rounded-2xl border text-center transition-all animate-fade-in-up bg-[#34D399]/10 border-[#34D399] text-[#061612]">
            <p className="font-bold text-lg">Manifestação enviada com sucesso!</p>
            <p className="text-[#10A09A] mt-1">Protocolo: <strong>{mensagemSucesso.protocolo}</strong></p>
            <p className="text-sm mt-2 opacity-80">A nossa equipe analisará a sua solicitação e retornará o mais breve possível.</p>
          </div>
        )}

        {mensagemErro && (
          <div className="max-w-2xl mx-auto mb-10 p-6 rounded-2xl border text-center transition-all animate-fade-in-up bg-red-50 border-red-200 text-red-700">
            <p className="font-bold text-lg">{mensagemErro}</p>
          </div>
        )}

        <div className="flex flex-col lg:flex-row items-start justify-center gap-8 lg:gap-16">
          
          <div className="w-full lg:w-5/12 space-y-8">
            <div className="text-left mb-8">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight inline-block bg-clip-text text-transparent bg-gradient-to-r from-[#10A09A] to-[#34D399] mb-4">
                Como podemos ajudar?
              </h2>
              <p className="text-lg text-slate-600">Preencha o formulário para registrar sua manifestação. Valorizamos a sua opinião.</p>
            </div>

            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 shadow-sm">
              <h3 className="text-xl font-bold text-[#10A09A] mb-4">Quando utilizar?</h3>
              <ul className="space-y-3">
                {['Registrar uma reclamação.', 'Enviar uma sugestão de melhoria.', 'Registrar um elogio.', 'Reportar alguma situação específica.','Realizar uma denúncia.', 'Solicitar informações adicionais.'].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-[#34D399] mr-3 font-bold">✓</span>
                    <span className="text-slate-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 shadow-sm">
              <h3 className="text-xl font-bold text-[#10A09A] mb-3">Prazo de retorno</h3>
              <p className="text-slate-600">
                Após o envio da manifestação, a nossa equipe analisará a sua solicitação e retornará o mais breve possível.
              </p>
            </div>
          </div>

          <div className="w-full lg:w-7/12 bg-white p-8 md:p-10 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40">
            <h3 className="text-3xl font-bold text-[#10A09A] text-center mb-8 tracking-tight">Nova Manifestação</h3>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <input type="text" id="nome" name="nome" placeholder="Nome Completo *" required className={inputStyle} />
                <input type="email" id="email" name="email" placeholder="E-mail *" required className={inputStyle} />
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <input 
                  type="tel" 
                  id="telefone" 
                  name="telefone" 
                  placeholder="WhatsApp *" 
                  value={telefone}
                  onChange={(e) => setTelefone(maskWhatsApp(e.target.value))}
                  required 
                  className={inputStyle} 
                />
                
                <select id="tipo" name="tipo" required defaultValue="" className={`${inputStyle} appearance-none cursor-pointer bg-white`}>
                  <option value="" disabled hidden>Tipo de Manifestação *</option>
                  <option value="Reclamação">Reclamação</option>
                  <option value="Sugestão">Sugestão</option>
                  <option value="Elogio">Elogio</option>
                  <option value="Solicitação">Solicitação</option>
                  <option value="Denúncia">Denúncia</option>
                  <option value="Outros">Outros</option>
                </select>
              </div>

              <input type="text" id="assunto" name="assunto" placeholder="Assunto *" required className={inputStyle} />
              
              <textarea id="mensagem" name="mensagem" placeholder="Descreva aqui sua manifestação *" required rows={5} className={`${inputStyle} resize-none`}></textarea>
              
              <div className="flex items-start space-x-3 pt-2">
                <input type="checkbox" id="lgpd" name="lgpd" required className="mt-1 h-5 w-5 text-[#10A09A] border-slate-300 rounded focus:ring-[#10A09A] cursor-pointer" />
                <label htmlFor="lgpd" className="text-sm text-slate-600 cursor-pointer">
                  Concordo com o tratamento dos dados informados para análise e resposta da minha manifestação, conforme a Política de Privacidade. *
                </label>
              </div>
              
              <div className="pt-4 flex flex-col items-center justify-center min-h-[65px]">
                <Turnstile 
                  ref={turnstileRef}
                  siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!} 
                  onSuccess={(token) => setTurnstileToken(token)}
                  onExpire={() => setTurnstileToken("")}
                  options={{ theme: 'light' }}
                />
              </div>

              <div className="pt-6 text-center">
                <button 
                  type="submit" 
                  disabled={carregando || !turnstileToken}
                  className={`btn-gradient px-12 py-4 rounded-full font-bold text-lg shadow-md transition-all text-white w-full md:w-auto min-w-[250px] ${(carregando || !turnstileToken) ? "opacity-70 cursor-not-allowed scale-95" : "hover:scale-105"}`}
                >
                  {carregando ? "A enviar..." : "Enviar Manifestação"}
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}