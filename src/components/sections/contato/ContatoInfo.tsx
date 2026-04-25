import { MapPin, Phone, Mail } from "lucide-react";

export default function ContatoInfo() {
  // Lista de informações, agora com propriedade "link"
  const infos = [
    {
      icon: <MapPin size={32} />,
      title: "Endereço",
      line1: "R. Anselmo Borba, 622",
      line2: "São João do Sul, SC",
      // Opcional: Clicar no endereço também abre o Google Maps
      link: "https://www.google.com/maps/place/Green+Innovation+-+Mobilidade+Pessoal+-+Cadeiras+de+Rodas+Motorizadas+Divinita+-+S%C3%A3o+Jo%C3%A3o+do+Sul-SC/@-29.226403,-49.806244,17.25z/data=!4m6!3m5!1s0x9522137738572199:0x9808acd4d2fe0e1!8m2!3d-29.226193!4d-49.8055611!16s%2Fg%2F11h8ch9jyq?entry=ttu&g_ep=EgoyMDI2MDQyMC4wIKXMDSoASAFQAw%3D%3D",
      target: "_blank"
    },
    {
      icon: <Phone size={32} />,
      title: "WhatsApp",
      line1: "+55 (11) 970797-3613",
      line2: "Atendimento em horário comercial",
      // Link direto para o WhatsApp
      link: "https://wa.me/5511970973613",
      target: "_blank"
    },
    {
      icon: <Mail size={32} />,
      title: "E-mail",
      line1: "comercialgreeninnovation",
      line2: "@outlook.com",
      // Link "mailto" que abre automaticamente o app de e-mail do usuário
      link: "mailto:comercialgreeninnovation@outlook.com",
      target: "_self"
    }
  ];

  return (
    <section className="py-16 bg-white relative z-20 -mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {infos.map((info, index) => (
            <a 
              key={index}
              href={info.link}
              target={info.target}
              rel={info.target === "_blank" ? "noopener noreferrer" : undefined}
              className="group bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col items-center text-center transform hover:-translate-y-2 hover:border-[#10A09A]/30 transition-all duration-300 cursor-pointer h-full"
            >
              {/* O ícone inverte de cor ao passar o mouse para indicar que é clicável */}
              <div className="w-16 h-16 bg-[#10A09A]/10 rounded-full flex items-center justify-center text-[#10A09A] mb-6 group-hover:scale-110 group-hover:bg-[#10A09A] group-hover:text-white transition-all duration-300">
                {info.icon}
              </div>
              <h3 className="text-xl font-bold text-[#061612] mb-3 group-hover:text-[#10A09A] transition-colors">{info.title}</h3>
              <p className="text-slate-600 font-medium">{info.line1}</p>
              <p className="text-slate-500 text-sm mt-1">{info.line2}</p>
            </a>
          ))}

        </div>
      </div>
    </section>
  );
}