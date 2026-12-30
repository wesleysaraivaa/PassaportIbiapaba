import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "@/animations";
import { GRUTA_UBAJARA_IMAGE } from "@/data/site";
import gruta1600 from "@/assets/expedicoes/gruta-ubajara-1600.avif";
import paredoes from "@/assets/passeios/tiangua/paredoes_de_janeiro/paredoes-de-janeiro.webp";
import flores from "@/assets/passeios/sao_benedito/rota_das_flores/rota-das-flores.webp";
import "@/styles/passeios.css";
import { useSectionImages } from "./useSectionImages";

export function PasseiosSection() {
  const { ref, near } = useSectionImages();

  return (
    <section
      ref={ref}
      data-fundo={near}
      id="passeios"
      data-tom="verde"
      aria-labelledby="passeios-titulo"
      className="passeios scroll-mt-16"
    >
      <div className="container-editorial">
        <div className="passeios-cabecalho">
          <h2 id="passeios-titulo" className="passeios-titulo">
            Da gruta ao <em>alto da serra</em>
          </h2>
          <div>
            <p className="passeios-resumo">
              Conheça a Ibiapaba com guias locais. Do bondinho de Ubajara à Bica do Ipu, os passeios
              incluem cachoeiras, mirantes e uma visita ao Olho d’Água das Frecheiras em Cocal, no
              Piauí.
            </p>
            <Link to="/passeios" className="passeios-cta">
              Ver todos os passeios
              <ArrowRight aria-hidden="true" size={18} strokeWidth={1.5} />
            </Link>
          </div>
        </div>

        <Reveal y={16} duration={0.55} className="passeios-galeria">
          <figure className="passeios-foto passeios-foto--panorama">
            <img
              src={paredoes}
              alt="Pessoa sobre os paredões de pedra, com vista para o vale"
              width={733}
              height={715}
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              <span>Tianguá</span>
              <strong>Paredões de Janeiro</strong>
            </figcaption>
          </figure>

          <figure className="passeios-foto passeios-foto--gruta">
            <picture>
              <source type="image/avif" srcSet={gruta1600} />
              <img
                src={GRUTA_UBAJARA_IMAGE}
                alt="Formações rochosas iluminadas no interior da Gruta de Ubajara"
                width={2560}
                height={1707}
                loading="lazy"
                decoding="async"
              />
            </picture>
            <figcaption>
              <span>Ubajara</span>
              <strong>Gruta e bondinho</strong>
            </figcaption>
          </figure>

          <figure className="passeios-foto passeios-foto--flores">
            <img
              src={flores}
              alt="Estufa com fileiras de orquídeas de várias cores"
              width={733}
              height={715}
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              <span>São Benedito</span>
              <strong>Rota das Flores</strong>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
