import { useEffect, type MouseEvent } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/hero/PageHero";
import { Parallax, prefersReducedMotion } from "@/animations";
import { AttractionImageSlider } from "@/components/ui/AttractionImageSlider";
import { CITIES_WITH_PHOTOS } from "@/data/attraction-photos";
import { WHATSAPP_LINK } from "@/data/site";
import { smoothScrollToHash } from "@/utils/smooth-scroll";
import "@/styles/cidade-passeios.css";

function irParaAtracao(event: MouseEvent<HTMLAnchorElement>, id: string) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) {
    return;
  }

  document.getElementById(id)?.focus({ preventScroll: true });
  if (!prefersReducedMotion() && smoothScrollToHash(id)) event.preventDefault();
}

export function CidadePage() {
  const { cidade } = useParams<{ cidade: string }>();
  const { search } = useLocation();
  const cityIndex = CITIES_WITH_PHOTOS.findIndex((c) => c.slug === cidade);
  const city = CITIES_WITH_PHOTOS[cityIndex];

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

  const next = CITIES_WITH_PHOTOS[(cityIndex + 1) % CITIES_WITH_PHOTOS.length];

  return (
    <PageShell>
      <div className="cidade-passeios" data-tom={city.cover.tom} key={city.slug}>
        <PageHero
          eyebrow={city.nickname}
          index={`Destino ${cityIndex + 1} de ${CITIES_WITH_PHOTOS.length}`}
          title={city.name}
          subtitle={city.intro}
          image={city.cover}
          meta={[
            { label: "Estado", value: city.state },
            {
              label: city.attractions.length === 1 ? "Atração" : "Atrações",
              value: String(city.attractions.length),
            },
            { label: "Altitude", value: city.altitude },
            { label: "Duração", value: city.duration },
          ]}
        />

        <div className="container-editorial cidade-conteudo">
          <aside className="cidade-lateral">
            <nav className="cidade-sumario" aria-labelledby="cidade-sumario-titulo">
              <h2 id="cidade-sumario-titulo">Sumário</h2>
              <ol>
                {city.attractions.map((a, i) => (
                  <li key={a.title}>
                    <Link
                      to={{ search, hash: `#a-${i}` }}
                      onClick={(event) => irParaAtracao(event, `a-${i}`)}
                    >
                      <span className="cidade-sumario-numero" aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{a.title}</span>
                      <ArrowDown size={14} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="cidade-reserva">
              <p className="cidade-rotulo">Reservar</p>
              <p>Planeje seu passeio com a gente.</p>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </aside>

          <div className="cidade-atracoes">
            {city.attractions.map((a, i) => (
              <article
                key={a.title}
                id={`a-${i}`}
                aria-labelledby={`a-${i}-titulo`}
                tabIndex={-1}
                data-bondinho-section
                data-bondinho="show"
                data-bondinho-tone="paper"
                className="cidade-atracao"
              >
                {a.images.length > 0 && (
                  <div className="cidade-atracao-foto">
                    <AttractionImageSlider images={a.images} alt={a.title} />
                  </div>
                )}
                <div className="cidade-atracao-ficha">
                  <p className="cidade-rotulo">Atração {String(i + 1).padStart(2, "0")}</p>
                  <h2 id={`a-${i}-titulo`}>{a.title}</h2>
                  <p className="cidade-atracao-descricao">{a.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <section
          className="container-editorial cidade-proximo"
          aria-labelledby="cidade-proximo-titulo"
          data-bondinho-section
          data-bondinho="show"
          data-bondinho-tone="ink"
        >
          <Link
            to={`/passeios/${next.slug}`}
            className="cidade-proximo-link"
            data-tom={next.cover.tom}
          >
            <Parallax speed={6} scale={1.07} className="cidade-proximo-foto">
              <div>
                <img
                  src={next.cover.src}
                  width={next.cover.width}
                  height={next.cover.height}
                  alt=""
                  loading="lazy"
                />
              </div>
            </Parallax>
            <div className="cidade-proximo-texto">
              <p className="cidade-rotulo">Próximo destino</p>
              <p className="cidade-proximo-apelido">{next.nickname}</p>
              <h2 id="cidade-proximo-titulo">{next.name}</h2>
              <span className="cidade-proximo-acao">
                Ver passeios <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </div>
          </Link>
        </section>
      </div>
    </PageShell>
  );
}
