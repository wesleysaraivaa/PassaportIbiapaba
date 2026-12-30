import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { SERRA_MAP } from "@/data/serra-map";
import { CITIES, type City } from "@/data/site";
import "@/styles/serra.css";

const { bounds, outline, regions } = SERRA_MAP;

export function SerraSection() {
  const [activeSlug, setActiveSlug] = useState<City["slug"]>("ubajara");
  const activeCity = CITIES.find((city) => city.slug === activeSlug) ?? CITIES[0];

  if (!activeCity) return null;

  const activeName =
    regions.find(({ destination }) => destination?.slug === activeCity.slug)?.name ??
    activeCity.name;
  const firstAttraction = activeCity.attractions[0];

  return (
    <section
      id="serra"
      data-tom="verde"
      data-bondinho-section
      data-bondinho="show"
      data-bondinho-tone="paper"
      data-section-number="02"
      data-section-label="A serra por dentro"
      aria-labelledby="serra-titulo"
      className="serra-destinos scroll-mt-16"
    >
      <div className="container-editorial">
        <header className="serra-intro">
          <h2 id="serra-titulo" className="serra-titulo">
            Uma serra, <em>muitas paisagens</em>
          </h2>
          <p>Passe o cursor ou toque nas cidades destacadas para explorar os passeios.</p>
        </header>

        <div className="serra-conteudo">
          <div
            className="serra-mapa"
            role="group"
            aria-label="Cidades com passeios no mapa da Ibiapaba"
          >
            <svg
              className="serra-desenho"
              width={bounds.width}
              height={bounds.height}
              viewBox={`${bounds.x} ${bounds.y} ${bounds.width} ${bounds.height}`}
              aria-hidden="true"
            >
              <path className="serra-contorno" d={outline} />
              {regions.map(({ name, shape, label, angle, lines, destination }) => {
                const isActive = destination?.slug === activeCity.slug;
                const labelLines = lines ?? [name];
                const [x, y] = label;

                return (
                  <g
                    key={name}
                    className="serra-municipio"
                    data-destino={!!destination}
                    data-ativo={isActive}
                  >
                    <path
                      d={shape}
                      onPointerEnter={
                        destination
                          ? (event) => {
                              if (event.pointerType === "mouse") setActiveSlug(destination.slug);
                            }
                          : undefined
                      }
                      onClick={destination ? () => setActiveSlug(destination.slug) : undefined}
                    />
                    <text transform={angle ? `rotate(${angle} ${x} ${y})` : undefined}>
                      {labelLines.map((line, index) => (
                        <tspan key={line} x={x} y={y + (index - (labelLines.length - 1) / 2) * 23}>
                          {line}
                        </tspan>
                      ))}
                    </text>
                  </g>
                );
              })}
            </svg>

            {regions.map(({ name, destination }) => {
              if (!destination) return null;

              const { slug, x, y } = destination;
              return (
                <button
                  key={slug}
                  className="serra-marcador"
                  type="button"
                  title={name}
                  aria-label={`Selecionar ${name} no mapa`}
                  aria-controls="serra-destino"
                  aria-pressed={slug === activeCity.slug}
                  style={{
                    left: `${((x - bounds.x) / bounds.width) * 100}%`,
                    top: `${((y - bounds.y) / bounds.height) * 100}%`,
                  }}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setActiveSlug(slug);
                  }}
                  onClick={() => setActiveSlug(slug)}
                >
                  <span aria-hidden="true" className="serra-pino" />
                </button>
              );
            })}
          </div>

          <aside id="serra-destino" className="serra-destino" aria-labelledby="serra-cidade">
            <div aria-live="polite" aria-atomic="true">
              <p className="serra-apelido">{activeCity.nickname}</p>
              <h3 id="serra-cidade">{activeName}</h3>
              <p className="serra-descricao">{activeCity.intro}</p>
              {firstAttraction && (
                <div className="serra-parada">
                  <p>Um lugar para começar</p>
                  <strong>{firstAttraction.title}</strong>
                </div>
              )}
            </div>

            <Link to={`/passeios/${activeCity.slug}`} className="serra-cta">
              Explorar {activeName}
              <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.5} />
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
