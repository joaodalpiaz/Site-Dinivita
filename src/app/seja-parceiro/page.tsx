import ParceiroHero from "../../components/sections/parceiros/ParceiroHero";
import ParceiroForms from "../../components/sections/parceiros/ParceiroForms";

export const metadata = {
  title: "Seja Parceiro | Divinità & Green Innovation",
  description: "Expanda seus negócios. Envie sua mensagem e seja um parceiro comercial da Green Innovation.",
};

export default function ParceiroPage() {
  return (
    <main className="min-h-screen bg-white">
      <ParceiroHero />
      <ParceiroForms />
    </main>
  );
}