"use client";

export default function Footer() {
  return (
    <footer className="bg-[#032612] text-white pt-20 pb-10 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Grid Principal do Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* COLUNA 1: Financiamento e Consórcio */}
          <div className="lg:col-span-2 space-y-10">
            <div>
              <h3 className="text-[#34D399] font-bold text-xl mb-4">Financiamento</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4 max-w-lg">
                Conheça ótimas opções de financiamento através de algumas das
                instituições mais renomadas do mercado com juros a partir de 0,6%
                em até 60x sem valor de entrada. Pode ser feito em seu nome ou em
                nome de terceiros também, para você viver sem limites.
              </p>
              <a href="https://api.whatsapp.com/send?phone=5511970973613" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[#34D399] text-sm font-semibold hover:underline transition-all">
                Entre em contato conosco e saiba mais.
              </a>
            </div>

            <div>
              <h3 className="text-[#34D399] font-bold text-xl mb-4">Consórcio sem juros em até 90x</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-2 max-w-lg">
                Com o consórcio Green você pode adquirir a Divinità e sua linha
                completa de kits e acessórios com condições mais que especiais, sem
                taxa de juros (somente taxa de administração) com cartas já
                contempladas, ao realizar pagamento da primeira parcela já pode
                receber seu pedido!
              </p>
              <p className="text-xs text-slate-500 mt-4">Sujeito à analise de crédito.</p>
            </div>
          </div>

          {/* COLUNA 2: Links */}
          <div className="space-y-10">
            <div>
              <h3 className="text-[#34D399] font-bold text-xl mb-4">Link dos Bancos</h3>
              <ul className="space-y-3 text-slate-300 text-sm">
                <li><a href="https://www.bb.com.br/site/campanhas/contas/conta-corrente-bb/?gclid=CjwKCAjwge2iBhBBEiwAfXDBR2ZY_nKUDEWI379TMn61Sia2Ndxysf98dpVRVJp1M03NTNzCHRC3OxoCZoYQAvD_BwE" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-[#34D399] transition-colors">Banco do Brasil</a></li>
                <li><a href="https://banco.bradesco/html/classic/index.shtm" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-[#34D399] transition-colors">Bradesco</a></li>
                <li><a href="https://www.banrisul.com.br/bob/site/link/home.html" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-[#34D399] transition-colors">Banrisul</a></li>
                <li><a className="hover:text-[#34D399] transition-colors">Crédito consignado</a></li>
                <li><a href="https://api.whatsapp.com/send?phone=5511970973613" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-[#34D399] transition-colors">Consórcio</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-[#34D399] font-bold text-xl mb-4">Link Úteis</h3>
              <ul className="space-y-3 text-slate-300 text-sm">
                <li><a href="#" className="hover:text-[#34D399] transition-colors">Perguntas e Respostas</a></li>
                <li><a href="#" className="hover:text-[#34D399] transition-colors">Noticias</a></li>
                <li><a href="#" className="hover:text-[#34D399] transition-colors">SAC</a></li>
              </ul>
            </div>
          </div>

          {/* COLUNA 3: Contatos e Localização */}
          <div className="space-y-10">
            {/* Localização */}
            <div>
              <h3 className="text-[#34D399] font-bold text-xl mb-4">Localização</h3>
              <div className="flex items-start gap-3 text-slate-300 text-sm">
                {/* SVG MapPin */}
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#34D399] shrink-0 mt-0.5">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                <p>R. Anselmo Borba, 622 - São João do Sul, SC</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {/* Telefone */}
              <div>
                <h3 className="text-[#34D399] font-bold text-xl mb-4">Telefone</h3>
                <div className="flex items-center gap-3 text-slate-300 text-sm mb-4">
                  {/* SVG Phone */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#34D399]">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                  <p>+55 11 97097-3613</p>
                </div>
                
                {/* Redes Sociais */}
                <div className="flex gap-4">
                  <a href="https://api.whatsapp.com/send?phone=5511970973613" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-slate-300 hover:text-[#34D399] transition-colors">
                    {/* SVG WhatsApp Oficial */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12.031 0C5.393 0 0 5.394 0 12.031c0 2.122.551 4.195 1.6 6.015L.174 24l6.104-1.6c1.764.957 3.754 1.464 5.753 1.464 6.637 0 12.03-5.393 12.03-12.03S18.668 0 12.031 0zm-.005 21.758c-1.786 0-3.535-.48-5.074-1.39l-.364-.216-3.774.989.998-3.679-.237-.377a9.883 9.883 0 0 1-1.516-5.31c0-5.462 4.444-9.907 9.907-9.907 2.645 0 5.132 1.031 7.001 2.902 1.868 1.872 2.898 4.363 2.898 7.009 0 5.464-4.444 9.909-9.84 9.909zm5.408-7.393c-.296-.148-1.753-.865-2.025-.964-.271-.099-.47-.148-.667.148-.198.296-.767.964-.94 1.162-.172.198-.346.222-.642.074-.296-.148-1.252-.462-2.387-1.474-.881-.786-1.477-1.758-1.65-2.056-.172-.296-.018-.456.13-.604.133-.133.296-.346.444-.52.148-.173.197-.296.296-.494.099-.198.05-.37-.024-.519-.074-.148-.667-1.609-.914-2.202-.24-.582-.485-.504-.667-.513-.172-.008-.37-.01-.568-.01-.198 0-.52.074-.792.37-.271.296-1.038 1.014-1.038 2.473 0 1.459 1.063 2.868 1.211 3.066.148.198 2.091 3.193 5.066 4.478.707.306 1.259.489 1.691.625.71.226 1.358.194 1.868.117.57-.085 1.753-.717 2.001-1.41.248-.693.248-1.288.172-1.41-.074-.124-.271-.198-.568-.346z"/>
                    </svg>
                  </a>

                  <a href="https://www.instagram.com/cadeiraderodasdivinita/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-slate-300 hover:text-[#34D399] transition-colors">
                    {/* SVG Instagram */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                    </svg>
                  </a>

                  <a href="https://www.youtube.com/@GreenInnovation" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-slate-300 hover:text-[#34D399] transition-colors">
                    {/* SVG Youtube */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>
                    </svg>
                  </a>
                </div>
              </div>

              {/* E-mail */}
              <div>
                <h3 className="text-[#34D399] font-bold text-xl mb-4">E-mail</h3>
                <div className="flex items-center gap-3 text-slate-300 text-sm break-all">
                  {/* SVG Mail */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#34D399] shrink-0">
                    <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                  </svg>
                  <a href="mailto:comercial@cadeiraderodasleve.com.br" className="hover:text-[#34D399] transition-colors">
                    comercial@cadeiraderodasleve.com.br
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Direitos Autorais */}
        <div className="pt-8 border-t border-white/5 text-center flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs">
          <p>© {new Date().getFullYear()} Green Innovation. Todos os direitos reservados.</p>
          <p>Feito para garantir sua autonomia.</p>
        </div>

      </div>
    </footer>
  );
}