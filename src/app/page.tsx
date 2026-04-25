// src/app/page.tsx
import Configuracoes from "../components/sections/Configuracoes";
import Depoimentos from "../components/sections/Depoimentos";
import Diferenciais from "../components/sections/Diferenciais";
import Distribuidor from "../components/sections/Distribuidor";
import Facilidades from "../components/sections/Facilidades";
import Hero from "../components/sections/Hero";
import Videos from "../components/sections/Videos";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#032612] overflow-x-hidden">
      <Hero />
      <Diferenciais />
      <Configuracoes />
      <Facilidades />
      <Depoimentos />
      <Distribuidor />
    </main>
  );
}