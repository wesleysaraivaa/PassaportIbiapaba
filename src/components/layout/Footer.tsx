import { Link } from "react-router-dom";
import { ArrowUp, ArrowUpRight, Instagram, Mail, MessageCircle } from "lucide-react";
import { Parallax } from "@/animations";
import logo from "@/assets/logo_passaport_ibiapaba.webp";
import serra from "@/assets/parceiros/serra-de-tiangua.webp";
import { SITE, WHATSAPP_LINK, CITIES } from "@/data/site";
import { handleHashLinkClick } from "@/utils/smooth-scroll";
import "@/styles/rodape.css";

const secoes = [
  { hash: "inicio", label: "Início" },
  { hash: "roteiros-prontos", label: "Roteiros prontos" },
  { hash: "serra", label: "Mapa da serra" },
  { hash: "passeios", label: "Passeios na serra" },
  { hash: "diferenciais", label: "Diferenciais" },
  { hash: "depoimentos", label: "Depoimentos" },
  { hash: "contato", label: "Contato e reservas" },
];

export function Footer() {
  return (
    <footer id="rodape" className="rodape" data-bondinho-section data-bondinho="hide">
      <Parallax className="rodape-paisagem" speed={5} scale={1.06}>
        <img
          src={serra}
          alt=""
          width={580}
          height={382}
          loading="lazy"
          decoding="async"
          fetchPriority="low"
        />
      </Parallax>
      <div className="grain-overlay" aria-hidden="true" />

      <div className="container-editorial">
        <div className="rodape-colunas">
          <div className="rodape-apresentacao">
            <Link to="/#inicio" onClick={handleHashLinkClick("inicio")} className="rodape-marca">
              <img src={logo} alt="" width={175} height={192} loading="lazy" />
              <span>
                Passaport <em>Ibiapaba</em>
              </span>
            </Link>
            <p>
              De Ubajara, no Ceará, guiamos viajantes pela Serra da Ibiapaba há mais de 11 anos.
            </p>

            <div className="rodape-contato">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="rodape-whatsapp"
              >
                <MessageCircle size={17} aria-hidden="true" />
                Conversar no WhatsApp
              </a>
              <div className="flex gap-6 text-sm text-fog">
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2"
                >
                  <Instagram size={16} aria-hidden="true" />
                  Instagram
                </a>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex min-h-11 items-center gap-2"
                >
                  <Mail size={16} aria-hidden="true" />
                  E-mail
                </a>
              </div>
            </div>
          </div>

          <nav aria-labelledby="rodape-explore">
            <h2 id="rodape-explore">Explore</h2>
            <ul>
              {secoes.map(({ hash, label }) => (
                <li key={hash}>
                  <Link
                    to={`/#${hash}`}
                    onClick={handleHashLinkClick(hash)}
                    className="rodape-link"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="rodape-destinos">
            <h2 id="rodape-destinos">Destinos</h2>
            <ul>
              {CITIES.map(({ slug, name, nickname }) => (
                <li key={slug}>
                  <Link to={`/passeios/${slug}`} className="rodape-link justify-between">
                    <span>{name}</span>
                    <small className="hidden text-xs text-fog sm:inline">{nickname}</small>
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/passeios" className="rodape-link rodape-todos">
                  Todos os passeios
                  <ArrowUpRight size={16} className="hidden min-[23rem]:block" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="rodape-base">
          <p>
            © {new Date().getFullYear()} {SITE.name}
            <span className="hidden sm:inline"> · </span>
            <span className="block sm:inline">CNPJ e Guia Cadastur · Ubajara, CE</span>
          </p>
          <a href="#topo" onClick={handleHashLinkClick("topo")} className="rodape-topo">
            <span className="sr-only sm:not-sr-only">Voltar ao topo</span>
            <span className="grid size-11 place-items-center rounded-full border border-current/40">
              <ArrowUp size={20} aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
