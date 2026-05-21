import Image from "next/image";

export default function CompanhiasGrid() {
  const companhias = [
    { name: "Azul", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398853/azul_wfmjs7.svg", link: "https://www.voeazul.com.br/home/br/pt/home" },
    { name: "LATAM", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398862/latam_qj6z3h.svg", link: "https://www.latamairlines.com/br/pt" },
    { name: "GOL", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398859/gol_ssigbz.png", link: "https://www.voegol.com.br/nh/" },
    { name: "American Airlines", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398851/american_w2vh2e.png", link: "https://www.aa.com/i18n/travel-info/baggage/restricted-items.jsp#batteries" },
    { name: "Delta", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398855/delta_vxdq8a.png", link: "https://pt.delta.com/" },
    { name: "United", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398867/united_mqbl1s.png", link: "https://www.united.com/pt/br/fly/travel/accessibility-and-assistance/wheelchair-assistance.html" },
    { name: "Emirates", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398857/emirates_deprw7.png", link: "https://www.emirates.com/english/before-you-fly/travel/dangerous-goods-policy/" },
    { name: "Qatar Airways", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398864/qatar_jhaf7g.png", link: "https://www.qatarairways.com/en/homepage.html" },
    { name: "Air France", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398849/airfrance_bsd5bd.png", link: "https://wwws.airfrance.us/information/passagers/acheter-billet-avion-pmr-autres-handicaps/pmr-handicap-moteur" },
    { name: "Lufthansa", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398862/lufthansa_mczqp1.png", link: "https://www.lufthansa.com/us/en/wheelchair-batteries" },
    { name: "British Airways", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398854/british_vuea7u.png", link: "https://www.britishairways.com/content/en/us/information/disability-assistance/assistance-available" },
    { name: "Air Canada", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398847/aircanada_aqwiko.png", link: "https://www.aircanada.com/us/en/aco/home/plan/accessibility.html#/mobility-tab" },
    { name: "Southwest", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398866/southwest_f1pdea.png", link: "https://support.southwest.com/helpcenter/s/pathway/a1F5G00000cLOqhUAG/disabilityrelated-accommodations" },
    { name: "jetBlue", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398860/jetblue_nwedn7.png", link: "https://www.jetblue.com/at-the-airport/accessibility-assistance/mobility-assistance" },
    { name: "Alaska Airlines", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398850/alaska_aog45b.png", link: "https://www.alaskaair.com/content/travel-info/accessible-services/specialservices-wheelchair" },
    { name: "Frontier Airways", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398857/frontier_lewq3t.png", link: "https://www.flyfrontier.com/travel/travel-info/special-services/" },
    { name: "WestJet", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398871/westjet_nnowdy.png", link: "https://www.westjet.com/en-us/accessible-travel/wheelchair-mobility-aids#batteries" },
    { name: "Aer Lingus", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398846/aerlingus_yilfk9.png", link: "https://www.aerlingus.com/prepare/bags/restricted-items/" },
    { name: "Air China", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398848/airchina_i7g3u7.png", link: "https://www.airchina.com.br/BR/PO/promotion/Disabled#4" },
    { name: "ITA Airways", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398859/ita_lwhfms.png", link: "https://www.ita-airways.com/br/pt/book-and-prepare/other-requests/accessible-travel" },
    { name: "Cathay Pacific", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398854/cathay_lpecgo.png", link: "https://www.cathaypacific.com/cx/en_US/prepare-trip/help-for-passengers/disability-and-mobility-assistance/mobility-assistance.html#" },
    { name: "easyJet", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398856/easyjet_eoruby.png", link: "https://www.easyjet.com/en/help/boarding-and-flying/medicine-medical-conditions-and-equipment" },
    { name: "Japan Airlines", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398859/japan_nbrgix.png", link: "https://www.jal.co.jp/br/pt/help/#faq_list" },
    { name: "Korean Air", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398861/koreanair_x3frdm.png", link: "https://www.koreanair.com/contents/plan-your-travel/special-assistance/disability-assistance/wheelchair" },
    { name: "Qantas", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398863/qantas_zhbx2i.png", link: "https://www.qantas.com/en-au/baggage/dangerous-goods#non-spillable-battery-for-a-collapsible-mobility-aid" },
    { name: "Swiss", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398867/swiss_dcolti.png", link: "https://www.swiss.com/us/en/prepare/baggage/dangerous-goods" },
    { name: "Air New Zealand", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398851/airnewzealand_yo7dub.png", link: "https://www.airnewzealand.com/special-assistance-service-people-flying-with-wheelchairs" },
    { name: "Air Asia", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398846/airasia_gzzsum.png", link: "https://support.airasia.com/s/article/How-will-my-wheelchair-mobility-device-be-transported?language=en_GB" },
    { name: "Ana Inspiration of JAPAN", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398851/ana_xrc5t7.png", link: "https://www.ana.co.jp/en/jp/guide/boarding-procedures/baggage/international/caution-restriction03/" },
    { name: "Asiana Airlines", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398852/asiana_fhgimg.svg", link: "https://flyasiana.com/C/US/EN/contents/restricted-transport-items" },
    { name: "Shenzen Airlines", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398865/shenzhen_dtttnf.png", link: "https://globalpage.shenzhenair.com/zhair/cms/static/pages/wcm/static-navigation/Itinerary/SpecialAssistance/PassengersInNeedOfWheelchair/PassengersInNeedOfWheelchair_en?language_id=102" },
    { name: "Singapore Airlines", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398865/singapore_tioacq.png", link: "https://www.singaporeair.com/en_UK/us/travel-info/special-assistance/mobility-aids/" },
    { name: "Vietnam Airlines", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398868/vietnam_lt5vur.png", link: "https://www.vietnamairlines.com/la/en/travel-information/special-services/passengers-with-disabilities" },
    { name: "Virgin Australia", logo: "https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v1779398869/virginaustralia_ejbmza.png", link: "https://www.virginaustralia.com/au/en/travel-info/specific-travel/specific-needs-assistance/mobility-assistance/" },
  ];

  return (
    <section className="py-24 bg-white relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#061612] mb-4">
            Companhias Aéreas <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#10A09A] to-[#34D399]">Aprovadas</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Selecione uma companhia aérea abaixo para acessar o site e ler a Política de Auxiliares de Mobilidade equipados com Bateria de Lítio.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {companhias.map((cia, index) => (
            <a 
              key={index} 
              href={cia.link} 
              target="_blank" 
              rel="noopener noreferrer nofollow"
              className="group bg-white border border-slate-100 rounded-2xl p-6 aspect-[4/3] flex items-center justify-center shadow-sm hover:shadow-xl hover:border-[#10A09A]/30 transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="relative w-full h-full flex items-center justify-center">
                <Image 
                  src={cia.logo} 
                  alt={`Logotipo da ${cia.name}`}
                  fill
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