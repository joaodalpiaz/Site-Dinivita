import Link from "next/link";
import { LifeBuoy, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center bg-[#061612] overflow-hidden px-4">
      
      {/* Efeitos de luz de fundo (Idênticos aos do seu Hero para manter a identidade) */}
      <div className="absolute top-[15%] left-[10%] w-[400px] h-[400px] bg-[#10A09A]/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[10%] right-[10%] w-[300px] h-[300px] bg-[#34D399]/15 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="relative z-10 text-center flex flex-col items-center mt-[-10vh]">
        
        {/* Título 404 Estilizado (4 [Roda] 4) */}
        <h1 className="flex items-center gap-2 text-8xl md:text-[150px] font-extrabold tracking-tighter leading-none mb-6 drop-shadow-2xl">
          {/* Número 4 */}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D399] to-[#10A09A]">
            4
          </span>
          
          {/* Ícone da Roda (LifeBuoy parece uma roda de cadeira de rodas raiada) */}
          <span className="text-[#34D399] animate-[spin_10s_linear_infinite]">
            <LifeBuoy size={110} strokeWidth={1.5} className="md:w-[130px] md:h-[130px]" />
          </span>

          {/* Número 4 */}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D399] to-[#10A09A]">
            4
          </span>
        </h1>
        
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight drop-shadow-md">
          Caminho não encontrado
        </h2>
        
        <p className="text-lg text-slate-400 max-w-md mx-auto mb-12 leading-relaxed">
          A página que você está procurando pode ter sido removida ou está temporariamente indisponível.
        </p>

        {/* Botão de Retorno (Estilo btn-gradient idêntico aos outros) */}
        <Link 
          href="/"
          // Aplicando a classe 'btn-gradient' e o estilo de botão padrão do projeto
          className="btn-gradient flex items-center gap-3 px-10 py-4 rounded-full font-bold text-lg text-white shadow-xl shadow-[#10A09A]/20 transition-all hover:scale-105 active:scale-95 uppercase tracking-wider"
        >
          <Home size={20} />
          Voltar para o Início
        </Link>
      </div>
    </main>
  );
}