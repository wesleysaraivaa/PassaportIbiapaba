import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Parallax, Reveal, SplitHeading } from "@/animations";
import licores from "@/assets/parceiros/casa-dos-licores.jpg";
import paredoes from "@/assets/passeios/paredoes-de-janeiro.jpg";
import flores from "@/assets/passeios/rota-das-flores.jpg";
import { CITIES, GRUTA_UBAJARA_IMAGE, type City } from "@/data/site";
import "@/styles/galeria-passeios.css";

const FOTOS_DESTINOS = {
  ubajara: {
    src: GRUTA_UBAJARA_IMAGE,
    alt: "Passarela entre as formações rochosas iluminadas no interior da gruta",
    legenda: "Gruta de Ubajara",
    width: 2560,
    height: 1707,
  },
  tiangua: {
    src: paredoes,
    alt: "Visitante sobre um paredão de pedra com vista para o vale",
    legenda: "Paredões de Janeiro",
    width: 733,
    height: 715,
  },
  vicosa: {
    src: licores,
    alt: "Garrafas e peças artesanais diante de um retrato na Casa dos Licores",
    legenda: "Casa dos Licores",
    width: 733,
    height: 712,
  },
  "sao-benedito": {
    src: flores,
    alt: "Fileiras de orquídeas amarelas, brancas e roxas em uma estufa",
    legenda: "Rota das Flores",
    width: 733,
    height: 715,
  },
} satisfies Record<
  City["slug"],
  { src: string; alt: string; legenda: string; width: number; height: number }
>;

export function PasseiosPage() {
  const { hash } = useLocation();

  useEffect(() => {
    document.title = "Passeios — Passaport Ibiapaba";
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        "Conheça as atrações de Ubajara, Tianguá, Viçosa do Ceará e São Benedito, na Serra da Ibiapaba.",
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
              src="/img/1parqueNacional.jpeg"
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
              <p>Explore as atrações da Serra da Ibiapaba por cidade.</p>
            </div>
            <p className="galeria-passeios-local">Parque Nacional de Ubajara</p>
          </div>
        </section>

        <nav
          className="container-editorial galeria-passeios-indice"
          aria-label="Destinos da galeria"
        >
          <ul>
            {CITIES.map((city) => (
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
          {CITIES.map((city) => {
            const foto = FOTOS_DESTINOS[city.slug];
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
                      <dt>Atrações</dt>
                      <dd>{city.attractions.length}</dd>
                    </div>
                    <div>
                      <dt>Duração</dt>
                      <dd>1–3 dias</dd>
                    </div>
                  </dl>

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
