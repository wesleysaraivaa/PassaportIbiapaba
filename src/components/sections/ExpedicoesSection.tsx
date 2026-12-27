import { ArrowDown } from "lucide-react";
import { Link } from "react-router-dom";
import { SplitHeading } from "@/animations";
import gruta1600 from "@/assets/expedicoes/gruta-ubajara-1600.avif";
import gruta2560 from "@/assets/expedicoes/gruta-ubajara-2560.avif";
import { GRUTA_UBAJARA_IMAGE } from "@/data/site";
import "@/styles/expedicoes.css";

export function ExpedicoesSection() {
  return (
    <section
      id="expedicoes"
      aria-labelledby="expedicoes-titulo"
      className="expedicoes-gruta scroll-mt-16"
    >
      <picture>
        <source type="image/avif" srcSet={`${gruta1600} 1600w, ${gruta2560} 2560w`} sizes="100vw" />
        <img
          className="expedicoes-gruta-foto"
          src={GRUTA_UBAJARA_IMAGE}
          alt=""
          width={2560}
          height={1707}
          loading="lazy"
          fetchPriority="low"
          decoding="async"
        />
      </picture>
      <div className="container-editorial expedicoes-gruta-conteudo">
        <p className="expedicoes-gruta-local">Gruta do Parque Nacional de Ubajara</p>
        <SplitHeading
          id="expedicoes-titulo"
          className="expedicoes-gruta-titulo"
          start="top 93%"
          duration={0.7}
        >
          O céu é só
          <br />
          <em>o começo.</em>
        </SplitHeading>
        <p className="expedicoes-gruta-resumo">
          Do alto do Parque Nacional às águas escondidas entre os paredões, cada passeio revela um
          jeito diferente de atravessar a Ibiapaba.
        </p>
        <Link to="/#roteiros-prontos" className="expedicoes-gruta-cta">
          Ver roteiros prontos
          <ArrowDown size={17} strokeWidth={1.7} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
