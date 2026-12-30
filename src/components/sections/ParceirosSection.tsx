import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/animations";
import { PARTNERS } from "@/data/partners";
import { WHATSAPP_LINK } from "@/data/site";
import "@/styles/parceiros.css";
import { useSectionImages } from "./useSectionImages";

export function ParceirosSection() {
  const { ref, near } = useSectionImages();
  const [active, setActive] = useState(0);
  const partner = PARTNERS[active];

  if (!partner) return null;

  const whatsapp = WHATSAPP_LINK.split("?")[0];
  const message = `Olá! Gostaria de indicações de ${partner.label.toLowerCase()} na Serra da Ibiapaba.`;
  const requestLink = `${whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <section
      ref={ref}
      data-fundo={near}
      id="parceiros"
      data-tom="verde"
      data-bondinho-section
      data-bondinho="show"
      data-bondinho-tone="paper"
      data-section-number="06"
      data-section-label="Conexões locais"
      aria-labelledby="parceiros-titulo"
      className="parceiros scroll-mt-16"
    >
      <div className="container-editorial parceiros-corpo">
        <div className="parceiros-intro">
          <h2 id="parceiros-titulo" className="parceiros-titulo">
            Onde comer, ficar <em>e circular na serra</em>
          </h2>
          <p>
            Nossa equipe indica lugares e serviços na Ibiapaba conforme as paradas do seu roteiro.
          </p>
        </div>

        <div className="parceiros-categorias">
          <div role="group" aria-label="Categorias de serviços locais" className="parceiros-opcoes">
            {PARTNERS.map(({ label }, index) => (
              <button
                key={label}
                type="button"
                aria-pressed={active === index}
                aria-controls="partner-feature"
                className="parceiros-opcao"
                onClick={() => setActive(index)}
              >
                <span>{label}</span>
                <ArrowRight aria-hidden="true" size={17} strokeWidth={1.5} />
              </button>
            ))}
          </div>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="parceiros-conversa"
          >
            <span>Conversar sobre minha viagem</span>
            <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.5} />
          </a>
        </div>

        <div className="parceiros-painel">
          <div id="partner-feature" className="parceiros-ficha">
            <div aria-live="polite" aria-atomic="true" className="parceiros-detalhes">
              {PARTNERS.map(({ label, description }, index) => (
                <div key={label} aria-hidden={active !== index} className="parceiros-detalhe">
                  <h3>{label}</h3>
                  <p>{description}</p>
                </div>
              ))}
            </div>
            <a
              href={requestLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Pedir indicações de ${partner.label.toLowerCase()} no WhatsApp`}
              className="parceiros-cta"
            >
              <span>Pedir indicações</span>
              <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.5} />
            </a>
          </div>

          <Reveal y={14} duration={0.55} className="parceiros-visual">
            <figure className="parceiros-moldura">
              <div className="parceiros-fotografias">
                {PARTNERS.map(({ label, image, imageAlt, imagePosition }, index) => (
                  <img
                    key={label}
                    src={image}
                    alt={imageAlt}
                    aria-hidden={active !== index}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: imagePosition }}
                    className="parceiros-foto"
                  />
                ))}
              </div>
              <figcaption>{partner.imageLabel}</figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
