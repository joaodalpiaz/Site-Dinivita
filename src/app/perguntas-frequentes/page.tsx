import FaqHero from "@/components/sections/faq/FaqHero";
import FaqAccordion from "@/components/sections/faq/FaqAccordion";

export const metadata = {
  title: "Perguntas Frequentes | Divinità & Green Innovation",
  description: "Tire suas dúvidas sobre autonomia, garantia, benefícios e muito mais sobre a cadeira Divinità.",
};

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <FaqHero />
      <FaqAccordion />
    </main>
  );
}