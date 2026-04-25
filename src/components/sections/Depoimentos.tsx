export default function Depoimentos() {
  const reviews = [
    {
      name: "Wellinton strada",
      meta: "10 avaliações",
      text: "Quero agradecer à Green Innovation pelo atendimento excepcional e pela atenção dedicada em cada detalhe. É inspirador ver uma empresa que alia inovação, empatia e compromisso real com o cliente...",
      avatar: "WS"
    },
    {
      name: "Nei André Lunkes",
      meta: "Local Guide · 46 avaliações",
      text: "Comprei minha segunda cadeira de rodas motorizada Divinità. A entrega é muito rápida. Pós-venda excelente. É uma cadeira que facilita minha vida e das pessoas que me auxiliam, serve em qualquer porta-malas.",
      avatar: "NA"
    },
    {
      name: "Marcela Merces",
      meta: "1 avaliação",
      text: "Cadeira de alta qualidade, que aguenta rodar muito, inclusive nas ruas. E o maior diferencial para mim é o conforto, é super confortável. E com um pós vendas que funciona por manter o ótimo atendimento.",
      avatar: "MM"
    }
  ];

  return (
    // Fundo branco para manter a consistência luminosa do site
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* PARTE 1: Histórias que Inspiram (Vídeos) */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-bold tracking-widest uppercase text-xs mb-3 block">
            Histórias Reais
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-text-dark tracking-tighter mb-4">
            A <span className="text-gradient-green">Divinità</span> muda vidas
          </h2>
          <p className="text-xl text-text-base/80 font-light leading-relaxed">
            Veja como nossa tecnologia está devolvendo a liberdade e a autonomia para milhares de brasileiros.
          </p>
        </div>

        {/* Grid de Vídeos - 2 colunas no desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <div className="aspect-video rounded-3xl overflow-hidden shadow-lg border border-slate-100 group">
            <iframe
              src="https://www.youtube.com/embed/QwaYPeuoNJU?rel=0"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              allowFullScreen
              title="Depoimento 1"
            ></iframe>
          </div>
          <div className="aspect-video rounded-3xl overflow-hidden shadow-lg border border-slate-100 group">
            <iframe
              src="https://www.youtube.com/embed/fvigR65gvgI?rel=0"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              allowFullScreen
              title="Depoimento 2"
            ></iframe>
          </div>
        </div>


        {/* PARTE 2: Avaliações do Google */}
        <div className="pt-16 border-t border-slate-100">
          <div className="flex flex-col items-center text-center md:flex-row md:items-end md:text-left md:justify-between mb-10 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#061612] tracking-tighter mb-2">
                Avaliações de Clientes
              </h2>
              
              {/* Contêiner das estrelas - justify-center no mobile, justify-start no PC */}
              <div className="flex items-center justify-center md:justify-start gap-2 text-yellow-400">
                <div className="flex">
                  {/* Seus ícones de estrela aqui */}
                  ★★★★★
                </div>
                <span className="text-slate-600 text-sm font-medium">Nota 4.6 no Google</span>
              </div>
            </div>
            
            <a 
              href="https://www.google.com/search?q=green+innovation&rlz=1C1ONGR_enBR1150BR1150&oq=green+innovation&gs_lcrp=EgZjaHJvbWUyCQgAEEUYORiABDIHCAEQABiABDIQCAIQLhivARjHARiABBiOBTIICAMQABgWGB4yCAgEEAAYFhgeMgYIBRBFGD0yBggGEEUYPTIGCAcQRRg90gEINDQ3MmowajeoAgCwAgA&sourceid=chrome&ie=UTF-8#lrd=0x9522137738572199:0x9808acd4d2fe0e1,1,,,," 
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#10A09A] font-bold flex items-center gap-2 hover:text-[#061612] transition-colors mt-4 md:mt-0"
            >
              Ver mais depoimentos <span className="text-xl">→</span>
            </a>
          </div>

          {/* Grid de Reviews */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <div 
                key={index}
                className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-4 mb-6">
                  {/* Avatar Simulado com as Iniciais */}
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-lg">
                    {review.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-text-dark">{review.name}</h4>
                    <span className="text-xs text-text-base/70">{review.meta}</span>
                  </div>
                </div>
                <div className="text-amber-400 text-sm mb-3">★★★★★</div>
                <p className="text-text-base font-light leading-relaxed">
                  "{review.text}"
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}