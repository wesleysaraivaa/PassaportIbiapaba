import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { GRUTA_UBAJARA_IMAGE } from "@/data/site";

interface AttractionImageSliderProps {
  images: string[];
  alt: string;
}

export function AttractionImageSlider({ images, alt }: AttractionImageSliderProps) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sliderRef, { amount: 0.4 });
  const reducedMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Set<string>>(() => new Set());
  const slides = images.length ? images : [GRUTA_UBAJARA_IMAGE];
  const total = slides.length;
  const isPlaying = total > 1 && isInView && !reducedMotion && !isHovered && !isPaused;

  useEffect(() => {
    if (!isPlaying) return;

    const timer = window.setInterval(() => setCurrentIndex((index) => (index + 1) % total), 3500);
    return () => window.clearInterval(timer);
  }, [isPlaying, total]);

  function moveSlide(step: number) {
    setIsPaused(true);
    setCurrentIndex((index) => (index + step + total) % total);
  }

  return (
    <div
      ref={sliderRef}
      className="cidade-slider"
      role="group"
      aria-label={`Fotos de ${alt}`}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setIsHovered(true);
      }}
      onPointerLeave={() => setIsHovered(false)}
      onFocusCapture={(event) => {
        if (
          event.target.matches(":focus-visible") &&
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setIsPaused(true);
        }
      }}
    >
      {slides.map((src, i) => (
        <div className="cidade-slider-slide" key={i} aria-hidden={i !== currentIndex}>
          {failedImages.has(src) ? (
            <span className="cidade-slider-indisponivel">Foto indisponível</span>
          ) : (
            <img
              src={src}
              alt={`${alt} — foto ${i + 1}`}
              loading="lazy"
              decoding="async"
              onError={() => setFailedImages((failed) => new Set(failed).add(src))}
            />
          )}
        </div>
      ))}

      {total > 1 && (
        <>
          <div className="cidade-slider-sombra" aria-hidden="true" />
          <button
            type="button"
            className="cidade-slider-seta cidade-slider-anterior"
            onClick={() => moveSlide(-1)}
            aria-label="Foto anterior"
          >
            <ChevronLeft size={19} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="cidade-slider-seta cidade-slider-seguinte"
            onClick={() => moveSlide(1)}
            aria-label="Próxima foto"
          >
            <ChevronRight size={19} aria-hidden="true" />
          </button>

          <div className="cidade-slider-barra">
            {!reducedMotion && (
              <button
                type="button"
                className="cidade-slider-pausa"
                aria-label={isPaused ? "Iniciar rotação das fotos" : "Pausar rotação das fotos"}
                onClick={() => setIsPaused((paused) => !paused)}
              >
                {isPaused ? (
                  <Play size={14} aria-hidden="true" />
                ) : (
                  <Pause size={14} aria-hidden="true" />
                )}
              </button>
            )}
            <div className="cidade-slider-paginacao">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Ver foto ${i + 1}`}
                  aria-pressed={i === currentIndex}
                  onClick={() => {
                    setIsPaused(true);
                    setCurrentIndex(i);
                  }}
                />
              ))}
            </div>
            <span className="cidade-slider-contagem" aria-live={isPlaying ? "off" : "polite"}>
              {currentIndex + 1} / {total}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
