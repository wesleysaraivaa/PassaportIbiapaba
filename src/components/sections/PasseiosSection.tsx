import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "@/animations";
import { GRUTA_UBAJARA_IMAGE } from "@/data/site";
import paredoes from "@/assets/passeios/paredoes-de-janeiro.jpg";
import flores from "@/assets/passeios/rota-das-flores.jpg";
import "@/styles/passeios.css";

export function PasseiosSection() {
  return (
    <section id="passeios" aria-labelledby="passeios-titulo" className="passeios scroll-mt-16">
      <div className="container-editorial">
        <div className="passeios-cabecalho">
          <h2 id="passeios-titulo" className="passeios-titulo">
            Da gruta ao <em>alto da serra</em>
          </h2>
          <div>
            <p className="passeios-resumo">
              Conheça a Ibiapaba com guias locais. Além do bondinho e das cachoeiras de Ubajara, há
              visitas à Viçosa histórica e às fazendas de flores de São Benedito.
            </p>
            <Link to="/passeios#passeios-guiados" className="passeios-cta">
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
            <img
              src={GRUTA_UBAJARA_IMAGE}
              alt="Formações rochosas iluminadas no interior da Gruta de Ubajara"
              width={2560}
              height={1707}
              loading="lazy"
              decoding="async"
            />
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
