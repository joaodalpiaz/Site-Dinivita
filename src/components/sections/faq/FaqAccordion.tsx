"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqData = [
  {
    question: "Benefícios",
    answer: "A Divinità, lhe oferece a melhor relação custo benefício do mercado pela durabilidade, baixa manutenção, menor peso, fácil manuseio, maior garantia e melhor pós-venda (única cadeira de rodas no Brasil com 100% das peças disponíveis para compra online de qualquer ponto do Brasil). Agora pegar carona com um amigo, Uber ou Taxi comum ficou fácil. Viajar de carro e ter que escolher, entre levar a cadeira de rodas ou a bagagem agora é coisa do passado. A mesma facilidade também em viagens de avião. Imagine fazer tudo que sempre quis. Isso significa liberdade! Facilite a sua vida e de quem está com você!",
  },
  {
    question: "Garantia",
    answer: "Conferindo a garantia intransferível, aplicável somente ao primeiro dono da cadeira de rodas, somente contra defeitos de fabricação de 10 anos nas soldas, 5 anos nos motores, 1 ano nos eletrônicos e 3 meses nas demais partes (parafusos, tapeçaria, pneus, peças plásticas e acessórios). E fora do prazo de garantia possuímos amplo estoque de peças e componentes para compra. Nos pontos de fadiga e fricção da cadeira de rodas Divinità utilizamos perfis de alumínio especialmente projetados, extrusados para ela (peças inteiras resistentes) e não apenas pedaços de tubos e perfis comuns, como nas cadeiras de rodas motorizadas tradicionais do mercado.",
  },
  {
    question: "A Divinità adapta-se a cada usuário em particular?",
    answer: "Felizmente sim. Na maior parte dos casos não terá que se adaptar à Divinità. Pelo contrário, Divinità é que deverá ajustar-se às caraterísticas do usuário. Levando em conta claro os limites e condições de uso para que foi projetada. Cada Divinità tem medidas e dimensões diferentes (em sua maioria ajustáveis) com o objetivo de proporcionar o maior conforto e máxima segurança do usuário. Seu fisioterapeuta ou profissional de TO poderá, inclusive, prescrever suas medidas e necessidades e elas serão configuradas especialmente para você. A Divinità possui 3 tamanhos mais os ajustes de série. Lembramos que pedidos fora destas medidas pré-estabelecidas serão analisados pelo setor responsável para disponibilizar ou descartar as personalizações, e estas serão consideradas itens e serviços opcionais (cobrados a parte).",
  },
  {
    question: "A Divinità me acompanha em todo lugar?",
    answer: "Temos registros de vários clientes em diversos lugares do planeta, alguns destes registros estão disponíveis em nossas redes sociais, e em alguns depoimentos aqui mesmo nesta página. Isso se deve a versatilidade e praticidade desta Cadeira de Rodas, que foi desenvolvida justamente para dar liberdade aos seus usuários, por ser estreita, leve, dobrável, excelente autonomia e resistente, fica muito mais fácil a locomoção dentro e fora de casa. Se costuma conduzir para visitar os amigos e a família ou utiliza transporte público nos seus deslocamentos a Divinità é uma ótima opção.",
  },
  {
    question: "Qual a autonomia da Divinità?",
    answer: "Autonomia de até 18 km (dependendo do modelo e opcionais). A grande maioria de nossos clientes não tem necessidade de adquirir uma bateria adicional. Porém você pode adquirir um cabo duplo para utilizar duas baterias combinadas, isso dobrará a autonomia. Para baterias combinadas elas devem obrigatoriamente ter a mesma marca, modelo e capacidade de 24V, 10Ah. A distância máxima a ser percorrida sofre influência para cima e para baixo de acordo com condições de dirigibilidade, superfície e climáticas.",
  },
  {
    question: "Por que a Divinità é a melhor escolha?",
    answer: "Com os cuidados que um produto Premium merece ter. Quem adquire uma Divinità, além de todos os benefícios e vantagens já citados, ainda conta com o melhor pós-venda do seguimento. Como exemplo prático informamos que possuímos usuários utilizando-as a mais de 5 anos sem terem tido nenhum tipo de problema. Na grande maioria dos casos nem troca de baterias, que normalmente nas outras marcas duram em média apenas 1 ano. A Divinità é utilizada na área rural, na terra, na cidade, em calçamento no asfalto, convive diariamente com maresia, bem como ambientes internos, casas, shoppings, escritórios e salas de aula. Nós projetamos e desenvolvemos a Divinità com uma visão moderna e alegre, tendo como objetivo final um veículo pessoal ecologicamente correto, que pode ser utilizado por toda e qualquer pessoa, seja ela pessoa com deficiência ou não.",
  },
  {
    question: "A Divinità é a única que possui todas essas características:",
    answer: "A cadeira de rodas motorizada Divinità combina alto desempenho e tecnologia ultra leve, pesando entre 25 e 31,7 kg cerca de metade das concorrentes sem abrir mão da segurança necessária para as ruas brasileiras, suportando usuários de até 120 kg. Com um quadro de fechamento rápido e pneus anti-furos que dispensam manutenção, o modelo oferece versatilidade única através de nove configurações possíveis entre tamanhos (P, M e G) e rodas (8 ou 12 polegadas), facilitando o ajuste preciso a prescrições médicas e necessidades posturais. Sua bateria ecológica é pioneira no uso de grafeno e lítio brasileiro, garantindo extrema confiabilidade e autonomia de até 18 km com um peso reduzido. Projetada sob normas europeias, a cadeira vence inclinações de até 8 graus e diversos terrenos, sendo que a versão com rodas de 12 polegadas é especialmente indicada para obstáculos maiores e vãos de transporte público. Todo esse conjunto é controlado por um joystick de dirigibilidade intuitiva com cinco níveis de potência e possibilidade de personalização técnica de aceleração e frenagem.",
  },
  {
    question: "Facilidade e conforto",
    answer: "A cadeira de rodas motorizada Divinità utiliza tecnologia de ponta com motores de alta eficiência e durabilidade até 10 vezes maior que os tradicionais, operando com baixo ruído e sem necessidade de manutenção de escovas. Seus freios eletromagnéticos regenerativos recarregam a bateria a cada frenagem, garantindo uma autonomia superior. O modelo se destaca pelo exclusivo sistema abre e fecha que permite a montagem ou desmontagem total em segundos, sem a necessidade de remover a bateria ou peças, facilitando o transporte em veículos comuns, como táxis e Uber. Além disso, é a única do gênero com encosto reclinável em 5 posições para maior conforto postural e conta com rodas de segurança integradas. Sua bateria de 10Ah possui certificação para transporte aéreo, seguindo as normas das companhias, o que torna o equipamento ideal para viagens e uso cotidiano prático.Os controles são intuitivos e o estofamento foi desenhado para maximizar o conforto mesmo em longos períodos de uso contínuo.",
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqData.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };

  return (
    <section className="py-24 bg-slate-50 relative z-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#061612] mb-4">
            Perguntas e <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10A09A] to-[#34D399]">Respostas</span>
          </h2>
          <p className="text-lg text-slate-600">
            Tire todas as suas dúvidas sobre a cadeira de rodas motorizada mais inovadora do mercado.
          </p>
        </div>

        <div className="space-y-4">
          {faqData.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div 
                key={index} 
                className={`bg-white border transition-all duration-300 rounded-2xl overflow-hidden ${
                  isOpen ? "border-[#10A09A] shadow-md" : "border-slate-200 hover:border-[#10A09A]/50"
                }`}
              >
                <button
                  onClick={() => toggleQuestion(index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span className={`font-bold text-lg md:text-xl transition-colors ${
                    isOpen ? "text-[#10A09A]" : "text-[#061612]"
                  }`}>
                    {faq.question}
                  </span>
                  
                  <div className={`flex-shrink-0 ml-4 transition-transform duration-300 ${
                    isOpen ? "rotate-180 text-[#10A09A]" : "text-slate-400"
                  }`}>
                    <ChevronDown size={24} />
                  </div>
                </button>

                <div 
                  id={`faq-answer-${index}`}
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="p-6 pt-0 text-slate-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}