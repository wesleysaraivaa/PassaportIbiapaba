import passaporte from "@/assets/diferenciais/passaport-ibiapaba.jpg";
import licores from "@/assets/parceiros/casa-dos-licores.jpg";
import paredoes from "@/assets/passeios/paredoes-de-janeiro.jpg";
import flores from "@/assets/passeios/rota-das-flores.jpg";

export const GRUTA_UBAJARA_IMAGE = "/img/GrutaParqueNacionalUbajara.jpeg";

export const SITE = {
  name: "Passaport Ibiapaba",
  tagline: "Tudo para sua melhor viagem",
  whatsapp: "5588000000000",
  email: "contato@passaportibiapaba.com.br",
  instagram: "https://instagram.com/passaportibiapaba",
};

export const WHATSAPP_LINK = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
  "Olá! Quero saber mais sobre os roteiros do Passaport Ibiapaba.",
)}`;

export function getTourWhatsAppLink(tourTitle: string) {
  const text = `Olá! Quero consultar disponibilidade e detalhes do passeio "${tourTitle}" com o Passaport Ibiapaba.`;
  return `${WHATSAPP_LINK.split("?")[0]}?text=${encodeURIComponent(text)}`;
}

export type City = {
  slug: "ubajara" | "tiangua" | "vicosa" | "sao-benedito";
  name: string;
  state: string;
  nickname: string;
  cover: { src: string; alt: string; legenda: string; width: number; height: number };
  intro: string;
  attractions: {
    title: string;
    description: string;
    image: string;
    images?: string[];
  }[];
};

export const CITIES: City[] = [
  {
    slug: "ubajara",
    name: "Ubajara",
    state: "CE",
    nickname: "Capital do Turismo",
    cover: {
      src: GRUTA_UBAJARA_IMAGE,
      alt: "Passarela entre as formações rochosas iluminadas no interior da gruta",
      legenda: "Gruta de Ubajara",
      width: 2560,
      height: 1707,
    },
    intro:
      "Esse município é repleto de belas paisagens e atrativos turísticos, é uma terra rica em histórias. Foi primeiramente habitada por índios tabajaras. É o local ideal pra quem procura tranquilidade e maior proximidade com a natureza.",
    attractions: [
      {
        title: "Visita ao Parque Nacional",
        description:
          "Com uma beleza extraordinária, a Gruta do Parque Nacional de Ubajara é a grande atração dos visitantes. A gruta tem 1.120 metros de extensão já mapeados, dos quais 450 metros estão abertos para visitação. Da plataforma do teleférico (Bondinho) para a gruta tem aproximadamente 535 metros de altura, onde seu acesso pode ser feito por teleférico ou pela trilha no parque.",
        image:
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Gruta-Parque-Nacional-de-Ubajara-Ceara-Brasil-Comprimida-12.jpg",
        images: [
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Gruta-Parque-Nacional-de-Ubajara-Ceara-Brasil-Comprimida-12.jpg",
          GRUTA_UBAJARA_IMAGE,
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/UBAJARA-PHOTOSHOP-OTIMIZADA.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Cachoeira-Pinguruta-Ubajara-CE-Comprimida-15.jpg",
        ],
      },
      {
        title: "Mirante da Pinguruta",
        description:
          "O Mirante da Pinguruta tem uma das vistas mais encantadoras da Serra da Ibiapaba, com uma trilha de aproximadamente 1.600 metros entre ida e volta. Sua cachoeira tem em torno de 100 metros de queda livre.",
        image:
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Cachoeira-Pinguruta-Ubajara-CE-Comprimida-15.jpg",
        images: [
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Cachoeira-Pinguruta-Ubajara-CE-Comprimida-15.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Cachoeira-do-Frade-Ubajara-CE-Comprimida-17.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/UBAJARA-PHOTOSHOP-OTIMIZADA.jpg",
        ],
      },
      {
        title: "Cachoeira do Frade",
        description:
          "A cachoeira do Frade fica localizada na zona rural de Ubajara-CE, abastecida pelo maior açude do mundo em cima de serra, o açude Jaburu. A aventura começa pela vegetação de caatinga e segue por três pontos de banho: Cachoeira Pulo do Bêbado, Lajeiro e, por fim, a Cachoeira do Frade — com queda d'água de aproximadamente 12 metros de altura.",
        image:
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Cachoeira-do-Frade-Ubajara-CE-Comprimida-17.jpg",
        images: [
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Cachoeira-do-Frade-Ubajara-CE-Comprimida-17.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Cachoeira-Pinguruta-Ubajara-CE-Comprimida-15.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Gruta-Parque-Nacional-de-Ubajara-Ceara-Brasil-Comprimida-12.jpg",
        ],
      },
    ],
  },
  {
    slug: "tiangua",
    name: "Tianguá",
    state: "CE",
    nickname: "Capital da Serra",
    cover: {
      src: paredoes,
      alt: "Visitante sobre um paredão de pedra com vista para o vale",
      legenda: "Paredões de Janeiro",
      width: 733,
      height: 715,
    },
    intro:
      "A cidade surgiu em torno de uma pequena capela católica feita de taipa e coberta com palhas de babaçu, erguida em louvor a Senhora Santana – padroeira da cidade.",
    attractions: [
      {
        title: "Reserva Divina",
        description:
          "A Reserva Natureza Divina é uma área de preservação ambiental com 230 hectares de floresta nativa com lindas cachoeiras, trilhas, mirantes, piscina natural, lago, cascatas, restaurante e camping.",
        image:
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Reserva-Divina-Tiangua-CE-Comprimida-13.jpg",
        images: [
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Reserva-Divina-Tiangua-CE-Comprimida-13.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/SITIO-DO-BOSCO-TIANGUA-CE-Comprimida-26.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/TIANGUA-PHOTOSHOP-OTIMIZADA.jpg",
        ],
      },
      {
        title: "Sítio do Bosco",
        description:
          "O Sítio do Bosco Park teve início em 2003, em um local na época pouco habitável, e atualmente é considerado um dos pontos com mais atrativos turísticos da Serra da Ibiapaba — uma empresa indutora do turismo na região.",
        image:
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/SITIO-DO-BOSCO-TIANGUA-CE-Comprimida-26.jpg",
        images: [
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/SITIO-DO-BOSCO-TIANGUA-CE-Comprimida-26.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Reserva-Divina-Tiangua-CE-Comprimida-13.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Paredoes-de-Janeiro-Tiangua-CE-Comprimida-9.jpg",
        ],
      },
      {
        title: "Lapa Ecoturismo",
        description:
          "Um lugar tranquilo com vista linda, ótimo para descansar, apreciar a natureza e curtir um banho de piscina natural. No local há restaurante e trilhas para quem gosta de aventura.",
        image:
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Lapa-Ecoturismo-Tiangua-CE-Comprimda-6.jpg",
        images: [
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Lapa-Ecoturismo-Tiangua-CE-Comprimda-6.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Paredoes-de-Janeiro-Tiangua-CE-Comprimida-9.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/TIANGUA-PHOTOSHOP-OTIMIZADA.jpg",
        ],
      },
      {
        title: "Paredões de Janeiro",
        description:
          "Os Paredões de Janeiro reúnem algumas das mais espetaculares feições geomorfológicas — escarpas e fendas — da região. Nesta experiência também é possível apreciar o Mirante do Espia.",
        image:
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Paredoes-de-Janeiro-Tiangua-CE-Comprimida-9.jpg",
        images: [
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Paredoes-de-Janeiro-Tiangua-CE-Comprimida-9.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/SITIO-DO-BOSCO-TIANGUA-CE-Comprimida-26.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Lapa-Ecoturismo-Tiangua-CE-Comprimda-6.jpg",
        ],
      },
    ],
  },
  {
    slug: "vicosa",
    name: "Viçosa",
    state: "CE",
    nickname: "Cidade Histórica",
    cover: {
      src: licores,
      alt: "Garrafas e peças artesanais diante de um retrato na Casa dos Licores",
      legenda: "Casa dos Licores",
      width: 733,
      height: 712,
    },
    intro:
      "Primeiro município da Serra da Ibiapaba. Um dos marcos mais importantes da sua história foi a construção da igreja de Nossa Senhora da Assunção — moradores antigos dizem que existem túneis subterrâneos embaixo da igreja, usados por jesuítas para escapar de ataques indígenas.",
    attractions: [
      {
        title: "Igreja do Céu",
        description:
          "A Capela de Nossa Senhora das Vitórias, parte do complexo turístico da Igreja do Céu, foi esculpida pelo italiano Agostinho Odísio Balmes em 1937 e inaugurada pelo Bispo José Tupinambá da Frota em 14 de agosto de 1938. Possui dois acessos, um deles com escadaria de mais de 330 degraus.",
        image:
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Igreja-do-ceu-Vicosa-CE-Comprimda-6.jpg",
        images: [
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Igreja-do-ceu-Vicosa-CE-Comprimda-6.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/VICOSA-PHOTOSHOP-OTIMIZADA.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Casa-dos-Licores-Vicosa-CE-Comprimida-11.jpg",
        ],
      },
      {
        title: "Olho d'água das Frecheiras",
        description:
          "No meio da vegetação natural o olho d'água brota águas calmas e cristalinas. O local fica em propriedade privada na cidade de Cocal-PI. No passeio também se conhece a Igreja Nossa Senhora do Rosário, construída em 1616, considerada a mais antiga do Piauí.",
        image:
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Olho-dagua-das-Frecheiras-Cocal-PI-Comprimida-7.jpg",
        images: [
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Olho-dagua-das-Frecheiras-Cocal-PI-Comprimida-7.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Cachoeira-Engenho-Velho-PI-Comprimida-4.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Pedra-do-Machado-Vicosa-CE-Comprimida-9.jpg",
        ],
      },
      {
        title: "Casa dos Licores",
        description:
          "Ponto turístico e cultural com mais de 56 anos de tradição — parada obrigatória em Viçosa do Ceará. Mais de 90 produtos: licores artesanais, cachaças envelhecidas, doces, geleias, petas e muito mais.",
        image:
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Casa-dos-Licores-Vicosa-CE-Comprimida-11.jpg",
        images: [
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Casa-dos-Licores-Vicosa-CE-Comprimida-11.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Igreja-do-ceu-Vicosa-CE-Comprimda-6.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/VICOSA-PHOTOSHOP-OTIMIZADA.jpg",
        ],
      },
      {
        title: "Pedra do Machado",
        description:
          "Mirante nativo com trilha de aproximadamente 400 metros até a chegada. Vista exuberante a cerca de 700 metros de altitude — leitura obrigatória para quem ama ecoturismo.",
        image:
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Pedra-do-Machado-Vicosa-CE-Comprimida-9.jpg",
        images: [
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Pedra-do-Machado-Vicosa-CE-Comprimida-9.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Cachoeira-Engenho-Velho-PI-Comprimida-4.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Olho-dagua-das-Frecheiras-Cocal-PI-Comprimida-7.jpg",
        ],
      },
      {
        title: "Cachoeira Engenho Velho — PI",
        description:
          "Uma experiência que ficará gravada na memória. O local traz peculiaridades e belezas naturais admiráveis que tornam o passeio inesquecível.",
        image:
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Cachoeira-Engenho-Velho-PI-Comprimida-4.jpg",
        images: [
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Cachoeira-Engenho-Velho-PI-Comprimida-4.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Pedra-do-Machado-Vicosa-CE-Comprimida-9.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/VICOSA-PHOTOSHOP-OTIMIZADA.jpg",
        ],
      },
    ],
  },
  {
    slug: "sao-benedito",
    name: "São Benedito",
    state: "CE",
    nickname: "Cidade das Flores",
    cover: {
      src: flores,
      alt: "Fileiras de orquídeas amarelas, brancas e roxas em uma estufa",
      legenda: "Rota das Flores",
      width: 733,
      height: 715,
    },
    intro:
      "Conhecida como a cidade da Fé e/ou cidade das flores. Sua toponímia é em homenagem ao santo padroeiro do município, ao qual o índio Jacó era devoto. Tem como sede urbana uma das mais elevadas do Nordeste brasileiro, a 903 metros de altitude.",
    attractions: [
      {
        title: "Santuário Nossa Senhora de Fátima",
        description:
          "Maior santuário da região norte do Ceará — local de muita paz e beleza, que atrai fiéis de diversos lugares do mundo.",
        image:
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/SANTUARIO-NS-SENHORA-DE-FATIMA-SAO-BENEDITO-CE-8.jpg",
        images: [
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/SANTUARIO-NS-SENHORA-DE-FATIMA-SAO-BENEDITO-CE-8.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/SAO-BENEDITO-PHOTOSHOP-OTIMIZADA.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Fazenda-de-flores-Flora-Fogaca-e-Reijers-Sao-Benedito-CE-Comprimidas-29.jpg",
        ],
      },
      {
        title: "Ipê Park",
        description:
          "Parque ecológico com 20 hectares de muito verde na Chapada da Ibiapaba, a 2,5 km de São Benedito e 320 km de Fortaleza. Tirolesa Kids, Arvorismo, Tirolesa Adulto, Trilha da Barriguda e Mirante das Guaribas.",
        image:
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/IPE-PARK-SAO-BENEDITO-CE-Comprimidas-2.jpg",
        images: [
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/IPE-PARK-SAO-BENEDITO-CE-Comprimidas-2.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Fazenda-de-flores-Flora-Fogaca-e-Reijers-Sao-Benedito-CE-Comprimidas-29.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/SAO-BENEDITO-PHOTOSHOP-OTIMIZADA.jpg",
        ],
      },
      {
        title: "Fazendas de flores Flora Fogaça e Reijers",
        description:
          "Duas empresas especializadas em produção de flores naturais — visita imperdível na cidade das flores.",
        image:
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Fazenda-de-flores-Flora-Fogaca-e-Reijers-Sao-Benedito-CE-Comprimidas-29.jpg",
        images: [
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Fazenda-de-flores-Flora-Fogaca-e-Reijers-Sao-Benedito-CE-Comprimidas-29.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/CAFE-COM-ROSAS-SAO-BENEDITO-CE-Comprimidas-10.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Naturelis-Ibiapina-CE-Comprimidas-7.jpg",
        ],
      },
      {
        title: "Naturi's",
        description:
          "Empresa familiar de geleias e licores artesanais sem conservantes nem aditivos químicos, situada em Ibiapina-CE.",
        image:
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Naturelis-Ibiapina-CE-Comprimidas-7.jpg",
        images: [
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Naturelis-Ibiapina-CE-Comprimidas-7.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/CAFE-COM-ROSAS-SAO-BENEDITO-CE-Comprimidas-10.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/SAO-BENEDITO-PHOTOSHOP-OTIMIZADA.jpg",
        ],
      },
      {
        title: "Café com Rosas",
        description:
          "Ambiente aconchegante ideal para encontros de negócios ou familiares: vinho, cerveja, café da tarde, pratos quentes e sobremesas em um cenário inesquecível.",
        image:
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/CAFE-COM-ROSAS-SAO-BENEDITO-CE-Comprimidas-10.jpg",
        images: [
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/CAFE-COM-ROSAS-SAO-BENEDITO-CE-Comprimidas-10.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Fazenda-de-flores-Flora-Fogaca-e-Reijers-Sao-Benedito-CE-Comprimidas-29.jpg",
          "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/SAO-BENEDITO-PHOTOSHOP-OTIMIZADA.jpg",
        ],
      },
    ],
  },
];

export const ABOUT_IMAGE = passaporte;

export const BONDINHO_INFO = {
  eyebrow: "Parque Nacional de Ubajara",
  title: "O bondinho da serra",
  description:
    "Único teleférico do Nordeste em operação, o bondinho de Ubajara desce mais de 500 metros de desnível ligando o alto da chapada à boca da Gruta de Ubajara. A vista atravessa a mata atlântica, os paredões da serra e revela um dos cenários mais imponentes do Ceará.",
  videoId: "veUAOr3yqWA",
  videoUrl: "https://www.youtube.com/shorts/veUAOr3yqWA",
  meta: [
    { label: "Desnível", value: "≈ 535 m" },
    { label: "Duração", value: "≈ 4 min" },
    { label: "Inaugurado", value: "1974" },
    { label: "Altitude do topo", value: "840 m" },
  ],
};
