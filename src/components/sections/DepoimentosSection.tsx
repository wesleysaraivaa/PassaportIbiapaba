import { useEffect, useRef, useState, type SetStateAction } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Reveal } from "@/animations";
import { TESTIMONIALS } from "@/data/testimonials";
import "@/styles/depoimentos.css";
import { useSectionImages } from "./useSectionImages";

export function DepoimentosSection() {
  const { ref, near } = useSectionImages();
  const [active, setActive] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const carousel = useRef<HTMLDivElement>(null);
  const isInView = useInView(carousel, { amount: 0.3 });
  const reduce = useReducedMotion();
  const total = TESTIMONIALS.length;
  const current = TESTIMONIALS[active];
  const autoplay = isPlaying && !reduce && total > 1;
  const shouldRotate = autoplay && isInView && !isHovered;

  useEffect(() => {
    if (!shouldRotate) return;

    const timer = window.setInterval(() => {
      setActive((index) => (index + 1) % total);
    }, 8000);

    return () => window.clearInterval(timer);
  }, [shouldRotate, total]);

  if (!current) return null;

  function selectTestimonial(selection: SetStateAction<number>) {
    setIsPlaying(false);
    setActive(selection);
  }

  function moveTestimonial(offset: number) {
    selectTestimonial((index) => (index + offset + total) % total);
  }

  return (
    <section
      ref={ref}
      data-fundo={near}
      id="depoimentos"
      data-tom="verde"
      aria-labelledby="depoimentos-titulo"
      className="depoimentos scroll-mt-16"
    >
      <div className="container-editorial">
        <h2 id="depoimentos-titulo" className="depoimentos-titulo">
          Relatos de viagem <em>pela Ibiapaba</em>
        </h2>

        <div
          ref={carousel}
          role="group"
          aria-label="Carrossel de depoimentos"
          className="depoimentos-montagem"
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") setIsHovered(true);
          }}
          onPointerLeave={(event) => {
            if (event.pointerType === "mouse") setIsHovered(false);
          }}
          onFocusCapture={(event) => {
            if (
              event.target.matches(":focus-visible") &&
              !event.currentTarget.contains(event.relatedTarget)
            ) {
              setIsPlaying(false);
            }
          }}
        >
          <div className="depoimentos-papel">
            <p className="depoimentos-nota">Relatos ilustrativos</p>
            <div
              id="depoimentos-relato"
              aria-live={autoplay ? "off" : "polite"}
              aria-atomic="true"
              className="depoimentos-relatos"
            >
              {TESTIMONIALS.map(({ name, from, text }, index) => (
                <figure key={name} aria-hidden={index !== active} className="depoimentos-relato">
                  <blockquote>
                    <p>“{text}”</p>
                  </blockquote>
                  <figcaption>
                    <strong>{name}</strong>
                    <span>{from}</span>
                  </figcaption>
                </figure>
              ))}
            </div>

            {total > 1 && (
              <div className="depoimentos-controles">
                <div role="group" aria-label="Escolher depoimento" className="depoimentos-botoes">
                  {TESTIMONIALS.map(({ name }, index) => (
                    <button
                      key={name}
                      type="button"
                      aria-label={`Depoimento ${index + 1} de ${total}`}
                      aria-pressed={index === active}
                      aria-controls="depoimentos-relato"
                      className="depoimentos-pagina"
                      onClick={() => selectTestimonial(index)}
                    />
                  ))}
                </div>
                <div role="group" aria-label="Navegação dos relatos" className="depoimentos-botoes">
                  <button
                    type="button"
                    aria-label="Depoimento anterior"
                    aria-controls="depoimentos-relato"
                    className="depoimentos-botao"
                    onClick={() => moveTestimonial(-1)}
                  >
                    <ChevronLeft aria-hidden="true" size={19} strokeWidth={1.5} />
                  </button>
                  {!reduce && (
                    <button
                      type="button"
                      aria-label={isPlaying ? "Pausar rotação dos relatos" : "Reproduzir relatos"}
                      aria-controls="depoimentos-relato"
                      className="depoimentos-botao"
                      onClick={() => setIsPlaying((playing) => !playing)}
                    >
                      {isPlaying ? (
                        <Pause aria-hidden="true" size={17} strokeWidth={1.5} />
                      ) : (
                        <Play aria-hidden="true" size={17} strokeWidth={1.5} />
                      )}
                    </button>
                  )}
                  <button
                    type="button"
                    aria-label="Próximo depoimento"
                    aria-controls="depoimentos-relato"
                    className="depoimentos-botao"
                    onClick={() => moveTestimonial(1)}
                  >
                    <ChevronRight aria-hidden="true" size={19} strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            )}
          </div>

          <Reveal y={14} duration={0.55} className="depoimentos-vista">
            <figure className="depoimentos-moldura">
              {TESTIMONIALS.map(({ name, image }, index) => (
                <img
                  key={name}
                  src={image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  data-ativa={index === active}
                  className="depoimentos-foto"
                />
              ))}
              <figcaption>{current.imageLabel}</figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
