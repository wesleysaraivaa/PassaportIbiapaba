import { ArrowUpRight, Compass, HeartHandshake, ShieldCheck, Users } from "lucide-react";
import { Reveal } from "@/animations";
import bicaDoIpu from "@/assets/passeios/ipu/bica_do_ipu/bica_do_ipu-ce.webp";
import { ABOUT_IMAGE, WHATSAPP_LINK } from "@/data/site";
import "@/styles/diferenciais.css";
import { useSectionImages } from "./useSectionImages";

const DIFFERENTIALS = [
  {
    icon: Compass,
    title: "Guia nativo de Ubajara",
    description:
      "Nosso fundador guia pela serra há mais de 11 anos e conhece as trilhas e os melhores horários para cada mirante.",
  },
  {
    icon: Users,
    title: "Mais de 30 mil viajantes",
    description: "Já guiamos visitantes do Ceará, de todo o Brasil e de outros países.",
  },
  {
    icon: ShieldCheck,
    title: "Segurança e credenciamento",
    description:
      "Planejamos os passeios com equipamentos adequados, seguro e condutores certificados para o Parque Nacional de Ubajara.",
  },
  {
    icon: HeartHandshake,
    title: "Acolhimento serrano",
    description:
      "Nossa rede local reúne hospedagens, cafés coloniais, engenhos e produtores de flores da Ibiapaba.",
  },
];

const STEPS = [
  {
    title: "Escolha seus passeios",
    description:
      "Compare as atrações de cada cidade e monte um roteiro para os dias da sua viagem.",
  },
  {
    title: "Fale no WhatsApp",
    description:
      "Informe o tamanho do grupo, tire dúvidas sobre o clima e receba a programação com os valores.",
  },
  {
    title: "Suba a serra",
    description: "Encontre seu guia no ponto combinado para começar o passeio.",
  },
];

export function DiferenciaisSection() {
  const { ref, near } = useSectionImages();

  return (
    <section
      ref={ref}
      data-fundo={near}
      id="diferenciais"
      data-tom="verde"
      aria-labelledby="diferenciais-titulo"
      className="diferenciais scroll-mt-16"
    >
      <div className="container-editorial">
        <div className="diferenciais-apresentacao">
          <div className="diferenciais-intro">
            <h2 id="diferenciais-titulo" className="diferenciais-titulo">
              Guiado por quem vive <em>e ama esta serra</em>
            </h2>
            <p>
              O Passaport Ibiapaba nasceu em Ubajara, da vontade de compartilhar as trilhas, grutas
              e mirantes da chapada com quem visita a região.
            </p>
          </div>

          <Reveal y={16} duration={0.55} className="diferenciais-experiencia">
            <figure className="diferenciais-retrato">
              <img
                src={bicaDoIpu}
                alt="Visitante sobre uma rocha com vista para o vale e o paredão da serra"
                width={3024}
                height={4032}
                loading="lazy"
                decoding="async"
                className="diferenciais-foto"
              />
              <img
                src={ABOUT_IMAGE}
                alt=""
                width={325}
                height={455}
                loading="lazy"
                decoding="async"
                className="diferenciais-passaporte"
              />
              <figcaption>Bica do Ipu</figcaption>
            </figure>
            <blockquote className="diferenciais-missao">
              <p>
                “Nossa missão é mostrar a beleza da serra com respeito à natureza, segurança e o
                calor humano de quem nasceu aqui.”
              </p>
            </blockquote>
          </Reveal>

          <ul role="list" className="diferenciais-lista">
            {DIFFERENTIALS.map(({ icon: Icon, title, description }) => (
              <li key={title}>
                <Icon aria-hidden="true" size={20} strokeWidth={1.5} />
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <section
          aria-labelledby="diferenciais-reserva-titulo"
          className="diferenciais-reserva"
          data-tom="azul"
        >
          <h3 id="diferenciais-reserva-titulo">Como agendar sua experiência</h3>
          <Reveal y={12} duration={0.5}>
            <ol role="list" className="diferenciais-passos">
              {STEPS.map(({ title, description }, index) => (
                <li key={title}>
                  <span aria-hidden="true">{index + 1}</span>
                  <div>
                    <h4>{title}</h4>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="diferenciais-cta"
          >
            Conversar no WhatsApp
            <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.5} />
          </a>
        </section>
      </div>
    </section>
  );
}
