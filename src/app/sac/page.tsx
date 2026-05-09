import SacHero from "@/components/sections/sac/SacHero";
import SacConteudo from "@/components/sections/sac/SacConteudo";

export const metadata = {
  title: "SAC | Divinità & Green Innovation",
  description: "Serviço de Atendimento ao Consumidor. Fale com nossos técnicos, envie sugestões, dúvidas ou solicite assistência técnica para sua cadeira Divinità.",
};

export default function SacPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <SacHero />
      <SacConteudo />
    </main>
  );
}