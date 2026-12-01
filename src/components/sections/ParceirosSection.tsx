import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PARTNERS } from "@/data/partners";
import { WHATSAPP_LINK } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Reveal, SplitHeading } from "@/animations";

const DESCRIPTIONS = [
  "Uma pausa para descobrir os sabores da serra, do café da tarde à mesa compartilhada.",
  "Encontros, sabores locais e bons momentos depois de um dia de descobertas.",
  "A serra também é lugar de descansar. Encontre uma estadia para o seu jeito de viajar.",
  "Do caminho até a serra aos deslocamentos do roteiro, organize sua viagem com a gente.",
];

export function ParceirosSection() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const partner = PARTNERS[active];
  const description = DESCRIPTIONS[active];
  const requestLink = `${WHATSAPP_LINK.split("?")[0]}?text=${encodeURIComponent(`Olá! Gostaria de indicações de ${partner.label.toLowerCase()} na Serra da Ibiapaba.`)}`;

  return (
    <section
      id="parceiros"
      data-bondinho-section
      data-bondinho="show"
      data-bondinho-tone="paper"
      data-section-number="05"
      data-section-label="Conexões locais"
      aria-labelledby="parceiros-titulo"
      className="bg-fog text-petrol"
    >
      <div className="container-editorial py-20 lg:py-28">
        <Reveal variante="fade">
          <div className="chapter-kicker text-forest-mat">
            <span>05 / Conexões locais</span>
            <span className="hidden sm:block">Quem faz a serra acontecer</span>
          </div>
        </Reveal>
        <div className="mt-8 grid items-end gap-6 border-b border-petrol/15 pb-10 lg:grid-cols-12 lg:gap-12">
          <SplitHeading
            id="parceiros-titulo"
            className="chapter-title text-petrol lg:col-span-7"
            stagger={0.12}
          >
            A viagem também
            <br />
            acontece <em className="text-forest-mat">por aqui.</em>
          </SplitHeading>
          <Reveal variante="up" delay={0.25} className="lg:col-span-5 lg:justify-self-end">
            <p className="max-w-lg leading-relaxed text-sage-text">
              À mesa, na hospedagem ou pelo caminho: conheça as pessoas e os lugares que deixam a
              experiência na Ibiapaba mais próxima.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-7 md:mt-14 md:grid-cols-12 md:gap-8 lg:gap-10">
          <Reveal
            variante="up"
            stagger={0.07}
            role="group"
            aria-label="Escolha uma conexão local"
            className="flex flex-col border-t border-petrol/20 md:col-span-4"
          >
            {PARTNERS.map((item, i) => {
              const isActive = active === i;
              return (
                <button
                  key={item.label}
                  type="button"
                  aria-pressed={isActive}
                  aria-controls="partner-feature"
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`group flex w-full items-center gap-4 border-b border-petrol/20 py-5 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-forest-mat sm:py-6 ${
                    isActive ? "text-forest-mat" : "text-petrol hover:text-forest-mat"
                  }`}
                >
                  <span className="w-7 shrink-0 font-mono text-[10px] text-forest-mat/70">
                    0{i + 1}
                  </span>
                  <span
                    className={`flex-1 font-serif text-2xl transition-transform sm:text-3xl ${
                      isActive ? "translate-x-1" : "group-hover:translate-x-1"
                    }`}
                  >
                    {item.label}
                  </span>
                  <ArrowUpRight
                    className={`size-4 shrink-0 transition-transform ${
                      isActive ? "-translate-y-0.5 translate-x-0.5" : "opacity-45"
                    }`}
                  />
                </button>
              );
            })}

            <p className="mt-5 font-mono text-[9px] uppercase tracking-wider text-sage-text">
              Selecione uma categoria para ver indicações
            </p>

            <Button
              asChild
              variant="link"
              className="chapter-link mt-7 h-auto justify-start p-0 text-forest-mat hover:text-forest-deep"
            >
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                Conversar sobre minha viagem <ArrowUpRight />
              </a>
            </Button>
          </Reveal>

          <Reveal
            variante="scale"
            delay={0.12}
            id="partner-feature"
            aria-live="polite"
            className="relative isolate min-h-105 overflow-hidden bg-petrol sm:min-h-125 md:col-span-8 md:min-h-125 lg:min-h-140"
          >
            <AnimatePresence initial={false} mode="wait">
              <motion.img
                key={partner.label}
                src={partner.image}
                alt={partner.label}
                loading="lazy"
                decoding="async"
                initial={reduce ? false : { opacity: 0, scale: 1.035 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.55 }}
                className="absolute inset-0 size-full object-cover"
              />
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#102720]/95 via-[#102720]/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-9 lg:p-11">
              <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-fog">
                <span>Rede local</span>
                <span className="h-px w-8 bg-fog/60" />
                <span>
                  0{active + 1} / 0{PARTNERS.length}
                </span>
              </div>
              <h3 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
                {partner.label}
              </h3>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/85">{description}</p>
              <Button
                asChild
                variant="link"
                className="chapter-link mt-4 h-auto p-0 text-white hover:text-fog"
              >
                <a href={requestLink} target="_blank" rel="noopener noreferrer">
                  Pedir indicações <ArrowUpRight />
                </a>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
