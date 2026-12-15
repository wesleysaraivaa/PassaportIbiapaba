import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Clock, MapPin, MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROTEIROS_PRONTOS, type RoteiroPronto } from "@/data/roteiros-prontos";
import { getTourWhatsAppLink } from "@/data/tours";

function ReservaRoteiroLink({ title }: { title: string }) {
  return (
    <Button asChild size="lg" className="h-11 w-full bg-forest-mat text-white hover:bg-forest-deep">
      <a
        href={getTourWhatsAppLink(title)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Reservar ${title} no WhatsApp`}
      >
        <MessageCircle aria-hidden="true" />
        Reservar no WhatsApp
      </a>
    </Button>
  );
}

export function RoteirosProntosSection() {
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
      id="roteiros-prontos"
      aria-labelledby="roteiros-prontos-titulo"
      className="relative z-1 scroll-mt-16 bg-paper py-16 text-petrol sm:py-20 lg:py-28"
    >
      <div className="container-editorial">
        <div className="grid items-end gap-5 border-b border-petrol/15 pb-8 lg:grid-cols-12 lg:gap-8 lg:pb-10">
          <h2
            id="roteiros-prontos-titulo"
            className="font-serif text-[clamp(2.75rem,6vw,5.25rem)] leading-[1.03] lg:col-span-7"
          >
            Roteiros <em className="font-normal text-forest-mat">prontos</em>
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-sage-text sm:text-base lg:col-span-5">
            Escolha como quer conhecer a Ibiapaba. Confira as paradas, veja o que está incluído e
            reserve com o guia pelo WhatsApp.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-10 lg:gap-6 xl:grid-cols-4">
          {ROTEIROS_PRONTOS.map((roteiro) => (
            <article
              key={roteiro.id}
              aria-labelledby={`${roteiro.id}-titulo`}
              className="group flex min-w-0 flex-col border border-petrol/15 bg-mineral text-petrol shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="aspect-2/1 overflow-hidden bg-fog">
                <img
                  src={roteiro.image}
                  alt=""
                  loading="lazy"
                  className="size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                  style={{ objectPosition: roteiro.imagePosition }}
                />
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6 xl:p-5 2xl:p-6">
                <p className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wide text-forest-mat">
                  <MapPin className="size-4 shrink-0" aria-hidden="true" />
                  {roteiro.location}
                </p>
                <h3 id={`${roteiro.id}-titulo`} className="font-serif text-2xl leading-tight">
                  {roteiro.title}
                </h3>
                <p className="mb-5 mt-3 text-sm leading-relaxed text-sage-text">
                  {roteiro.summary}
                </p>

                <div className="mt-auto border-t border-petrol/15 pt-4">
                  <p className="flex items-center gap-2 text-sm text-sage-text">
                    <Clock className="size-4 shrink-0 text-forest-mat" aria-hidden="true" />
                    {roteiro.schedule}
                  </p>
                  <button
                    type="button"
                    onClick={(event) => {
                      triggerRef.current = event.currentTarget;
                      setSelected(roteiro);
                    }}
                    aria-haspopup="dialog"
                    aria-label={`Ver detalhes de ${roteiro.title}`}
                    className="my-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-forest-mat hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-mat"
                  >
                    Ver roteiro
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </button>
                  <ReservaRoteiroLink title={roteiro.title} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="roteiro-pronto-detalhes-titulo"
        className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto overscroll-contain border border-petrol/15 bg-mineral p-0 text-petrol shadow-2xl backdrop:bg-petrol/65"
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
            <div className="flex items-start justify-between gap-3 border-b border-petrol/15 p-5 sm:p-8">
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
                className="size-11 shrink-0"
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
