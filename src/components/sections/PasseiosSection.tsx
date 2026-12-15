import { useState } from "react";
import { Link } from "react-router-dom";
import { Clock, MapPin, Mountain, ArrowUpRight, MessageCircle, Check } from "lucide-react";
import { FEATURED_TOURS, getTourWhatsAppLink } from "@/data/tours";
import { WHATSAPP_LINK } from "@/data/site";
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
      aria-labelledby="passeios-titulo"
      data-bondinho-section
      data-bondinho="show"
      data-bondinho-tone="paper"
      data-section-number="03"
      data-section-label="Passeios na Ibiapaba"
      className="relative scroll-mt-16 bg-mineral pb-24 pt-14 text-petrol lg:pb-36 lg:pt-20"
    >
      <div className="container-editorial relative z-10">
        <p className="eyebrow mb-4 text-forest-mat">03</p>
        <h2
          id="passeios-titulo"
          className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl"
        >
          Passeios na Ibiapaba
        </h2>

        <div className="mt-8 flex flex-wrap gap-2 border-b border-petrol/15 pb-6">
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

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-8 border border-petrol/15 bg-fog p-8 text-petrol shadow-sm lg:p-12 md:flex-row">
          <div className="space-y-2 max-w-xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-forest-mat">
              Roteiros sob medida
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl leading-snug">
              Prefere combinar vários passeios em um roteiro de 2 a 4 dias?
            </h3>
            <p className="text-sm text-sage-text leading-relaxed">
              Organizamos passeios privativos com transporte, horários flexíveis e recomendações dos
              melhores hotéis e restaurantes serranos.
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
      </div>
    </section>
  );
}
