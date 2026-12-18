import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { GRUTA_UBAJARA_IMAGE } from "@/data/site";

interface AttractionImageSliderProps {
  images: string[];
  alt: string;
  aspectRatio?: string;
  className?: string;
  autoPlayInterval?: number;
}

export function AttractionImageSlider({
  images,
  alt,
  aspectRatio = "aspect-[16/11]",
  className = "",
  autoPlayInterval = 3500,
}: AttractionImageSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const safeImages = images && images.length > 0 ? images : [GRUTA_UBAJARA_IMAGE];
  const total = safeImages.length;

  // Auto-play suave com rotação contínua
  useEffect(() => {
    if (total <= 1 || isHovered) return;

    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, autoPlayInterval);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [total, isHovered, autoPlayInterval]);

  const handlePrev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const handleDotClick = (index: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex(index);
  };

  return (
    <div
      className={`relative overflow-hidden group select-none ${aspectRatio} ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Camadas de Imagens com Crossfade */}
      {safeImages.map((imgSrc, idx) => {
        const isActive = idx === currentIndex;
        return (
          <div
            key={imgSrc + idx}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <img
              src={imgSrc}
              alt={`${alt} — foto ${idx + 1}`}
              className="w-full h-full object-cover transition-transform duration-1400 group-hover:scale-105"
              loading="lazy"
            />
          </div>
        );
      })}

      {/* Degradê de proteção de contraste inferior */}
      <div className="pointer-events-none absolute inset-0 z-20 bg-linear-to-t from-petrol/80 via-transparent to-transparent" />

      {/* Controles de Navegação (se tiver mais de 1 foto) */}
      {total > 1 && (
        <>
          {/* Botão Anterior */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Foto anterior"
            className="absolute left-2 top-1/2 -translate-y-1/2 z-30 size-8 bg-petrol/60 hover:bg-forest-mat text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm"
          >
            <ChevronLeft className="size-4" />
          </button>

          {/* Botão Próximo */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Próxima foto"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-30 size-8 bg-petrol/60 hover:bg-forest-mat text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm"
          >
            <ChevronRight className="size-4" />
          </button>

          {/* Indicador Numérico Discreto no Canto Superior Direito */}
          <div className="absolute top-3 right-3 z-30 px-2 py-0.5 bg-petrol/70 backdrop-blur-sm font-mono text-[9px] text-white tracking-widest uppercase">
            0{currentIndex + 1} / 0{total}
          </div>

          {/* Barrinhas / Dots de Paginação */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5">
            {safeImages.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={(e) => handleDotClick(i, e)}
                aria-label={`Ver foto ${i + 1}`}
                className={`h-1 transition-all duration-300 ${
                  i === currentIndex ? "w-5 bg-paper" : "w-1.5 bg-paper/40 hover:bg-paper/70"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
