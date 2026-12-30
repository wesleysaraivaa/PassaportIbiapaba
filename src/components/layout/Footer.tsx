import { Link } from "react-router-dom";
import { ArrowUp, ArrowUpRight, Instagram, Mail, MessageCircle } from "lucide-react";
import { Parallax } from "@/animations";
import logo from "@/assets/logo_passaport_ibiapaba.webp";
import serra from "@/assets/parceiros/serra-de-tiangua.webp";
import { SITE, WHATSAPP_LINK, CITIES } from "@/data/site";
import { cn } from "@/utils/cn";
import { handleHashLinkClick } from "@/utils/smooth-scroll";

const secoes = [
  { hash: "inicio", label: "Início" },
  { hash: "roteiros-prontos", label: "Roteiros prontos" },
  { hash: "serra", label: "Mapa da serra" },
  { hash: "passeios", label: "Passeios na serra" },
  { hash: "diferenciais", label: "Diferenciais" },
  { hash: "depoimentos", label: "Depoimentos" },
  { hash: "contato", label: "Contato e reservas" },
];

const tituloMenu =
  "mb-2 text-[clamp(1.3125rem,3vw,1.5rem)] leading-[1.2] text-(--areia) min-[42rem]:mb-4";
const linkMenu = cn(
  "flex min-h-11 items-center gap-2 text-sm leading-[1.35] font-[450]",
  "min-[42rem]:min-h-10 min-[42rem]:text-[0.9375rem] lg:min-h-[2.375rem]",
);
const linkContato = "inline-flex min-h-11 items-center gap-2 hover:text-(--areia)";

function PaisagemRodape() {
  return (
    <>
      <Parallax
        className={cn(
          "pointer-events-none absolute inset-0 -z-20 h-[56%] overflow-hidden",
          "mask-[linear-gradient(black_55%,transparent)]",
          "min-[42rem]:h-[64%] min-[42rem]:mask-[linear-gradient(black_44%,transparent)]",
          "lg:left-1/2 lg:h-full lg:w-[min(80%,72rem)] lg:-translate-x-[62.5%]",
          "lg:mask-[linear-gradient(90deg,transparent,black_27%_62%,transparent)]",
        )}
        speed={5}
        scale={1.06}
      >
        <img
          src={serra}
          alt=""
          width={580}
          height={382}
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          className={cn(
            "size-full object-cover object-[10%_45%] saturate-[.68]",
            "min-[42rem]:w-[88%] min-[42rem]:object-[50%_39%]",
            "min-[42rem]:mask-[linear-gradient(90deg,black_72%,transparent)]",
            "lg:w-full lg:object-[50%_44%] lg:mask-none",
          )}
        />
      </Parallax>

      {/* O degradê horizontal preserva a luz entre as colunas e o vertical escurece a base. */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 -z-10",
          "bg-linear-[90deg,rgb(var(--fundo)/82%),rgb(var(--fundo)/72%)_52%,rgb(var(--fundo)/14%)_82%,rgb(var(--fundo)/45%)]",
          "min-[42rem]:bg-linear-[95deg,rgb(var(--fundo)/75%),rgb(var(--fundo)/15%)_50%,rgb(var(--fundo)/82%)]",
          "lg:bg-linear-[95deg,rgb(var(--fundo)/94%)_22%,rgb(var(--fundo)/32%)_39%,rgb(var(--fundo)/82%)_62%,rgb(var(--fundo)/92%)]",
        )}
      >
        <div
          className={cn(
            "absolute inset-0",
            "bg-linear-[var(--forest-deep),rgb(var(--fundo)/40%)_25%,rgb(var(--sombra)/85%)_48%,rgb(var(--sombra))]",
            "min-[42rem]:bg-linear-[var(--forest-deep),rgb(var(--fundo)/60%)_29%,rgb(var(--sombra)/70%)_61%,rgb(var(--sombra))]",
            "lg:bg-linear-[var(--forest-deep),rgb(var(--fundo)/30%)_32%,rgb(var(--sombra)/65%)_84%,rgb(var(--sombra))]",
          )}
        />
      </div>
      <div className="grain-overlay" aria-hidden="true" />
    </>
  );
}

export function Footer() {
  return (
    <footer
      id="rodape"
      data-bondinho-section
      data-bondinho="hide"
      className={cn(
        "relative isolate overflow-clip bg-forest-deep text-paper",
        "[--areia:#efd7a4] [--fundo:var(--fundo-escuro-rgb,18_60_51)] [--sombra:var(--sombra-rgb,9_32_26)]",
        "[&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-(--areia)",
        "motion-safe:[&_a]:transition-[color,background-color,box-shadow] motion-safe:[&_a]:duration-180",
      )}
    >
      <PaisagemRodape />

      <div className="container-editorial px-[clamp(1.25rem,4.6vw,4.5rem)] pt-[clamp(2.25rem,4vw,5rem)] pb-6">
        <div
          className={cn(
            "grid grid-cols-2 items-start gap-x-4 gap-y-6 min-[42rem]:gap-9",
            "lg:grid-cols-[minmax(0,1.5fr)_minmax(10rem,0.52fr)_minmax(16.5rem,0.86fr)]",
            "lg:gap-[clamp(2.5rem,6vw,7rem)]",
          )}
        >
          <div
            className={cn(
              "col-span-full min-[42rem]:grid min-[42rem]:grid-cols-[1.4fr_1fr]",
              "min-[42rem]:justify-items-start min-[42rem]:gap-x-8 lg:col-auto lg:block",
            )}
          >
            <Link
              to="/#inicio"
              onClick={handleHashLinkClick("inicio")}
              className={cn(
                "inline-flex items-center gap-3.5 font-serif leading-[1.1] tracking-[-0.04em]",
                "text-[clamp(1.32rem,6.7vw,1.85rem)] min-[42rem]:text-[1.75rem]",
                "lg:text-[clamp(1.75rem,2.6vw,2.75rem)] hover:text-(--areia)",
              )}
            >
              <img
                src={logo}
                alt=""
                width={175}
                height={192}
                loading="lazy"
                className={cn(
                  "h-[clamp(2.75rem,14vw,3.35rem)] w-auto lg:h-[clamp(3.5rem,5vw,4.2rem)]",
                  "drop-shadow-[0_5px_9px_rgb(var(--sombra)/45%)]",
                )}
              />
              <span>
                Passaport <em className="text-(--areia)">Ibiapaba</em>
              </span>
            </Link>
            <p
              className={cn(
                "mt-4 max-w-[40ch] text-[0.9375rem] leading-[1.65] text-pretty text-fog",
                "min-[42rem]:mt-3 min-[42rem]:text-base",
                "lg:mt-[1.35rem] lg:max-w-[37ch] lg:leading-[1.7]",
              )}
            >
              De Ubajara, no Ceará, guiamos viajantes pela Serra da Ibiapaba há mais de 11 anos.
            </p>

            <div
              className={cn(
                "mt-4.5 flex flex-col items-start gap-1",
                "min-[42rem]:col-start-2 min-[42rem]:row-span-2 min-[42rem]:row-start-1",
                "min-[42rem]:mt-0 min-[42rem]:self-center min-[42rem]:gap-2.5 lg:mt-6 lg:gap-5",
              )}
            >
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex min-h-11 items-center gap-2.5 rounded-full px-4.5 py-2.5",
                  "bg-(--areia) text-sm font-semibold leading-normal text-forest-deep hover:bg-paper",
                  "shadow-[0_6px_20px_rgb(var(--sombra)/40%)] hover:shadow-[0_9px_24px_rgb(var(--sombra)/55%)]",
                )}
              >
                <MessageCircle size={17} aria-hidden="true" />
                Conversar no WhatsApp
              </a>
              <div className="flex gap-6 text-sm text-fog">
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkContato}
                >
                  <Instagram size={16} aria-hidden="true" />
                  Instagram
                </a>
                <a href={`mailto:${SITE.email}`} className={linkContato}>
                  <Mail size={16} aria-hidden="true" />
                  E-mail
                </a>
              </div>
            </div>
          </div>

          <nav aria-labelledby="rodape-explore">
            <h2 id="rodape-explore" className={tituloMenu}>
              Explore
            </h2>
            <ul>
              {secoes.map(({ hash, label }) => (
                <li key={hash}>
                  <Link
                    to={`/#${hash}`}
                    onClick={handleHashLinkClick(hash)}
                    className={cn(linkMenu, "hover:text-(--areia)")}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="rodape-destinos">
            <h2 id="rodape-destinos" className={tituloMenu}>
              Destinos
            </h2>
            <ul>
              {CITIES.map(({ slug, name, nickname }) => (
                <li key={slug}>
                  <Link
                    to={`/passeios/${slug}`}
                    className={cn(linkMenu, "group justify-between hover:text-(--areia)")}
                  >
                    <span>{name}</span>
                    <small
                      className={cn(
                        "hidden text-xs text-fog group-hover:text-inherit sm:inline",
                        "motion-safe:transition-colors motion-safe:duration-180",
                      )}
                    >
                      {nickname}
                    </small>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/passeios"
                  className={cn(linkMenu, "group font-[550] text-(--areia) hover:text-paper")}
                >
                  Todos os passeios
                  <ArrowUpRight
                    size={16}
                    className={cn(
                      "hidden min-[23rem]:block motion-safe:transition-transform motion-safe:duration-220",
                      "motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5",
                    )}
                    aria-hidden="true"
                  />
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div
          className={cn(
            "mt-6 flex items-center justify-between gap-3 border-t border-white/16 pt-4.5",
            "text-xs leading-[1.6] text-fog/84 min-[42rem]:text-[0.8125rem] lg:mt-9",
          )}
        >
          <p>
            © {new Date().getFullYear()} {SITE.name}
            <span className="hidden sm:inline"> · </span>
            <span className="block sm:inline">CNPJ e Guia Cadastur · Ubajara, CE</span>
          </p>
          <a
            href="#topo"
            onClick={handleHashLinkClick("topo")}
            className={cn(
              "group inline-flex min-h-11 shrink-0 items-center gap-2.5",
              "text-sm leading-[1.6] text-paper hover:text-(--areia)",
            )}
          >
            <span className="sr-only sm:not-sr-only">Voltar ao topo</span>
            <span className="grid size-11 place-items-center rounded-full border border-current/40">
              <ArrowUp
                size={20}
                className={cn(
                  "text-(--areia) motion-safe:transition-transform motion-safe:duration-220",
                  "motion-safe:group-hover:-translate-y-0.5",
                )}
                aria-hidden="true"
              />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
