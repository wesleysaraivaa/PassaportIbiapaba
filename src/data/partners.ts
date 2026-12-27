import cafe from "@/assets/passeios/sao_benedito/cafe_com_rosas/cafe-com-rosas.webp";
import licores from "@/assets/passeios/vicosa/casa_dos_licores/casa-dos-licores.webp";
import sitio from "@/assets/parceiros/sitio-do-bosco.webp";
import serra from "@/assets/parceiros/serra-de-tiangua.webp";

export type Partner = {
  label: string;
  description: string;
  image: string;
  imageAlt: string;
  imageLabel: string;
  imagePosition: string;
};

export const PARTNERS: Partner[] = [
  {
    label: "Restaurantes",
    description: "Encontre cafés, comida regional e lugares para almoçar entre os passeios.",
    image: cafe,
    imageAlt: "Pratos e bebidas servidos à mesa no Café com Rosas",
    imageLabel: "Café com Rosas, São Benedito",
    imagePosition: "50% 64%",
  },
  {
    label: "Barzinhos",
    description: "Descubra onde passar o fim do dia e experimentar os licores e cachaças da serra.",
    image: licores,
    imageAlt: "Garrafas artesanais sobre uma mesa e uma fotografia antiga emoldurada",
    imageLabel: "Casa dos Licores, Viçosa do Ceará",
    imagePosition: "50% 48%",
  },
  {
    label: "Hotéis & Pousadas",
    description: "Encontre uma estadia perto das paradas que você quer incluir no roteiro.",
    image: sitio,
    imageAlt: "Uma bebida numa mesa ao ar livre, com o terraço do Sítio do Bosco ao fundo",
    imageLabel: "Sítio do Bosco, Tianguá",
    imagePosition: "50% 58%",
  },
  {
    label: "Locomoção",
    description: "Saiba como chegar à serra e se deslocar entre as cidades e os passeios.",
    image: serra,
    imageAlt: "Pessoa caminhando na grama com vista para as encostas de Tianguá",
    imageLabel: "Serra da Ibiapaba, Tianguá",
    imagePosition: "50% 54%",
  },
];
