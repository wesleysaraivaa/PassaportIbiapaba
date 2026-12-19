import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { BONDINHO_INFO, WHATSAPP_LINK } from "@/data/site";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function BondinhoModal({ open, onOpenChange }: Props) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onOpenChange]);

  const initial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 };
  const animate = prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 };
  const exit = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="bondinho-modal-title"
        >
          {/* Fundo escuro com desfoque */}
          <button
            aria-label="Fechar"
            onClick={() => onOpenChange(false)}
            className="absolute inset-0 bg-ink/90 backdrop-blur-md"
          />
          <div className="pointer-events-none absolute inset-0 grain-overlay opacity-50" />

          <motion.div
            className="relative z-10 w-full max-w-6xl max-h-[92vh] overflow-y-auto bg-paper text-ink shadow-2xl"
            initial={initial}
            animate={animate}
            exit={exit}
            transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <button
              onClick={() => onOpenChange(false)}
              aria-label="Fechar"
              className="absolute top-3 right-3 z-20 w-10 h-10 flex items-center justify-center bg-ink text-paper hover:bg-gold hover:text-ink transition-colors"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr]">
              {/* Vídeo */}
              <div className="relative bg-ink flex items-center justify-center min-h-[50vh] lg:min-h-[70vh]">
                <div className="relative w-full h-full aspect-9/16 max-h-[80vh] mx-auto">
                  <iframe
                    src={`https://www.youtube.com/embed/${BONDINHO_INFO.videoId}?autoplay=1&mute=1&playsinline=1&rel=0`}
                    title="Descida no bondinho de Ubajara"
                    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full"
                  />
                </div>
              </div>

              {/* Informações */}
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <p className="font-mono text-[10px] tracking-widest uppercase text-gold">
                  — {BONDINHO_INFO.eyebrow}
                </p>
                <h2
                  id="bondinho-modal-title"
                  className="mt-4 font-serif text-4xl lg:text-5xl leading-[1.05]"
                >
                  {BONDINHO_INFO.title}
                </h2>
                <p className="mt-6 text-sm lg:text-base text-ink/75 leading-relaxed">
                  {BONDINHO_INFO.description}
                </p>

                <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-ink/10 pt-6">
                  {BONDINHO_INFO.meta.map((m) => (
                    <div key={m.label}>
                      <dt className="font-mono text-[10px] tracking-widest uppercase text-ink/50">
                        {m.label}
                      </dt>
                      <dd className="mt-1 font-serif text-xl">{m.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-10 flex flex-col sm:flex-row gap-3">
                  <Link
                    to="/passeios/ubajara"
                    onClick={() => onOpenChange(false)}
                    className="group inline-flex items-center justify-center gap-3 bg-ink text-paper hover:bg-gold hover:text-ink px-6 py-4 transition-colors"
                  >
                    <span className="font-mono text-xs uppercase tracking-widest">
                      Ver passeios em Ubajara
                    </span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 border border-ink/30 hover:border-gold hover:text-gold-deep px-6 py-4 transition-colors"
                  >
                    <span className="font-mono text-xs uppercase tracking-widest">
                      Reservar no WhatsApp
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
