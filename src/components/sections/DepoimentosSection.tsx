import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";
import { Reveal, SplitHeading } from "@/animations";

export function DepoimentosSection() {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const current = TESTIMONIALS[active];

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActive((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      id="depoimentos"
      className="bg-forest-deep text-white py-24 lg:py-36 overflow-hidden border-t border-white/10 scroll-mt-16"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Depoimentos de viajantes"
    >
      <div className="container-editorial">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-12 border-b border-white/15">
          <div>
            <Reveal variante="fade">
              <p className="eyebrow text-fog mb-3">04 — Avaliações Reais</p>
            </Reveal>
            <SplitHeading
              className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white"
              stagger={0.12}
            >
              Quem já subiu a serra <br />
              <em className="text-fog italic">com a gente.</em>
            </SplitHeading>
          </div>

          <Reveal variante="fade" delay={0.2}>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                aria-label="Depoimento anterior"
                className="p-3 border border-white/20 hover:border-fog hover:text-fog transition-colors focus-visible:outline-2 focus-visible:outline-fog"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Próximo depoimento"
                className="p-3 border border-white/20 hover:border-fog hover:text-fog transition-colors focus-visible:outline-2 focus-visible:outline-fog"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid lg:grid-cols-12 gap-12 items-center">
          {/* Moldura da foto com carimbo de passaporte */}
          <Reveal variante="up" y={44} className="lg:col-span-5 relative">
            <div className="relative aspect-4/5 overflow-hidden bg-white/5 border border-white/20 shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.img
                  key={active}
                  src={current.image}
                  alt={`Foto de viagem com ${current.name}`}
                  className="absolute inset-0 w-full h-full object-cover"
                  initial={{ opacity: 0, scale: reduce ? 1 : 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8 }}
                />
              </AnimatePresence>

              {/* Selo com carimbo de passaporte */}
              <div className="absolute top-6 left-6 rotate-[-10deg] border-2 border-fog text-fog rounded-full size-24 grid place-items-center text-center font-mono text-[9px] uppercase tracking-widest bg-forest-deep/80 backdrop-blur-sm pointer-events-none shadow-md">
                Passaport
                <br />
                Ibiapaba
                <br />★ CE ★
              </div>
            </div>
          </Reveal>

          {/* Citação do depoimento e detalhes */}
          <Reveal variante="up" y={40} delay={0.15} className="lg:col-span-7 space-y-8 lg:pl-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: reduce ? 0 : 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-1 text-fog">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="size-5 fill-current" />
                  ))}
                  <span className="ml-3 font-mono text-xs text-white/60 uppercase tracking-widest">
                    Avaliação 5.0
                  </span>
                </div>

                <div className="relative">
                  <Quote className="size-10 text-white/20 -mb-4 pointer-events-none" />
                  <blockquote className="font-serif text-2xl sm:text-3xl lg:text-4xl leading-snug font-light italic text-white/95">
                    “{current.text}”
                  </blockquote>
                </div>

                <div className="pt-4 border-t border-white/15 flex items-center justify-between">
                  <div>
                    <p className="font-serif text-xl text-white font-semibold">{current.name}</p>
                    <p className="font-mono text-xs text-white/60 uppercase tracking-wider">
                      {current.from}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-fog">
                    0{active + 1} / 0{TESTIMONIALS.length}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Indicadores / Pontos de paginação */}
            <div className="flex gap-2 pt-4">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  aria-label={`Ir para depoimento ${idx + 1}`}
                  onClick={() => setActive(idx)}
                  className={`h-1.5 transition-all duration-300 ${
                    idx === active ? "w-10 bg-fog" : "w-4 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
