import CompanhiasHero from "@/components/sections/companhias/CompanhiasHero";
import CompanhiasGrid from "@/components/sections/companhias/CompanhiasGrid";

export const metadata = {
  title: "Companhias Aéreas | Divinità & Green Innovation",
  description: "Confira a lista de companhias aéreas aprovadas para o transporte da cadeira Divinità com bateria de lítio.",
};

export default function CompanhiasAereasPage() {
  return (
    <main className="min-h-screen bg-white">
      <CompanhiasHero />
      <CompanhiasGrid />
    </main>
  );
}