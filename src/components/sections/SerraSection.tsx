import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin } from "lucide-react";
import { CITIES, type City } from "@/data/site";
import { Reveal, SplitHeading } from "@/animations";

const CITY_STOPS: { slug: City["slug"]; x: number; y: number }[] = [
  { slug: "vicosa", x: 14, y: 62 },
  { slug: "tiangua", x: 39, y: 43 },
  { slug: "ubajara", x: 66, y: 53 },
  { slug: "sao-benedito", x: 88, y: 31 },
];

export function SerraSection() {
  const [activeSlug, setActiveSlug] = useState<City["slug"]>("ubajara");
  const activeCity = CITIES.find((city) => city.slug === activeSlug) ?? CITIES[0];
  const activeIndex = CITY_STOPS.findIndex((stop) => stop.slug === activeCity.slug);

  return (
    <section
      id="serra"
      data-bondinho-section
      data-bondinho="show"
      data-bondinho-tone="paper"
      data-section-number="02"
      data-section-label="A serra por dentro"
      className="scroll-mt-16 overflow-hidden border-t border-petrol/10 bg-fog py-24 text-petrol lg:py-36"
    >
      <div className="container-editorial">
        <div className="grid items-end gap-8 border-b border-petrol/15 pb-12 lg:grid-cols-12 lg:gap-12 lg:pb-14">
          <div className="lg:col-span-7">
            <Reveal variante="fade">
              <p className="eyebrow mb-4 text-forest-mat">02 / A serra por dentro</p>
            </Reveal>
            <SplitHeading
              className="font-serif text-4xl tracking-tight text-petrol sm:text-5xl lg:text-7xl"
              stagger={0.12}
            >
              Uma serra.
              <br />
              <em className="text-forest-mat">Quatro paisagens.</em>
            </SplitHeading>
          </div>
          <Reveal variante="up" delay={0.25} className="lg:col-span-5 lg:justify-self-end">
            <p className="max-w-lg text-sm leading-relaxed text-sage-text sm:text-base">
              Passe o cursor ou toque em uma cidade para percorrer a Ibiapaba e descobrir o que
              torna cada lugar único.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-12">
          <Reveal variante="up" y={40} className="min-w-0 lg:col-span-8">
            <div
              role="group"
              className="overflow-x-auto border border-petrol/10 bg-mineral"
              aria-label="Mapa ilustrado interativo das cidades da Serra da Ibiapaba"
            >
              <div className="relative h-105 min-w-180 overflow-hidden sm:h-117.5 lg:min-w-0">
                <svg
                  className="absolute inset-0 h-full w-full"
                  viewBox="0 0 1000 500"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="serra-relevo" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8DAA96" stopOpacity=".58" />
                      <stop offset="100%" stopColor="#D7E2D7" stopOpacity=".12" />
                    </linearGradient>
                  </defs>

                  <path
                    d="M0 365 C75 330 111 301 182 315 C256 330 282 266 354 274 C423 282 443 225 505 241 C580 260 604 294 671 272 C736 251 758 185 824 198 C897 213 920 139 1000 121 L1000 500 L0 500 Z"
                    fill="url(#serra-relevo)"
                  />
                  <g fill="none" stroke="var(--forest-mat)" strokeOpacity=".16" strokeWidth="1.4">
                    <path d="M-40 402 C60 356 115 329 184 343 C260 359 295 291 359 300 C426 309 454 250 511 266 C583 286 610 321 676 298 C744 275 772 211 831 225 C903 241 937 165 1040 148" />
                    <path d="M-40 426 C60 380 115 353 184 367 C260 383 295 315 359 324 C426 333 454 274 511 290 C583 310 610 345 676 322 C744 299 772 235 831 249 C903 265 937 189 1040 172" />
                    <path d="M-40 450 C60 404 115 377 184 391 C260 407 295 339 359 348 C426 357 454 298 511 314 C583 334 610 369 676 346 C744 323 772 259 831 273 C903 289 937 213 1040 196" />
                    <path d="M-40 474 C60 428 115 401 184 415 C260 431 295 363 359 372 C426 381 454 322 511 338 C583 358 610 393 676 370 C744 347 772 283 831 297 C903 313 937 237 1040 220" />
                    <path d="M-40 498 C60 452 115 425 184 439 C260 455 295 387 359 396 C426 405 454 346 511 362 C583 382 610 417 676 394 C744 371 772 307 831 321 C903 337 937 261 1040 244" />
                  </g>

                  <path
                    d="M140 310 C224 285 307 265 390 250 S565 245 660 265 S806 210 880 170"
                    fill="none"
                    stroke="var(--forest-mat)"
                    strokeDasharray="5 9"
                    strokeLinecap="round"
                    strokeWidth="3"
                    strokeOpacity=".6"
                  />
                </svg>

                <div className="absolute left-5 top-5 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[9px] uppercase tracking-[0.16em] text-sage-text sm:left-7 sm:top-7">
                  <span>Travessia ilustrada</span>
                  <span className="text-sage-text/60">Fora de escala</span>
                </div>

                {CITY_STOPS.map((stop, index) => {
                  const city = CITIES.find((item) => item.slug === stop.slug);
                  if (!city) return null;

                  const isActive = city.slug === activeCity.slug;

                  return (
                    <button
                      key={city.slug}
                      type="button"
                      aria-label={`Mostrar ${city.name}, ${city.nickname}`}
                      aria-pressed={isActive}
                      onPointerEnter={() => setActiveSlug(city.slug)}
                      onFocus={() => setActiveSlug(city.slug)}
                      onClick={() => setActiveSlug(city.slug)}
                      className="group absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 rounded-sm p-2 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-mat"
                      style={{ left: `${stop.x}%`, top: `${stop.y}%` }}
                    >
                      <span
                        className={`grid size-10 place-items-center rounded-full border transition-all duration-300 ${
                          isActive
                            ? "scale-110 border-forest-mat bg-forest-mat text-white shadow-lg"
                            : "border-forest-mat/40 bg-mineral text-forest-mat group-hover:border-forest-mat group-hover:bg-forest-mat group-hover:text-white"
                        }`}
                      >
                        <MapPin className="size-4" />
                      </span>
                      <span
                        className={`whitespace-nowrap border px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider shadow-sm transition-colors ${
                          isActive
                            ? "border-petrol bg-petrol text-white"
                            : "border-petrol/10 bg-mineral/95 text-petrol"
                        }`}
                      >
                        0{index + 1} · {city.name}
                      </span>
                    </button>
                  );
                })}

                <div className="absolute bottom-5 left-5 font-mono text-[9px] uppercase tracking-[0.16em] text-sage-text/70 sm:bottom-7 sm:left-7">
                  Planalto · escarpa · Ceará
                </div>
              </div>
            </div>
            <p className="mt-3 font-mono text-[9px] uppercase tracking-wider text-sage-text/75">
              Arraste o mapa; passe o cursor, use Tab ou toque em um ponto
            </p>
          </Reveal>

          <Reveal variante="up" delay={0.15} className="lg:col-span-4">
            <aside
              aria-live="polite"
              className="flex h-full min-h-80 flex-col justify-between border border-petrol/10 bg-mineral p-7 sm:p-9 lg:min-h-125 lg:p-10"
            >
              <div>
                <div className="flex items-center justify-between border-b border-petrol/15 pb-4 font-mono text-[9px] uppercase tracking-[0.16em] text-forest-mat">
                  <span>Leitura do território</span>
                  <span>
                    0{activeIndex + 1} / 0{CITY_STOPS.length}
                  </span>
                </div>
                <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.18em] text-sage-text">
                  {activeCity.nickname}
                </p>
                <h3 className="mt-3 font-serif text-4xl leading-none text-petrol sm:text-5xl">
                  {activeCity.name}
                </h3>
                <p className="mt-6 text-sm leading-relaxed text-sage-text">{activeCity.intro}</p>
              </div>

              <div className="mt-8">
                <div className="border-t border-petrol/15 pt-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-forest-mat">
                    Um lugar para começar
                  </p>
                  <p className="mt-2 font-serif text-xl text-petrol">
                    {activeCity.attractions[0]?.title}
                  </p>
                </div>
                <Link
                  to={`/roteiros/${activeCity.slug}`}
                  className="mt-6 inline-flex items-center gap-2 border-b border-forest-mat pb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-forest-mat transition-colors hover:text-forest-deep"
                >
                  Explorar {activeCity.name}
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
