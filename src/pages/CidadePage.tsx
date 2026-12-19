import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/hero/PageHero";
import { Parallax, Reveal, SplitHeading } from "@/animations";
import { AttractionImageSlider } from "@/components/ui/AttractionImageSlider";
import { CITIES, WHATSAPP_LINK } from "@/data/site";
import { smoothScrollToHash } from "@/utils/smooth-scroll";

export function CidadePage() {
  const { cidade } = useParams<{ cidade: string }>();
  const cityIndex = CITIES.findIndex((c) => c.slug === cidade);
  const city = cityIndex >= 0 ? CITIES[cityIndex] : undefined;

  useEffect(() => {
    if (!city) return;
    document.title = `Passeios em ${city.name} — Passaport Ibiapaba`;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", `${city.nickname}. ${city.intro.slice(0, 140)}`);
  }, [city]);

  if (!city) {
    return (
      <PageShell>
        <div className="container-editorial py-40 text-center">
          <p className="eyebrow">Erro 404</p>
          <h1 className="mt-4 display-serif text-6xl text-petrol">Cidade não encontrada</h1>
          <Link
            to="/passeios"
            className="chapter-link mt-10 inline-flex items-center gap-2 text-forest-mat transition-colors hover:text-forest-deep"
          >
            ← Voltar aos passeios
          </Link>
        </div>
      </PageShell>
    );
  }

  const next = CITIES[(cityIndex + 1) % CITIES.length];

  return (
    <PageShell>
      <PageHero
        eyebrow={city.nickname}
        index={`Destino ${String(cityIndex + 1).padStart(2, "0")} / 0${CITIES.length}`}
        title={<>{city.name}</>}
        subtitle={city.intro}
        image={city.cover}
        meta={[
          { label: "Estado", value: city.state },
          { label: "Atrações", value: String(city.attractions.length) },
          { label: "Altitude", value: "~900m" },
          { label: "Duração", value: "1–3 dias" },
        ]}
      />

      {/* Sumário + Conteúdo */}
      <section className="container-editorial py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Índice fixo lateral */}
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-24">
              <p className="eyebrow mb-6">Sumário</p>
              <ol className="space-y-3">
                {city.attractions.map((a, i) => (
                  <li key={a.title}>
                    <a
                      href={`#a-${i}`}
                      onClick={(e) => {
                        e.preventDefault();
                        smoothScrollToHash(`a-${i}`);
                      }}
                      className="group flex items-baseline gap-3 text-sm text-muted-foreground transition-colors hover:text-forest-mat"
                    >
                      <span className="font-mono text-[10px] text-muted-foreground/70">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="border-b border-transparent group-hover:border-forest-mat">
                        {a.title}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>

              <Reveal variante="up" delay={0.2} className="mt-12 bg-forest-deep p-6 text-paper">
                <p className="font-mono text-[10px] uppercase tracking-widest text-secondary">
                  Reservar
                </p>
                <p className="mt-3 font-serif text-2xl leading-tight">
                  Planeje seu passeio com a gente.
                </p>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 border-b border-paper/40 pb-0.5 text-sm text-paper transition-colors hover:border-gold hover:text-gold"
                >
                  <span className="font-mono text-[10px] uppercase tracking-widest">WhatsApp</span>
                  <ArrowUpRight className="size-3.5" />
                </a>
              </Reveal>
            </div>
          </aside>

          {/* Atrações */}
          <div className="space-y-24 lg:col-span-9">
            {city.attractions.map((a, i) => (
              <article
                key={a.title}
                id={`a-${i}`}
                data-bondinho-section
                data-bondinho="show"
                data-bondinho-tone="paper"
                className="scroll-mt-28"
              >
                <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                  <Reveal variante="up" y={44} className="lg:col-span-7">
                    <AttractionImageSlider
                      images={a.images && a.images.length > 0 ? a.images : [a.image]}
                      alt={a.title}
                      aspectRatio="aspect-[4/3]"
                      className="border border-border bg-white"
                    />
                    <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      Fig. {String(i + 1).padStart(2, "0")} — {a.title}
                    </p>
                  </Reveal>
                  <div className="lg:col-span-5 lg:pt-6">
                    <Reveal variante="fade">
                      <p className="eyebrow">
                        Atração {String(i + 1).padStart(2, "0")} /{" "}
                        {String(city.attractions.length).padStart(2, "0")}
                      </p>
                    </Reveal>
                    <SplitHeading
                      className="mt-5 display-serif text-4xl text-petrol lg:text-5xl"
                      stagger={0.1}
                    >
                      {a.title}
                    </SplitHeading>
                    <Reveal variante="up" delay={0.15}>
                      <p className="mt-6 leading-relaxed text-muted-foreground">{a.description}</p>
                    </Reveal>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Próximo destino */}
      <section
        data-bondinho-section
        data-bondinho="show"
        data-bondinho-tone="ink"
        className="border-t border-border"
      >
        <Link
          to={`/passeios/${next.slug}`}
          className="group relative block h-[60vh] min-h-100 overflow-hidden"
        >
          <Parallax speed={16} scale={1.14} className="absolute inset-0">
            <div className="h-full w-full">
              <img
                src={next.cover}
                alt={next.name}
                className="h-full w-full object-cover transition-transform duration-1400 group-hover:scale-105"
              />
            </div>
          </Parallax>
          <div className="absolute inset-0 bg-petrol/55 transition-colors group-hover:bg-petrol/45" />
          <div className="container-editorial relative flex h-full flex-col justify-center text-paper">
            <Reveal variante="fade">
              <p className="font-mono text-[10px] uppercase tracking-widest text-gold">
                Próximo destino
              </p>
            </Reveal>
            <Reveal variante="fade" delay={0.1}>
              <p className="mt-4 font-mono text-xs uppercase tracking-widest text-paper/70">
                {next.nickname}
              </p>
            </Reveal>
            <SplitHeading className="mt-3 display-serif text-6xl lg:text-8xl" stagger={0.13}>
              {next.name}
            </SplitHeading>
            <Reveal variante="up" delay={0.2}>
              <span className="chapter-link mt-8 inline-flex w-fit items-center gap-2 text-paper">
                Ver passeios
                <ArrowUpRight className="size-3.5" />
              </span>
            </Reveal>
          </div>
        </Link>
      </section>
    </PageShell>
  );
}
