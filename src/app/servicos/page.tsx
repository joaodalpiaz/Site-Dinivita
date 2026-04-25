import ServicosHero from "../../components/sections/servicos/ServicosHero"
import ServicosLista from "../../components/sections/servicos/ServicosLista";
import ServicosIntro from "../../components/sections/servicos/ServicosIntro";

export const metadata = {
  title: "Sobre Nós | Divinità & Green Innovation",
  description: "Conheça a história da Green Innovation e Divinità...",
};

export default function SobrePage() {
  return (
    <main className="min-h-screen bg-white">
      <ServicosHero />
      <ServicosIntro />
      <ServicosLista />
    </main>
  );
}