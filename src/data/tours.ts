import { WHATSAPP_LINK } from "./site";

export type Tour = {
  id: string;
  title: string;
  subtitle: string;
  city: "ubajara" | "tiangua" | "vicosa" | "sao-benedito";
  cityName: string;
  category: "Ecoturismo" | "Aventura" | "Cultura & Sabores" | "Natureza & Fé";
  tag: string;
  duration: string;
  difficulty: "Leve" | "Moderado" | "Intenso";
  altitude: string;
  image: string;
  images: string[];
  highlights: string[];
  description: string;
  routeSlug: string;
};

export function getTourWhatsAppLink(tourTitle: string) {
  const text = `Olá! Quero consultar disponibilidade e detalhes do passeio "${tourTitle}" com o Passaport Ibiapaba.`;
  return `${WHATSAPP_LINK.split("?")[0]}?text=${encodeURIComponent(text)}`;
}

export const FEATURED_TOURS: Tour[] = [
  {
    id: "parque-nacional-ubajara",
    title: "Parque Nacional & Gruta de Ubajara",
    subtitle: "A descida épica pelo bondinho e o interior sagrado da gruta calcária",
    city: "ubajara",
    cityName: "Ubajara",
    category: "Ecoturismo",
    tag: "Mais procurado",
    duration: "4h a 6h",
    difficulty: "Moderado",
    altitude: "840m topo / 535m desnível",
    image:
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Gruta-Parque-Nacional-de-Ubajara-Ceara-Brasil-Comprimida-12.jpg",
    images: [
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Gruta-Parque-Nacional-de-Ubajara-Ceara-Brasil-Comprimida-12.jpg",
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/UBAJARA-PHOTOSHOP-OTIMIZADA.jpg",
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Cachoeira-Pinguruta-Ubajara-CE-Comprimida-15.jpg",
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Cachoeira-do-Frade-Ubajara-CE-Comprimida-17.jpg",
    ],
    highlights: [
      "Descida no teleférico (ou trilha histórica)",
      "450 metros de gruta aberta à visitação",
      "Mirante panorâmico dos paredões da serra",
      "Guia credenciado pelo Parque Nacional",
    ],
    description:
      "Visita completa ao Parque Nacional de Ubajara com descida no bondinho (desnível de 535m), contemplação das formações espeleológicas da Gruta de Ubajara e caminhada ecológica na mata atlântica de altitude.",
    routeSlug: "ubajara",
  },
  {
    id: "circuito-cachoeiras-ubajara",
    title: "Circuito Cachoeira do Frade & Pinguruta",
    subtitle: "Águas cristalinas, quedas de 100m e banhos revigorantes",
    city: "ubajara",
    cityName: "Ubajara",
    category: "Aventura",
    tag: "Banho & Trilha",
    duration: "Dia inteiro",
    difficulty: "Moderado",
    altitude: "700m",
    image:
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Cachoeira-Pinguruta-Ubajara-CE-Comprimida-15.jpg",
    images: [
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Cachoeira-Pinguruta-Ubajara-CE-Comprimida-15.jpg",
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Cachoeira-do-Frade-Ubajara-CE-Comprimida-17.jpg",
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/UBAJARA-PHOTOSHOP-OTIMIZADA.jpg",
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Gruta-Parque-Nacional-de-Ubajara-Ceara-Brasil-Comprimida-12.jpg",
    ],
    highlights: [
      "Mirante da Pinguruta com queda livre de ~100m",
      "Cachoeira do Frade alimentada pelo Açude Jaburu",
      "Pontos de banho no Pulo do Bêbado e Lajeiro",
      "Trilha imersiva de 1.600m entre caatinga e mata",
    ],
    description:
      "Um dia completo explorando as cachoeiras mais emblemáticas de Ubajara. Banho em piscinas naturais de águas límpidas, lajeiros esculpidos pela correnteza e vista do Mirante da Pinguruta.",
    routeSlug: "ubajara",
  },
  {
    id: "sitio-bosco-reserva-divina",
    title: "Mirantes & Parques de Tianguá",
    subtitle: "Rampa de voo livre, Sítio do Bosco e o silêncio da Reserva Divina",
    city: "tiangua",
    cityName: "Tianguá",
    category: "Ecoturismo",
    tag: "Pôr do sol",
    duration: "Meio-dia a dia inteiro",
    difficulty: "Leve",
    altitude: "800m",
    image:
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/SITIO-DO-BOSCO-TIANGUA-CE-Comprimida-26.jpg",
    images: [
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/SITIO-DO-BOSCO-TIANGUA-CE-Comprimida-26.jpg",
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Reserva-Divina-Tiangua-CE-Comprimida-13.jpg",
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Lapa-Ecoturismo-Tiangua-CE-Comprimda-6.jpg",
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/TIANGUA-PHOTOSHOP-OTIMIZADA.jpg",
    ],
    highlights: [
      "Sítio do Bosco Park com vista para o sertão",
      "Rampa natural de salto e piscina panorâmica",
      "Reserva Natureza Divina com 230 hectares nativos",
      "Paredões de Janeiro e Mirante do Espia",
    ],
    description:
      "Aprecie as escarpas monumentais de Tianguá, viva o pôr do sol inesquecível no Sítio do Bosco e relaxe nas cascatas e trilhas da Reserva Divina, uma das maiores áreas de preservação da serra.",
    routeSlug: "tiangua",
  },
  {
    id: "vicosa-historica-licores",
    title: "Viçosa Histórica, Igreja do Céu & Sabores",
    subtitle: "Mais de 330 degraus até o céu, licores tradicionais e mirantes nativos",
    city: "vicosa",
    cityName: "Viçosa do Ceará",
    category: "Cultura & Sabores",
    tag: "Tradição",
    duration: "Dia inteiro",
    difficulty: "Leve",
    altitude: "700m a 850m",
    image:
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Igreja-do-ceu-Vicosa-CE-Comprimda-6.jpg",
    images: [
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Igreja-do-ceu-Vicosa-CE-Comprimda-6.jpg",
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Casa-dos-Licores-Vicosa-CE-Comprimida-11.jpg",
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Pedra-do-Machado-Vicosa-CE-Comprimida-9.jpg",
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/VICOSA-PHOTOSHOP-OTIMIZADA.jpg",
    ],
    highlights: [
      "Igreja do Céu com vista panorâmica da cidade",
      "Casa dos Licores com 56 anos e 90+ rótulos",
      "Trilha nativa da Pedra do Machado (400m)",
      "Patrimônio arquitetônico colonial preservado",
    ],
    description:
      "Viçosa é o primeiro município da serra. Suba a escadaria da Capela de Nossa Senhora das Vitórias, deguste licores e doces caseiros na lendária Casa dos Licores e contemple o horizonte da Pedra do Machado.",
    routeSlug: "vicosa",
  },
  {
    id: "flores-santuario-sao-benedito",
    title: "Rota das Flores, Fé & Ecoturismo",
    subtitle: "Fazendas de rosas a 900m, Santuário de Fátima e aventura no Ipê Park",
    city: "sao-benedito",
    cityName: "São Benedito",
    category: "Natureza & Fé",
    tag: "Flores & Clima",
    duration: "Dia inteiro",
    difficulty: "Leve",
    altitude: "903m",
    image:
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Fazenda-de-flores-Flora-Fogaca-e-Reijers-Sao-Benedito-CE-Comprimidas-29.jpg",
    images: [
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Fazenda-de-flores-Flora-Fogaca-e-Reijers-Sao-Benedito-CE-Comprimidas-29.jpg",
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/SANTUARIO-NS-SENHORA-DE-FATIMA-SAO-BENEDITO-CE-8.jpg",
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/IPE-PARK-SAO-BENEDITO-CE-Comprimidas-2.jpg",
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/SAO-BENEDITO-PHOTOSHOP-OTIMIZADA.jpg",
    ],
    highlights: [
      "Estufas de rosas e flores de corte (Flora Fogaça e Reijers)",
      "Santuário Nossa Senhora de Fátima",
      "Ipê Park com tirolesas e arvorismo na mata",
      "Café com Rosas e degustação de geleias artesanais",
    ],
    description:
      "A cidade mais alta da serra é a capital das flores do Ceará. Conheça as fazendas produtoras de rosas, o maior santuário católico do norte do estado e curta arvorismo e café com clima de montanha.",
    routeSlug: "sao-benedito",
  },
  {
    id: "aventura-paredoes-ibiapaba",
    title: "Expedição Paredões & Fendas da Ibiapaba",
    subtitle: "A geomorfologia monumental que separa o planalto do sertão",
    city: "tiangua",
    cityName: "Tianguá & Região",
    category: "Aventura",
    tag: "Geoturismo",
    duration: "4h a 6h",
    difficulty: "Moderado",
    altitude: "850m",
    image:
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Paredoes-de-Janeiro-Tiangua-CE-Comprimida-9.jpg",
    images: [
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Paredoes-de-Janeiro-Tiangua-CE-Comprimida-9.jpg",
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/Lapa-Ecoturismo-Tiangua-CE-Comprimda-6.jpg",
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/SITIO-DO-BOSCO-TIANGUA-CE-Comprimida-26.jpg",
      "https://passaportibiapaba.com.br/wp-content/uploads/2023/03/TIANGUA-PHOTOSHOP-OTIMIZADA.jpg",
    ],
    highlights: [
      "Paredões de Janeiro com escarpas verticais",
      "Fendas geológicas e formações rochosas milenares",
      "Mirante do Espia com visão 180° da planície",
      "Parada relaxante na Lapa Ecoturismo",
    ],
    description:
      "Roteiro voltado aos amantes de paisagens dramáticas e fotografia de natureza. As escarpas da Ibiapaba revelam a força geológica do relevo cearense com segurança e guias locais qualificados.",
    routeSlug: "tiangua",
  },
];
