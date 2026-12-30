import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import "@/styles/cidade-slider.css";

interface AttractionImageSliderProps {
  images: string[];
  alt: string;
}

export function AttractionImageSlider({ images, alt }: AttractionImageSliderProps) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sliderRef, { amount: 0.4 });
  const reducedMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [requestedIndex, setRequestedIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [status, setStatus] = useState<Record<string, "loaded" | "failed">>({});
  const total = images.length;
  const nextIndex = (currentIndex + 1) % total;
  const previousIndex = (currentIndex - 1 + total) % total;
  const requestedStatus = status[images[requestedIndex]];
  const isPlaying =
    total > 1 && isInView && !reducedMotion && !isHovered && !isPaused && !!requestedStatus;

  useEffect(() => {
    if (requestedStatus) setCurrentIndex(requestedIndex);
  }, [requestedIndex, requestedStatus]);

  useEffect(() => {
    if (!isPlaying) return;

    const timer = window.setTimeout(() => setRequestedIndex(nextIndex), 3500);
    return () => window.clearTimeout(timer);
  }, [isPlaying, nextIndex]);

  function moveSlide(step: number) {
    setIsPaused(true);
    setRequestedIndex((index) => (index + step + total) % total);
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
      {images.map((src, i) => {
        const neighbor = isInView && (i === previousIndex || i === nextIndex);
        const shouldLoad = i === requestedIndex || i === currentIndex || status[src] || neighbor;

        return (
          <div
            className="cidade-slider-slide"
            key={src}
            aria-hidden={i !== currentIndex}
            hidden={!shouldLoad}
          >
            {status[src] === "failed" ? (
              <span className="cidade-slider-indisponivel">Foto indisponível</span>
            ) : (
              <img
                src={src}
                alt={`${alt} — foto ${i + 1}`}
                loading="lazy"
                decoding="async"
                onLoad={() => setStatus((current) => ({ ...current, [src]: "loaded" }))}
                onError={() => setStatus((current) => ({ ...current, [src]: "failed" }))}
              />
            )}
          </div>
        );
      })}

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
              {images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  aria-label={`Ver foto ${i + 1}`}
                  aria-pressed={i === currentIndex}
                  onClick={() => {
                    setIsPaused(true);
                    setRequestedIndex(i);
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
