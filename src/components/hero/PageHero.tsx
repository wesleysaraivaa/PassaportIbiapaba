import { Parallax, SplitHeading } from "@/animations";
import type { City } from "@/data/site";

export function PageHero({
  eyebrow,
  index,
  title,
  subtitle,
  image,
  meta,
}: {
  eyebrow: string;
  index: string;
  title: string;
  subtitle: string;
  image: City["cover"];
  meta: { label: string; value: string }[];
}) {
  return (
    <section className="cidade-hero" aria-labelledby="cidade-titulo">
      <div className="cidade-hero-fundo" aria-hidden="true">
        <img src={image.src} alt="" width={image.width} height={image.height} />
      </div>

      <div className="container-editorial cidade-abertura">
        <div>
          <div className="cidade-cabecalho">
            <span className="cidade-rotulo">{eyebrow}</span>
            <span className="cidade-posicao">{index}</span>
          </div>
          <SplitHeading
            as="h1"
            id="cidade-titulo"
            className="cidade-titulo"
            duration={0.8}
            start="top 96%"
          >
            {title}
          </SplitHeading>
          <p className="cidade-intro">{subtitle}</p>
        </div>

        <dl className="cidade-dados">
          {meta.map(({ label, value }) => (
            <div key={label}>
              <dt className="cidade-rotulo">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <figure className="container-editorial cidade-capa">
        <Parallax className="cidade-capa-foto" speed={5} scale={1.06}>
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            fetchPriority="high"
          />
        </Parallax>
        <figcaption>{image.legenda}</figcaption>
      </figure>
    </section>
  );
}
