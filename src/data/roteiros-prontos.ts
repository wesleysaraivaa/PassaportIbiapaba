import cachoeiras from "@/assets/roteiros/cachoeiras-da-ibiapaba.webp";
import engenhos from "@/assets/roteiros/rota-dos-engenhos.webp";
import pedal from "@/assets/roteiros/rota-do-pedal.webp";
import ubajara from "@/assets/roteiros/ubajara-em-um-dia.webp";

const transferServices = ["Guia", "Transfer", "Fotos", "Taxas de visitação"];

export type RoteiroPronto = {
  id: string;
  title: string;
  location: string;
  schedule: string;
  image: { src: string; width: number; height: number };
  imagePosition: string;
  imageScale?: number;
  summary: string;
  stops: { name: string; description: string }[];
  included: string[];
};

export const ROTEIROS_PRONTOS: RoteiroPronto[] = [
  {
    id: "ubajara-em-um-dia",
    title: "Ubajara em um dia",
    location: "Ubajara",
    schedule: "Das 9h às 16h",
    image: { src: ubajara, width: 910, height: 1600 },
    imagePosition: "center 29%",
    summary: "Bondinho, gruta, cachoeira e mirantes em um roteiro com saída de Ubajara.",
    stops: [
      {
        name: "Parque Nacional de Ubajara",
        description:
          "Explore o Parque Nacional, com passagem pelo bondinho e pela Gruta de Ubajara.",
      },
      {
        name: "Cachoeira e Mirante da Pinguruta",
        description: "Conheça uma cachoeira da região e contemple a paisagem da serra no mirante.",
      },
      {
        name: "Fazenda Santo Expedito",
        description: "Uma parada entre as flores cultivadas na serra.",
      },
    ],
    included: transferServices,
  },
  {
    id: "rota-dos-engenhos",
    title: "Rota dos Engenhos",
    location: "Viçosa do Ceará",
    schedule: "Das 9h às 17h",
    image: { src: engenhos, width: 900, height: 1600 },
    imagePosition: "center 29.5%",
    imageScale: 1.08,
    summary: "Conheça as tradições dos engenhos e as cachaças produzidas na região de Viçosa.",
    stops: [
      {
        name: "Cachaçaria Mapirunga",
        description: "Conheça a cachaçaria e seus rótulos.",
      },
      {
        name: "Engenho Nogueira",
        description: "Visite um dos engenhos da região e conheça sua tradição de produção.",
      },
      {
        name: "Cachaça Aviador",
        description: "Descubra mais um rótulo regional no percurso.",
      },
    ],
    included: transferServices,
  },
  {
    id: "cachoeiras-da-ibiapaba",
    title: "Cachoeiras da Ibiapaba",
    location: "Ubajara",
    schedule: "Horário a combinar",
    image: { src: cachoeiras, width: 900, height: 1600 },
    imagePosition: "center 29%",
    summary: "Um percurso pela Pinguruta e pelas quedas d’água da trilha da Cachoeira do Frade.",
    stops: [
      {
        name: "Pinguruta",
        description: "Conheça a cachoeira e a vista da serra a partir do mirante.",
      },
      {
        name: "Pulo do Bêbado e Lajeiro",
        description: "Duas paradas de banho ao longo da trilha na zona rural de Ubajara.",
      },
      {
        name: "Cachoeira do Frade",
        description: "A trilha leva à queda d’água de aproximadamente 12 metros.",
      },
    ],
    included: transferServices,
  },
  {
    id: "rota-do-pedal",
    title: "Rota do Pedal",
    location: "Serra da Ibiapaba",
    schedule: "Horário a combinar",
    image: { src: pedal, width: 900, height: 1600 },
    imagePosition: "center 34%",
    imageScale: 1.15,
    summary: "Pedale pelas trilhas da serra com guia, com passagem por mirantes e cachoeiras.",
    stops: [
      {
        name: "Café com Graxa",
        description: "O ponto de partida da rota e de encontro com o guia.",
      },
      {
        name: "Trilhas da Ibiapaba",
        description: "Percorra caminhos da serra de bicicleta e conheça histórias da região.",
      },
      {
        name: "Mirantes, cachoeiras e café",
        description: "O guia combina as paradas e o horário do percurso com o grupo.",
      },
    ],
    included: ["Guia", "Bicicleta", "Capacete", "Taxas de visitação"],
  },
];
