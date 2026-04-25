import SobreHero from "../../components/sections/sobre/SobreHero"
import SobreHistoria from "../../components/sections/sobre/SobreHistoria";
import SobreCultura from "../../components/sections/sobre/SobreCultura";

export const metadata = {
  title: "Sobre Nós | Divinità & Green Innovation",
  description: "Conheça a história da Green Innovation e Divinità...",
};

export default function SobrePage() {
  return (
    <main className="min-h-screen bg-white">
      <SobreHero />
      <SobreHistoria />
      <SobreCultura />
    </main>
  );
}