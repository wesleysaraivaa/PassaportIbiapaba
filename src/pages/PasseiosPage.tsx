import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/button";
import { Parallax, Reveal, SplitHeading } from "@/animations";
import { CITIES } from "@/data/site";
import { FEATURED_TOURS, getTourWhatsAppLink } from "@/data/tours";

export function PasseiosPage() {
  const { hash } = useLocation();
  const passeiosTitulo = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    document.title = "Passeios — Passaport Ibiapaba";
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        "Passeios guiados e atrações em Ubajara, Tianguá, Viçosa do Ceará e São Benedito, na Serra da Ibiapaba.",
      );
  }, []);

  useEffect(() => {
    if (hash === "#passeios-guiados") {
      passeiosTitulo.current?.focus({ preventScroll: true });
    }
  }, [hash]);

  return (
    <PageShell>
      {/* Introdução */}
      <section className="container-editorial pt-32 pb-16 lg:pt-44 lg:pb-24">
        <Reveal variante="fade">
          <div className="chapter-kicker">
            <span>Galeria de destinos</span>
            <span className="hidden sm:block">A serra em quatro paisagens</span>
          </div>
        </Reveal>
        <div className="mt-10 grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <SplitHeading
            as="h1"
            className="display-serif text-6xl text-petrol sm:text-7xl lg:col-span-7 lg:text-[8.5rem]"
            stagger={0.13}
          >
            Passeios na <em className="text-forest-mat">Ibiapaba</em>
          </SplitHeading>
          <Reveal variante="up" delay={0.3} className="lg:col-span-5 lg:justify-self-end">
            <p className="max-w-md leading-relaxed text-muted-foreground">
              Escolha um passeio guiado ou explore as atrações por cidade.
            </p>
          </Reveal>
        </div>
      </section>

      <section
        id="passeios-guiados"
        aria-labelledby="passeios-guiados-titulo"
        className="scroll-mt-24 border-t border-border bg-paper/60"
      >
        <div className="container-editorial grid gap-8 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <div className="lg:col-span-4">
            <h2
              id="passeios-guiados-titulo"
              ref={passeiosTitulo}
              tabIndex={-1}
              className="font-serif text-4xl leading-tight text-petrol focus:outline-none sm:text-5xl"
            >
              Passeios guiados
            </h2>
            <p className="mt-3 max-w-xs leading-relaxed text-sage-text">
              Abra um passeio para conferir as paradas e o nível de dificuldade.
            </p>
          </div>

          <div className="divide-y divide-petrol/15 border-y border-petrol/15 lg:col-span-8">
            {FEATURED_TOURS.map((tour) => (
              <details key={tour.id} name="passeios-guiados" className="group">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-3 py-3 text-petrol hover:bg-fog focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-forest-mat group-open:bg-fog [&::-webkit-details-marker]:hidden">
                  <span>
                    <span className="block text-base font-medium">{tour.title}</span>
                    <span className="mt-1 block text-sm text-sage-text">
                      {tour.cityName} · {tour.duration}
                    </span>
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-4 shrink-0 group-open:rotate-180 motion-safe:transition-transform motion-safe:duration-150"
                  />
                </summary>
                <div className="space-y-4 px-3 py-5 text-sm leading-relaxed text-sage-text">
                  <p className="max-w-prose">{tour.description}</p>
                  <dl className="flex flex-wrap gap-x-6 gap-y-2">
                    <div>
                      <dt className="font-medium text-petrol">Dificuldade</dt>
                      <dd>{tour.difficulty}</dd>
                    </div>
                    <div>
                      <dt className="font-medium text-petrol">Altitude</dt>
                      <dd>{tour.altitude}</dd>
                    </div>
                  </dl>
                  <ul className="list-disc space-y-1 pl-5">
                    {tour.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <Button asChild className="h-auto min-h-11 whitespace-normal">
                      <a
                        href={getTourWhatsAppLink(tour.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Reservar no WhatsApp
                      </a>
                    </Button>
                    <Button
                      asChild
                      variant="link"
                      className="h-auto min-h-11 px-0 whitespace-normal"
                    >
                      <Link to={`/passeios/${tour.routeSlug}`}>Ver atrações do destino</Link>
                    </Button>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Galeria vertical — cada cidade em destaque editorial */}
      {CITIES.map((city, i) => (
        <section
          key={city.slug}
          data-bondinho-section
          data-bondinho="show"
          data-bondinho-tone="paper"
          className={`relative border-t border-border ${
            i % 2 === 0 ? "bg-background" : "bg-secondary"
          }`}
        >
          <div className="container-editorial grid items-center gap-8 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
            <Reveal
              variante="up"
              y={50}
              className={`lg:col-span-7 ${i % 2 === 1 ? "lg:order-2" : ""}`}
            >
              <Parallax
                speed={12}
                scale={1.1}
                className="relative aspect-4/5 overflow-hidden border border-border bg-white"
              >
                <div className="absolute inset-0">
                  <img
                    src={city.cover}
                    alt={city.name}
                    className="h-full w-full object-cover transition-transform duration-1400 hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink/45 to-transparent" />
                <div className="absolute inset-x-6 top-6 flex justify-between font-mono text-[10px] uppercase tracking-widest text-paper/85">
                  <span>
                    {String(i + 1).padStart(2, "0")} / 0{CITIES.length}
                  </span>
                  <span>Fig. {String(i + 1).padStart(2, "0")}</span>
                </div>
              </Parallax>
            </Reveal>

            <div className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
              <Reveal variante="fade">
                <p className="eyebrow">
                  Destino {String(i + 1).padStart(2, "0")} — {city.nickname}
                </p>
              </Reveal>
              <SplitHeading
                className="mt-5 display-serif text-6xl text-petrol lg:text-8xl"
                stagger={0.13}
              >
                {city.name}
              </SplitHeading>
              <Reveal variante="up" stagger={0.09}>
                <p className="mt-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  {city.state} · Serra da Ibiapaba
                </p>
                <p className="mt-8 max-w-md leading-relaxed text-muted-foreground">{city.intro}</p>

                <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-6">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      Atrações
                    </dt>
                    <dd className="mt-1.5 font-serif text-2xl text-petrol">
                      {city.attractions.length}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      Duração
                    </dt>
                    <dd className="mt-1.5 font-serif text-2xl text-petrol">1–3 dias</dd>
                  </div>
                </dl>

                <Link
                  to={`/passeios/${city.slug}`}
                  className="chapter-link mt-10 inline-flex items-center gap-2 text-forest-mat transition-colors hover:text-forest-deep"
                >
                  Ver passeios do destino
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </Reveal>
            </div>
          </div>
        </section>
      ))}
    </PageShell>
  );
}
