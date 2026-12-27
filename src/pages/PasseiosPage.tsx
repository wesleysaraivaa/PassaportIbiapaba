import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import lapa from "@/assets/passeios/tiangua/lapa_ecoturismo/lapa_ecoturismo (10).webp";
import { PageShell } from "@/components/layout/PageShell";
import { Parallax, Reveal, SplitHeading } from "@/animations";
import { CITIES_WITH_PHOTOS } from "@/data/attraction-photos";
import "@/styles/galeria-passeios.css";

export function PasseiosPage() {
  const { hash } = useLocation();

  useEffect(() => {
    document.title = "Passeios — Passaport Ibiapaba";
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        "Conheça os passeios de Ubajara, Tianguá, Viçosa do Ceará, São Benedito, Ipu e Cocal, no Piauí.",
      );
  }, []);

  useEffect(() => {
    if (!hash.startsWith("#destino-")) return;

    document.getElementById(`${hash.slice(1)}-titulo`)?.focus({ preventScroll: true });
  }, [hash]);

  return (
    <PageShell>
      <div className="galeria-passeios">
        <section className="galeria-passeios-intro" aria-labelledby="galeria-passeios-titulo">
          <Parallax className="galeria-passeios-paisagem" speed={5} scale={1.06}>
            <img
              src={lapa}
              alt=""
              width={960}
              height={1280}
              fetchPriority="high"
              decoding="async"
            />
          </Parallax>
          <div className="container-editorial galeria-passeios-abertura">
            <div>
              <SplitHeading
                as="h1"
                id="galeria-passeios-titulo"
                className="galeria-passeios-titulo"
                duration={0.76}
              >
                Passeios na
                <br />
                <em>Ibiapaba</em>
              </SplitHeading>
              <p>Explore os passeios da Serra da Ibiapaba e de Cocal, no Piauí, por cidade.</p>
            </div>
            <p className="galeria-passeios-local">Lapa Ecoturismo, Tianguá</p>
          </div>
        </section>

        <nav
          className="container-editorial galeria-passeios-indice"
          aria-label="Destinos da galeria"
        >
          <ul>
            {CITIES_WITH_PHOTOS.map((city) => (
              <li key={city.slug}>
                <Link to={`/passeios#destino-${city.slug}`}>
                  {city.name}
                  <ArrowDown size={17} strokeWidth={1.6} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="container-editorial galeria-passeios-lista">
          {CITIES_WITH_PHOTOS.map((city) => {
            const foto = city.cover;
            const id = `destino-${city.slug}`;
            const tituloId = `${id}-titulo`;

            return (
              <section
                key={city.slug}
                id={id}
                aria-labelledby={tituloId}
                data-bondinho-section
                data-bondinho="show"
                data-bondinho-tone="paper"
                className="galeria-passeios-cidade"
              >
                <Reveal y={14} duration={0.6} start="top 94%" className="galeria-passeios-registro">
                  <figure className="galeria-passeios-foto">
                    <div className="galeria-passeios-moldura">
                      <img
                        src={foto.src}
                        alt={foto.alt}
                        width={foto.width}
                        height={foto.height}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <figcaption>{foto.legenda}</figcaption>
                  </figure>
                </Reveal>

                <div className="galeria-passeios-ficha">
                  <p className="galeria-passeios-apelido">{city.nickname}</p>
                  <h2 id={tituloId} tabIndex={-1}>
                    {city.name}
                  </h2>
                  <p className="galeria-passeios-descricao">{city.intro}</p>

                  <dl className="galeria-passeios-dados">
                    <div>
                      <dt>Estado</dt>
                      <dd>{city.state}</dd>
                    </div>
                    <div>
                      <dt>{city.attractions.length === 1 ? "Atração" : "Atrações"}</dt>
                      <dd>{city.attractions.length}</dd>
                    </div>
                    <div>
                      <dt>Duração</dt>
                      <dd>{city.duration}</dd>
                    </div>
                  </dl>

                  <ul className="galeria-passeios-atracoes" aria-label={`Atrações em ${city.name}`}>
                    {city.attractions.map((attraction, index) => (
                      <li key={attraction.title}>
                        <Link to={`/passeios/${city.slug}#a-${index}`}>
                          {attraction.thumbnail && (
                            <img
                              src={attraction.thumbnail}
                              alt=""
                              width={240}
                              height={180}
                              loading="lazy"
                              decoding="async"
                            />
                          )}
                          <span>{attraction.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <Link to={`/passeios/${city.slug}`} className="galeria-passeios-cta">
                    <span>Ver passeios em {city.name}</span>
                    <ArrowUpRight size={17} strokeWidth={1.7} aria-hidden="true" />
                  </Link>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
}
