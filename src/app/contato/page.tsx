import ContatoHero from "@/components/sections/contato/ContatoHero";
import ContatoInfo from "@/components/sections/contato/ContatoInfo";
import ContatoFormMap from "@/components/sections/contato/ContatoFormMap";

export const metadata = {
  title: "Contato | Divinità & Green Innovation",
  description: "Entre em contato conosco, visite nosso endereço em São João do Sul ou envie uma mensagem.",
};

export default function ContatoPage() {
  return (
    <main className="min-h-screen bg-white">
      <ContatoHero />
      <ContatoInfo />
      <ContatoFormMap />
    </main>
  );
}