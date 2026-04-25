import Image from "next/image";

export default function SobreHistoria() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Bloco 1: A Origem */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl font-bold text-[#061612] mb-6 tracking-tight">
              Como o próprio nome diz: <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#10A09A] to-[#34D399]">Inovação Verde</span>
            </h2>
            <div className="space-y-6 text-slate-600 leading-relaxed text-lg text-justify lg:text-left">
              <p>
                A empresa surgiu inicialmente com a pesquisa & desenvolvimento focada no armazenamento de energia elétrica ecologicamente correta <a href="https://www.greenbattgraphene.com" target="_blank" rel="noopener noreferrer" className="text-[#10A09A] underline hover:text-[#061612] transition-colors">www.greenbattgraphene.com</a>. Com mais de uma década de experiência nesta área a empresa acumulou vasta experiência na produção de células e pacotes de bateria para veículos elétricos inovadores.
              </p>
              <p>
                Foi justamente com o desenvolvimento de baterias mais seguras e duráveis, que <strong className="text-[#061612] font-semibold">surgiu pela necessidade e vivência de um diretor da empresa que tem 2 irmãs cadeirantes</strong> a possibilidade de aplicar este conhecimento a cadeira de rodas Divinità e Kit Divinità Cross.
              </p>
            </div>
          </div>
          <div className="order-1 lg:order-2 relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
            <Image src="/images/sobre-familia.JPG" alt="Família Divinità" fill className="object-cover" />
          </div>
        </div>

        {/* Bloco 2: Destaque DIVINITÀ */}
        <div className="bg-slate-50 rounded-3xl p-8 md:p-12 border border-slate-100 shadow-sm">
          <div className="mb-6">
            {/* O efeito de gradiente adicionado aqui no título da Divinità */}
            <h2 className="text-xl md:text-2xl font-extrabold uppercase tracking-wider inline-block border-b-2 border-[#10A09A] pb-2 bg-clip-text text-transparent bg-gradient-to-r from-[#10A09A] to-[#34D399]">
              Divinità
            </h2>
          </div>
          <p className="text-slate-600 leading-relaxed text-lg">
            A Divinità se tornou referência e objeto de desejo em todo mundo, graças a todos os seus requisitos exclusivos. Isso também proporcionou a Diva das cadeiras, participações em Novelas Globais, clips e vídeos com milhares de visualizações em diversas redes sociais.
          </p>
        </div>

        {/* Bloco 3: Aquisições e Tecnologia */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
            <Image src="/images/sobre-divinita.png" alt="Cadeira Divinità em destaque" fill className="object-cover" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-[#061612] mb-6 tracking-tight">
              Soluções Completas em <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#10A09A] to-[#34D399]">Mobilidade</span>
            </h2>
            <div className="space-y-6 text-slate-600 leading-relaxed text-lg text-justify lg:text-left">
              <p>
                Recentemente a empresa adquiriu duas outras empresas, Golden Motor Brasil (especializada em motores e controladores) e WM Mobility empresa especializada em projetos de veículos elétricos. Estas empresas por sua vez agregaram conhecimentos que permitiram a Green Innovation se estabelecer como uma empresa de soluções completas no setor de mobilidade elétrica.
              </p>
              <p>
                Sendo o primeiro projeto automobilístico próprio o veículo Stima: <a href="https://www.stima3.com.br" target="_blank" rel="noopener noreferrer" className="text-[#10A09A] underline hover:text-[#061612] transition-colors">www.stima3.com.br</a>.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}