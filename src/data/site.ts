import passaporte from "@/assets/diferenciais/passaport-ibiapaba.webp";
import gruta from "@/assets/passeios/ubajara/parque_nacional/Gruta_Parque_Nacional_Ubajara-CE (10).webp";
import paredoes from "@/assets/passeios/tiangua/paredoes_de_janeiro/paredoes-de-janeiro.webp";
import licores from "@/assets/passeios/vicosa/casa_dos_licores/casa-dos-licores.webp";
import flores from "@/assets/passeios/sao_benedito/rota_das_flores/rota-das-flores.webp";
import bicaDoIpu from "@/assets/passeios/ipu/bica_do_ipu/bica_do_ipu-ce.webp";
import olhoDagua from "@/assets/passeios/cocal-pi/olho_dagua/olho_dagua_cocal-pi.webp";

export const GRUTA_UBAJARA_IMAGE = gruta;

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
  slug: "ubajara" | "tiangua" | "vicosa" | "sao-benedito" | "ipu" | "cocal-pi";
  name: string;
  state: "CE" | "PI";
  nickname: string;
  altitude: string;
  duration: string;
  cover: { src: string; alt: string; legenda: string; width: number; height: number };
  intro: string;
  attractions: {
    title: string;
    description: string;
    images: string[];
    thumbnail?: string;
  }[];
};

const attractionPhotos = import.meta.glob<string>("../assets/passeios/*/*/*.webp", {
  eager: true,
  import: "default",
  query: "?url&no-inline",
});

function photosFor(folder: string) {
  const prefix = `../assets/passeios/${folder}/`;
  const thumbnailPath = `${prefix}miniatura.webp`;
  const images = Object.keys(attractionPhotos)
    .filter((path) => path.startsWith(prefix) && path !== thumbnailPath)
    .sort((a, b) => a.localeCompare(b, "pt-BR", { numeric: true }))
    .map((path) => attractionPhotos[path]);

  return { images, thumbnail: attractionPhotos[thumbnailPath] ?? images[0] };
}

export const CITIES: City[] = [
  {
    slug: "ubajara",
    name: "Ubajara",
    state: "CE",
    nickname: "Capital do Turismo",
    altitude: "847,5 m",
    duration: "1–3 dias",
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
        ...photosFor("ubajara/parque_nacional"),
      },
      {
        title: "Mirante da Pinguruta",
        description:
          "O Mirante da Pinguruta tem uma das vistas mais encantadoras da Serra da Ibiapaba, com uma trilha de aproximadamente 1.600 metros entre ida e volta. Sua cachoeira tem em torno de 100 metros de queda livre.",
        ...photosFor("ubajara/mirante_da_pinguruta"),
      },
      {
        title: "Cachoeira do Frade",
        description:
          "A cachoeira do Frade fica localizada na zona rural de Ubajara-CE, abastecida pelo maior açude do mundo em cima de serra, o açude Jaburu. A aventura começa pela vegetação de caatinga e segue por três pontos de banho: Cachoeira Pulo do Bêbado, Lajeiro e, por fim, a Cachoeira do Frade — com queda d'água de aproximadamente 12 metros de altura.",
        ...photosFor("ubajara/cachoeira_do_frade"),
      },
    ],
  },
  {
    slug: "tiangua",
    name: "Tianguá",
    state: "CE",
    nickname: "Capital da Serra",
    altitude: "775,9 m",
    duration: "1–3 dias",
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
        title: "Reserva Natureza Divina",
        description:
          "A Reserva Natureza Divina é uma área de preservação ambiental com 230 hectares de floresta nativa com lindas cachoeiras, trilhas, mirantes, piscina natural, lago, cascatas, restaurante e camping.",
        ...photosFor("tiangua/reserva_natureza_divina"),
      },
      {
        title: "Sítio do Bosco",
        description:
          "O Sítio do Bosco Park teve início em 2003, em um local na época pouco habitável, e atualmente é considerado um dos pontos com mais atrativos turísticos da Serra da Ibiapaba — uma empresa indutora do turismo na região.",
        ...photosFor("tiangua/sitio_do_bosco"),
      },
      {
        title: "Lapa Ecoturismo",
        description:
          "Um lugar tranquilo com vista linda, ótimo para descansar, apreciar a natureza e curtir um banho de piscina natural. No local há restaurante e trilhas para quem gosta de aventura.",
        ...photosFor("tiangua/lapa_ecoturismo"),
      },
      {
        title: "Paredões de Janeiro",
        description:
          "Os Paredões de Janeiro reúnem algumas das mais espetaculares feições geomorfológicas — escarpas e fendas — da região. Nesta experiência também é possível apreciar o Mirante do Espia.",
        ...photosFor("tiangua/paredoes_de_janeiro"),
      },
      {
        title: "Mirante Pôr do Sol",
        description:
          "No alto da serra, as pedras do mirante oferecem uma vista aberta para o vale. Ao fim da tarde, a luz do sol desenha os contornos das encostas.",
        ...photosFor("tiangua/mirante_por_do_sol"),
      },
      {
        title: "Pôr do sol no Mirante Cabeça da Nega",
        description:
          "O passeio leva à formação rochosa conhecida como Cabeça da Nega. Do mirante, você acompanha o pôr do sol sobre a serra de Tianguá.",
        ...photosFor("tiangua/por_do_sol_mirante_cabeca_da_nega"),
      },
    ],
  },
  {
    slug: "vicosa",
    name: "Viçosa do Ceará",
    state: "CE",
    nickname: "Cidade Histórica",
    altitude: "685 m",
    duration: "1–3 dias",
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
        ...photosFor("vicosa/igreja_do_ceu"),
      },
      {
        title: "Casa dos Licores",
        description:
          "Ponto turístico e cultural com mais de 56 anos de tradição — parada obrigatória em Viçosa do Ceará. Mais de 90 produtos: licores artesanais, cachaças envelhecidas, doces, geleias, petas e muito mais.",
        ...photosFor("vicosa/casa_dos_licores"),
      },
      {
        title: "Pedra do Machado",
        description:
          "Mirante nativo com trilha de aproximadamente 400 metros até a chegada. Vista exuberante a cerca de 700 metros de altitude — leitura obrigatória para quem ama ecoturismo.",
        ...photosFor("vicosa/pedra_do_machado"),
      },
      {
        title: "Cachoeira Engenho Velho — PI",
        description:
          "Uma experiência que ficará gravada na memória. O local traz peculiaridades e belezas naturais admiráveis que tornam o passeio inesquecível.",
        ...photosFor("vicosa/cachoeira_engenho_velho"),
      },
      {
        title: "Cachaçaria Almendra",
        description:
          "Conheça a história da família Almendra e da produção de cachaça artesanal em Viçosa do Ceará. Um vagão de trem com bancos de madeira faz parte do espaço de visitação.",
        ...photosFor("vicosa/cachacaria_amendra"),
      },
      {
        title: "Cachoeira Grota da Velha",
        description:
          "A trilha pela mata de Viçosa do Ceará leva a uma queda d’água entre paredões de pedra. Na base da cachoeira, a água forma um poço cercado pela vegetação.",
        ...photosFor("vicosa/grota_da_velha"),
      },
    ],
  },
  {
    slug: "sao-benedito",
    name: "São Benedito",
    state: "CE",
    nickname: "Cidade das Flores",
    altitude: "901,6 m",
    duration: "1–3 dias",
    cover: {
      src: flores,
      alt: "Fileiras de orquídeas amarelas, brancas e roxas em uma estufa",
      legenda: "Rota das Flores",
      width: 733,
      height: 715,
    },
    intro:
      "Conhecida como a cidade da fé e das flores, São Benedito reúne santuários, trilhas e fazendas de flores no alto da Serra da Ibiapaba.",
    attractions: [
      {
        title: "Santuário Nossa Senhora de Fátima",
        description:
          "Maior santuário da região norte do Ceará — local de muita paz e beleza, que atrai fiéis de diversos lugares do mundo.",
        ...photosFor("sao_benedito/santuario_nossa_senhora_de_fatima"),
      },
      {
        title: "Ipê Park",
        description:
          "Parque ecológico com 20 hectares de muito verde na Chapada da Ibiapaba, a 2,5 km de São Benedito e 320 km de Fortaleza. Tirolesa Kids, Arvorismo, Tirolesa Adulto, Trilha da Barriguda e Mirante das Guaribas.",
        ...photosFor("sao_benedito/ipe_park"),
      },
      {
        title: "Fazendas de flores Flora Fogaça e Reijers",
        description:
          "Na Rota das Flores, conheça duas fazendas especializadas na produção de flores naturais em São Benedito.",
        ...photosFor("sao_benedito/rota_das_flores"),
      },
      {
        title: "Naturi's",
        description:
          "Empresa familiar de geleias e licores artesanais sem conservantes nem aditivos químicos, situada em Ibiapina-CE.",
        ...photosFor("sao_benedito/naturis"),
      },
      {
        title: "Café com Rosas",
        description:
          "Ambiente aconchegante ideal para encontros de negócios ou familiares: vinho, cerveja, café da tarde, pratos quentes e sobremesas em um cenário inesquecível.",
        ...photosFor("sao_benedito/cafe_com_rosas"),
      },
      {
        title: "Cachoeira da Lapa",
        description:
          "Em São Benedito, a Cachoeira da Lapa desce por uma encosta coberta de mata. De perto, dá para ver a água se espalhar pelas pedras ao pé da queda.",
        ...photosFor("sao_benedito/cachoeira_da_lapa"),
      },
    ],
  },
  {
    slug: "ipu",
    name: "Ipu",
    state: "CE",
    nickname: "Terra da Bica",
    altitude: "247 m",
    duration: "A combinar",
    cover: {
      src: bicaDoIpu,
      alt: "Visitante sobre uma rocha diante do paredão da Bica do Ipu",
      legenda: "Bica do Ipu",
      width: 3024,
      height: 4032,
    },
    intro:
      "Ao pé da Serra da Ibiapaba, Ipu abriga as nascentes dos riachos Ipuçaba e Ipuzinho. A Bica do Ipu é o destaque da área de proteção ambiental que leva seu nome.",
    attractions: [
      {
        title: "Bica do Ipu",
        description:
          "Conhecida como Véu de Noiva, a queda d’água tem cerca de 130 metros de altura. O passeio pelas trilhas da Bica do Ipu revela o paredão rochoso e a vista do vale.",
        ...photosFor("ipu/bica_do_ipu"),
      },
    ],
  },
  {
    slug: "cocal-pi",
    name: "Cocal",
    state: "PI",
    nickname: "Norte do Piauí",
    altitude: "160 m",
    duration: "A combinar",
    cover: {
      src: olhoDagua,
      alt: "Águas transparentes do Olho d’Água das Frecheiras entre as árvores",
      legenda: "Olho d’Água das Frecheiras",
      width: 2268,
      height: 4032,
    },
    intro:
      "Em Cocal, no Piauí, o passeio reúne a nascente do Sítio Frecheiras e a Igreja de Nossa Senhora do Rosário.",
    attractions: [
      {
        title: "Olho d’Água das Frecheiras",
        description:
          "A nascente fica em uma propriedade particular, em meio à vegetação. Depois de conhecer as águas calmas e cristalinas do olho d’água, o roteiro segue para a Igreja de Nossa Senhora do Rosário.",
        ...photosFor("cocal-pi/olho_dagua"),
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
