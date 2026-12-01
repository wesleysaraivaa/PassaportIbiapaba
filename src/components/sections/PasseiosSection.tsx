import { useState } from "react";
import { Link } from "react-router-dom";
import { Clock, MapPin, Mountain, ArrowUpRight, MessageCircle, Check } from "lucide-react";
import { FEATURED_TOURS, getTourWhatsAppLink } from "@/data/tours";
import { WHATSAPP_LINK } from "@/data/site";
import { Reveal, SplitHeading } from "@/animations";
import { AttractionImageSlider } from "@/components/ui/AttractionImageSlider";

type FilterCity = "todos" | "ubajara" | "tiangua" | "vicosa" | "sao-benedito";

const FILTERS: { id: FilterCity; label: string }[] = [
  { id: "todos", label: "Todos os passeios" },
  { id: "ubajara", label: "Ubajara" },
  { id: "tiangua", label: "Tianguá" },
  { id: "vicosa", label: "Viçosa do Ceará" },
  { id: "sao-benedito", label: "São Benedito" },
];

export function PasseiosSection() {
  const [activeFilter, setActiveFilter] = useState<FilterCity>("todos");

  const filteredTours =
    activeFilter === "todos"
      ? FEATURED_TOURS
      : FEATURED_TOURS.filter((t) => t.city === activeFilter);

  return (
    <section
      id="passeios"
      data-bondinho-section
      data-bondinho="show"
      data-bondinho-tone="paper"
      className="relative bg-mineral pb-24 text-petrol scroll-mt-12 lg:pb-36"
    >
      <div className="relative isolate min-h-142.5 overflow-hidden border-b border-petrol/10 sm:min-h-160 lg:min-h-[min(78svh,880px)]">
        <img
          src="/img/parqueNacional.jpeg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-[center_43%]"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#F5F6F2_0%,rgba(245,246,242,0.72)_18%,rgba(245,246,242,0)_36%),linear-gradient(90deg,rgba(245,246,242,0.96)_0%,rgba(245,246,242,0.84)_34%,rgba(245,246,242,0.34)_68%,rgba(245,246,242,0.08)_100%),linear-gradient(0deg,#F5F6F2_0%,rgba(245,246,242,0.12)_38%,rgba(245,246,242,0.22)_100%)]" />

        <div className="container-editorial relative z-10 flex min-h-142.5 items-end pb-14 pt-40 sm:min-h-160 sm:pb-16 lg:min-h-[min(78svh,880px)] lg:pb-24">
          <div className="max-w-3xl">
            <Reveal variante="fade" duration={0.9}>
              <div
                className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] uppercase tracking-[0.18em] text-forest-mat"
                style={{ fontFamily: "var(--mono)" }}
              >
                <span>01 / Expedições guiadas</span>
                <span className="hidden sm:block h-px w-10 bg-forest-mat/40" />
                <span className="text-petrol/65">03° 51′ S · Ubajara, Ceará</span>
              </div>
            </Reveal>
            <SplitHeading
              className="text-[clamp(3.5rem,8vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.065em] text-petrol"
              style={{ fontFamily: "var(--grotesca)" }}
              stagger={0.12}
            >
              O céu é só
              <br />
              <em className="font-normal text-forest-mat">o começo.</em>
            </SplitHeading>
            <Reveal variante="up" delay={0.2}>
              <p className="mt-7 max-w-xl text-sm leading-relaxed text-petrol/80 sm:text-base">
                Do alto do Parque Nacional às águas escondidas entre os paredões, cada passeio
                revela um jeito diferente de atravessar a Ibiapaba. Escolha seu próximo caminho.
              </p>
            </Reveal>
          </div>

          <p
            className="absolute bottom-6 right-6 hidden text-right text-[9px] uppercase tracking-[0.16em] text-petrol/65 md:block lg:bottom-10 lg:right-10"
            style={{ fontFamily: "var(--mono)" }}
          >
            Parque Nacional · Ubajara
            <br />
            Acima das nuvens
          </p>
        </div>
      </div>

      <div className="container-editorial relative z-10">
        <Reveal variante="fade" className="mt-10">
          <div className="flex flex-wrap gap-2 border-b border-petrol/15 pb-6">
            {FILTERS.map((f) => {
              const isActive = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => setActiveFilter(f.id)}
                  aria-pressed={isActive}
                  className={`px-4 py-2 text-[10px] font-mono uppercase tracking-wider transition-all duration-300 ${
                    isActive
                      ? "border border-petrol bg-petrol font-semibold text-white"
                      : "border border-petrol/20 text-petrol/75 hover:border-forest-mat hover:text-forest-mat"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal
          variante="up"
          y={44}
          stagger={0.09}
          className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredTours.map((tour) => (
            <article
              key={tour.id}
              className="group flex h-full flex-col overflow-hidden border border-petrol/10 bg-white transition-all duration-500 hover:border-forest-mat/50 hover:shadow-xl"
            >
              <div className="relative overflow-hidden bg-petrol/10">
                <AttractionImageSlider
                  images={tour.images && tour.images.length > 0 ? tour.images : [tour.image]}
                  alt={tour.title}
                  aspectRatio="aspect-[16/11]"
                />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-petrol/80 via-transparent to-transparent" />

                <div className="pointer-events-none absolute top-3 left-3 flex gap-2 z-10">
                  <span className="bg-paper/95 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-petrol shadow-sm">
                    {tour.cityName}
                  </span>
                  <span className="bg-forest-mat px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider font-semibold text-white shadow-sm">
                    {tour.tag}
                  </span>
                </div>

                <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-xs text-white z-10">
                  <span className="flex items-center gap-1.5 drop-shadow">
                    <Clock className="size-3.5 text-fog" />
                    {tour.duration}
                  </span>
                  <span className="flex items-center gap-1.5 drop-shadow">
                    <Mountain className="size-3.5 text-fog" />
                    {tour.difficulty}
                  </span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-forest-mat">
                    <MapPin className="size-3.5" />
                    <span>{tour.category}</span>
                    <span>·</span>
                    <span>{tour.altitude}</span>
                  </div>

                  <h3 className="font-serif text-2xl leading-snug text-petrol transition-colors group-hover:text-forest-mat">
                    {tour.title}
                  </h3>

                  <p className="line-clamp-3 text-xs leading-relaxed text-sage-text">
                    {tour.description}
                  </p>

                  <ul className="space-y-1.5 border-t border-petrol/10 pt-3">
                    {tour.highlights.slice(0, 3).map((h, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-[11px] leading-tight text-sage-text"
                      >
                        <Check className="mt-0.5 size-3 shrink-0 text-forest-mat" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col items-stretch gap-2.5 border-t border-petrol/10 pt-4 sm:flex-row sm:items-center">
                  <a
                    href={getTourWhatsAppLink(tour.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 bg-petrol px-3 py-2.5 font-mono text-xs uppercase tracking-wider text-white transition-colors hover:bg-forest-mat"
                  >
                    <MessageCircle className="size-3.5" />
                    <span>Reservar</span>
                  </a>

                  <Link
                    to={`/roteiros/${tour.routeSlug}`}
                    className="inline-flex items-center justify-center gap-1.5 border border-petrol/20 px-3 py-2.5 font-mono text-xs uppercase tracking-wider text-petrol/80 transition-colors hover:border-forest-mat hover:text-forest-mat"
                    title={`Ver roteiro completo de ${tour.cityName}`}
                  >
                    <span>Detalhes</span>
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </Reveal>

        <Reveal variante="up" className="mt-16">
          <div className="flex flex-col items-center justify-between gap-8 border border-petrol/15 bg-fog p-8 text-petrol shadow-sm lg:p-12 md:flex-row">
            <div className="space-y-2 max-w-xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-forest-mat">
                Roteiros sob medida
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl leading-snug">
                Prefere combinar vários passeios em um roteiro de 2 a 4 dias?
              </h3>
              <p className="text-sm text-sage-text leading-relaxed">
                Organizamos passeios privativos com transporte, horários flexíveis e recomendações
                dos melhores hotéis e restaurantes serranos.
              </p>
            </div>

            <a
              href={`${WHATSAPP_LINK.split("?")[0]}?text=${encodeURIComponent(
                "Olá! Gostaria de montar um roteiro personalizado na Serra da Ibiapaba.",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-3 bg-forest-mat px-7 py-4 text-xs font-semibold uppercase tracking-widest text-white shadow-md transition-colors hover:bg-forest-deep"
            >
              <MessageCircle className="size-4" />
              <span>Falar com o guia</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
