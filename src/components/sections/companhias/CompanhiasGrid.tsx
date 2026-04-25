import Image from "next/image";

export default function CompanhiasGrid() {
  const companhias = [
    { name: "Azul", logo: "/images/airlines/azul.svg", link: "https://www.voeazul.com.br/home/br/pt/home" },
    { name: "LATAM", logo: "/images/airlines/latam.svg", link: "https://www.latamairlines.com/br/pt" },
    { name: "GOL", logo: "/images/airlines/gol.png", link: "https://www.voegol.com.br/nh/" },
    { name: "American Airlines", logo: "/images/airlines/american.png", link: "https://www.aa.com/i18n/travel-info/baggage/restricted-items.jsp#batteries" },
    { name: "Delta", logo: "/images/airlines/delta.png", link: "https://pt.delta.com/" },
    { name: "United", logo: "/images/airlines/united.png", link: "https://www.united.com/pt/br/fly/travel/accessibility-and-assistance/wheelchair-assistance.html" },
    { name: "Emirates", logo: "/images/airlines/emirates.png", link: "https://www.emirates.com/english/before-you-fly/travel/dangerous-goods-policy/" },
    { name: "Qatar Airways", logo: "/images/airlines/qatar.png", link: "https://www.qatarairways.com/en/homepage.html" },
    { name: "Air France", logo: "/images/airlines/airfrance.png", link: "https://wwws.airfrance.us/information/passagers/acheter-billet-avion-pmr-autres-handicaps/pmr-handicap-moteur" },
    { name: "Lufthansa", logo: "/images/airlines/lufthansa.png", link: "https://www.lufthansa.com/us/en/wheelchair-batteries" },
    { name: "British Airways", logo: "/images/airlines/british.png", link: "https://www.britishairways.com/content/en/us/information/disability-assistance/assistance-available" },
    { name: "Air Canada", logo: "/images/airlines/aircanada.png", link: "https://www.aircanada.com/us/en/aco/home/plan/accessibility.html#/mobility-tab" },
    { name: "Southwest", logo: "/images/airlines/southwest.png", link: "https://support.southwest.com/helpcenter/s/pathway/a1F5G00000cLOqhUAG/disabilityrelated-accommodations" },
    { name: "jetBlue", logo: "/images/airlines/jetblue.png", link: "https://www.jetblue.com/at-the-airport/accessibility-assistance/mobility-assistance" },
    { name: "Alaska Airlines", logo: "/images/airlines/alaska.png", link: "https://www.alaskaair.com/content/travel-info/accessible-services/specialservices-wheelchair" },
    { name: "Frontier Airways", logo: "/images/airlines/frontier.png", link: "https://www.flyfrontier.com/travel/travel-info/special-services/" },
    { name: "WestJet", logo: "/images/airlines/westjet.png", link: "https://www.westjet.com/en-us/accessible-travel/wheelchair-mobility-aids#batteries" },
    { name: "Aer Lingus", logo: "/images/airlines/aerlingus.png", link: "https://www.aerlingus.com/prepare/bags/restricted-items/" },
    { name: "Air China", logo: "/images/airlines/airchina.png", link: "https://www.airchina.com.br/BR/PO/promotion/Disabled#4" },
    { name: "ITA Airways", logo: "/images/airlines/ita.png", link: "https://www.ita-airways.com/br/pt/book-and-prepare/other-requests/accessible-travel" },
    { name: "Cathay Pacific", logo: "/images/airlines/cathay.png", link: "https://www.cathaypacific.com/cx/en_US/prepare-trip/help-for-passengers/disability-and-mobility-assistance/mobility-assistance.html#" },
    { name: "easyJet", logo: "/images/airlines/easyjet.png", link: "https://www.easyjet.com/en/help/boarding-and-flying/medicine-medical-conditions-and-equipment" },
    { name: "Japan Airlines", logo: "/images/airlines/japan.png", link: "https://www.jal.co.jp/br/pt/help/#faq_list" },
    { name: "Korean Air", logo: "/images/airlines/koreanair.png", link: "https://www.koreanair.com/contents/plan-your-travel/special-assistance/disability-assistance/wheelchair" },
    { name: "Qantas", logo: "/images/airlines/qantas.png", link: "https://www.qantas.com/en-au/baggage/dangerous-goods#non-spillable-battery-for-a-collapsible-mobility-aid" },
    { name: "Swiss", logo: "/images/airlines/swiss.png", link: "https://www.swiss.com/us/en/prepare/baggage/dangerous-goods" },
    { name: "Air New Zealand", logo: "/images/airlines/airnewzealand.png", link: "https://www.airnewzealand.com/special-assistance-service-people-flying-with-wheelchairs" },
    { name: "Air Asia", logo: "/images/airlines/airasia.png", link: "https://support.airasia.com/s/article/How-will-my-wheelchair-mobility-device-be-transported?language=en_GB" },
    { name: "Ana Inspiration of JAPAN", logo: "/images/airlines/ana.png", link: "https://www.ana.co.jp/en/jp/guide/boarding-procedures/baggage/international/caution-restriction03/" },
    { name: "Asiana Airlines", logo: "/images/airlines/asiana.svg", link: "https://flyasiana.com/C/US/EN/contents/restricted-transport-items" },
    { name: "Shenzen Airlines", logo: "/images/airlines/shenzhen.png", link: "https://globalpage.shenzhenair.com/zhair/cms/static/pages/wcm/static-navigation/Itinerary/SpecialAssistance/PassengersInNeedOfWheelchair/PassengersInNeedOfWheelchair_en?language_id=102" },
    { name: "Singapore Airlines", logo: "/images/airlines/singapore.png", link: "https://www.singaporeair.com/en_UK/us/travel-info/special-assistance/mobility-aids/" },
    { name: "Vietnam Airlines", logo: "/images/airlines/vietnam.png", link: "https://www.vietnamairlines.com/la/en/travel-information/special-services/passengers-with-disabilities" },
    { name: "Virgin Australia", logo: "/images/airlines/virginaustralia.png", link: "https://www.virginaustralia.com/au/en/travel-info/specific-travel/specific-needs-assistance/mobility-assistance/" },
  ];

  return (
    <section className="py-24 bg-white relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cabeçalho da Seção */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#061612] mb-4">
            Companhias Aéreas <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#10A09A] to-[#34D399]">Aprovadas</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Selecione uma companhia aérea abaixo para acessar o site e ler a Política de Auxiliares de Mobilidade equipados com Bateria de Lítio.
          </p>
        </div>

        {/* Grid Flexível/Responsivo */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {companhias.map((cia, index) => (
            <a 
              key={index} 
              href={cia.link} 
              target="_blank" 
              rel="noopener noreferrer"
              // O grupo (group) permite fazer o efeito do logo cinza ficar colorido no hover
              className="group bg-white border border-slate-100 rounded-2xl p-6 aspect-[4/3] flex items-center justify-center shadow-sm hover:shadow-xl hover:border-[#10A09A]/30 transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="relative w-full h-full flex items-center justify-center">
                <Image 
                  src={cia.logo} 
                  alt={`Logotipo da ${cia.name}`}
                  fill
                  // Grayscale nativo que some no hover (group-hover:grayscale-0)
                  className="object-contain filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                />
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}