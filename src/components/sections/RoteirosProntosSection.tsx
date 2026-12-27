import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Clock, MapPin, MessageCircle, X } from "lucide-react";
import { Reveal } from "@/animations";
import paisagem from "@/assets/parceiros/serra-de-tiangua.webp";
import { Button } from "@/components/ui/button";
import { ROTEIROS_PRONTOS, type RoteiroPronto } from "@/data/roteiros-prontos";
import { getTourWhatsAppLink } from "@/data/site";
import "@/styles/roteiros-prontos.css";
import { useSectionImages } from "./useSectionImages";

function ReservaRoteiroLink({ title, compact = false }: { title: string; compact?: boolean }) {
  return (
    <Button
      asChild
      variant={compact ? "outline" : "default"}
      className={
        compact
          ? "h-11 border-forest-mat/25 bg-transparent px-3.5 text-forest-mat shadow-none hover:bg-fog hover:text-forest-deep focus-visible:ring-2"
          : "h-11 w-full bg-forest-mat text-white hover:bg-forest-deep focus-visible:ring-2"
      }
    >
      <a
        href={getTourWhatsAppLink(title)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Reservar ${title} no WhatsApp`}
      >
        <MessageCircle aria-hidden="true" />
        {compact ? "Reservar" : "Reservar no WhatsApp"}
      </a>
    </Button>
  );
}

export function RoteirosProntosSection() {
  const { ref, near } = useSectionImages();
  const [selected, setSelected] = useState<RoteiroPronto | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selected && dialog && !dialog.open) dialog.showModal();
  }, [selected]);

  function closeRoteiro() {
    dialogRef.current?.close();
    setSelected(null);
    triggerRef.current?.focus({ preventScroll: true });
  }

  return (
    <section
      ref={ref}
      id="roteiros-prontos"
      aria-labelledby="roteiros-prontos-titulo"
      className="roteiros-prontos scroll-mt-16"
    >
      <div className="roteiros-prontos-paisagem" aria-hidden="true">
        {near && (
          <img src={paisagem} alt="" width={580} height={382} loading="lazy" decoding="async" />
        )}
      </div>

      <div className="container-editorial roteiros-prontos-conteudo">
        <Reveal className="roteiros-prontos-cabecalho" y={14} duration={0.6}>
          <h2 id="roteiros-prontos-titulo">
            Roteiros <em>prontos</em>
          </h2>
          <p>
            Escolha como quer conhecer a Ibiapaba. Veja as paradas de cada roteiro e reserve com o
            guia pelo WhatsApp.
          </p>
        </Reveal>

        <div className="roteiros-prontos-grade">
          {ROTEIROS_PRONTOS.map((roteiro) => (
            <article
              key={roteiro.id}
              aria-labelledby={`${roteiro.id}-titulo`}
              className="roteiros-prontos-cartao"
            >
              <Reveal y={10} duration={0.55} start="top 94%" aria-hidden="true">
                <div className="roteiros-prontos-foto">
                  {near && (
                    <img
                      src={roteiro.image.src}
                      width={roteiro.image.width}
                      height={roteiro.image.height}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: roteiro.imagePosition, scale: roteiro.imageScale }}
                    />
                  )}
                </div>
              </Reveal>

              <div className="roteiros-prontos-ficha">
                <div className="roteiros-prontos-meta">
                  <p>
                    <MapPin size={15} aria-hidden="true" />
                    {roteiro.location}
                  </p>
                  <p>
                    <Clock size={15} aria-hidden="true" />
                    {roteiro.schedule}
                  </p>
                </div>
                <h3 id={`${roteiro.id}-titulo`}>{roteiro.title}</h3>
                <p className="roteiros-prontos-resumo">{roteiro.summary}</p>

                <div className="roteiros-prontos-acoes">
                  <Button
                    type="button"
                    onClick={(event) => {
                      triggerRef.current = event.currentTarget;
                      setSelected(roteiro);
                    }}
                    aria-haspopup="dialog"
                    aria-controls="roteiro-pronto-detalhes"
                    aria-label={`Ver roteiro ${roteiro.title}`}
                    className="h-11 bg-forest-mat px-3.5 text-white hover:bg-forest-deep focus-visible:ring-2"
                  >
                    Ver roteiro
                    <ArrowRight aria-hidden="true" />
                  </Button>
                  <ReservaRoteiroLink title={roteiro.title} compact />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog
        id="roteiro-pronto-detalhes"
        ref={dialogRef}
        aria-labelledby="roteiro-pronto-detalhes-titulo"
        className="roteiros-prontos-dialog m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto overscroll-contain border border-forest-mat/20 p-0 text-petrol shadow-2xl backdrop:bg-petrol/70"
        onCancel={(event) => {
          event.preventDefault();
          closeRoteiro();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeRoteiro();
        }}
      >
        {selected && (
          <div>
            <div className="roteiros-prontos-dialog-cabecalho flex items-start justify-between gap-3 border-b border-petrol/15 p-5 sm:p-8">
              <div>
                <p className="eyebrow mb-2">{selected.location}</p>
                <h3 id="roteiro-pronto-detalhes-titulo" className="font-serif text-3xl sm:text-4xl">
                  {selected.title}
                </h3>
                <p className="mt-3 flex items-center gap-2 text-sm text-sage-text">
                  <Clock className="size-4 text-forest-mat" aria-hidden="true" />
                  {selected.schedule}
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="size-11 shrink-0 focus-visible:ring-2"
                aria-label="Fechar detalhes"
                onClick={closeRoteiro}
              >
                <X aria-hidden="true" />
              </Button>
            </div>

            <div className="space-y-6 p-5 sm:p-8">
              <p className="text-sm leading-relaxed text-sage-text">{selected.summary}</p>
              <div>
                <h4 className="font-serif text-xl">Paradas do roteiro</h4>
                <ul className="mt-3 divide-y divide-petrol/10">
                  {selected.stops.map((stop) => (
                    <li key={stop.name} className="flex gap-3 py-3">
                      <MapPin
                        className="mt-0.5 size-4 shrink-0 text-forest-mat"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold">{stop.name}</p>
                        <p className="mt-1 text-sm leading-relaxed text-sage-text">
                          {stop.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-fog p-4 sm:p-5">
                <h4 className="font-serif text-xl">O que está incluído</h4>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {selected.included.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm">
                      <Check className="size-4 shrink-0 text-forest-mat" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm text-sage-text">Alimentação por conta do viajante.</p>
              </div>
              <ReservaRoteiroLink title={selected.title} />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
