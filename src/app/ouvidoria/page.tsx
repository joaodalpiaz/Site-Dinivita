import { OuvidoriaHero } from "@/components/sections/ouvidoria/OuvidoriaHero";
import { OuvidoriaForm } from '@/components/sections/ouvidoria/OuvidoriaForm';

export const metadata = {
  title: 'Ouvidoria | Cadeira de Rodas Leve',
  description: 'Canal de comunicação dedicado ao recebimento de manifestações, sugestões, elogios e reclamações.',
};

export default function OuvidoriaPage() {
  return (
    <main className="w-full">
      <OuvidoriaHero />
      <OuvidoriaForm />
    </main>
  );
}