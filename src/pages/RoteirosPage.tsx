import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Parallax, Reveal, SplitHeading } from "@/animations";
import { CITIES } from "@/data/site";

export function RoteirosPage() {
  useEffect(() => {
    document.title = "Roteiros — Passaport Ibiapaba";
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        "Roteiros turísticos guiados na Serra da Ibiapaba: Ubajara, Tianguá, Viçosa e São Benedito.",
      );
  }, []);

  return (
    <PageShell>
      {/* Introdução */}
      <section className="container-editorial pt-32 pb-16 lg:pt-44 lg:pb-24">
        <Reveal variante="fade">
          <div className="chapter-kicker">
            <span>03 / Galeria de destinos</span>
            <span className="hidden sm:block">A serra em quatro paisagens</span>
          </div>
        </Reveal>
        <div className="mt-10 grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <SplitHeading
            as="h1"
            className="display-serif text-6xl text-petrol sm:text-7xl lg:col-span-7 lg:text-[8.5rem]"
            stagger={0.13}
          >
            Diversos destinos, <em className="text-forest-mat">uma serra</em>.
          </SplitHeading>
          <Reveal variante="up" delay={0.3} className="lg:col-span-5 lg:justify-self-end">
            <p className="max-w-md leading-relaxed text-muted-foreground">
              Cada destino traz uma paisagem, uma história e um sabor diferente. Role para descobrir
              onde a sua viagem começa.
            </p>
          </Reveal>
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
                  to={`/roteiros/${city.slug}`}
                  className="chapter-link mt-10 inline-flex items-center gap-2 text-forest-mat transition-colors hover:text-forest-deep"
                >
                  Ver roteiro completo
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
