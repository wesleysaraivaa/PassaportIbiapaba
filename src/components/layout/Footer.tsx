import { Link } from "react-router-dom";
import { Instagram, Mail, MessageCircle, Mountain, ArrowUpRight } from "lucide-react";
import { SITE, WHATSAPP_LINK, CITIES } from "@/data/site";
import { handleHashLinkClick, smoothScrollToHash } from "@/utils/smooth-scroll";

export function Footer() {
  return (
    <footer className="bg-forest-deep text-white border-t border-white/10">
      <div className="container-editorial pt-24 pb-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/15">
          <div className="lg:col-span-5 space-y-6">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-forest-mat border border-fog/30 flex items-center justify-center text-fog">
                <Mountain className="size-4" />
              </div>
              <span className="font-serif text-2xl tracking-tight text-white">
                Passaport <span className="italic font-light">Ibiapaba</span>
              </span>
              <sup className="font-mono text-[9px] tracking-wider text-fog/80">°CE</sup>
            </Link>

            <p className="text-sm text-white/75 max-w-sm leading-relaxed">
              Roteiros turísticos guiados na Serra da Ibiapaba, Ceará. Conduzindo viajantes com
              segurança, respeito à natureza e hospitalidade ubajarense há mais de 11 anos.
            </p>

            <div className="pt-2">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-forest-mat text-white font-mono text-xs uppercase tracking-wider font-semibold hover:bg-fog hover:text-forest-deep transition-colors"
              >
                <MessageCircle className="size-3.5" />
                <span>Conversar no WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 lg:col-start-7 space-y-4">
            <p className="font-mono text-[10px] tracking-widest uppercase text-fog/70">Navegação</p>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link to="/" className="hover:text-fog transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link
                  to="/#roteiros-prontos"
                  onClick={handleHashLinkClick("roteiros-prontos")}
                  className="hover:text-fog transition-colors"
                >
                  Roteiros prontos
                </Link>
              </li>
              <li>
                <a
                  href="#serra"
                  onClick={(e) => {
                    e.preventDefault();
                    smoothScrollToHash("serra");
                  }}
                  className="hover:text-fog transition-colors"
                >
                  O Destino (Cidades)
                </a>
              </li>
              <li>
                <a
                  href="#passeios"
                  onClick={(e) => {
                    e.preventDefault();
                    smoothScrollToHash("passeios");
                  }}
                  className="hover:text-fog transition-colors"
                >
                  Passeios confirmados
                </a>
              </li>
              <li>
                <a
                  href="#diferenciais"
                  onClick={(e) => {
                    e.preventDefault();
                    smoothScrollToHash("diferenciais");
                  }}
                  className="hover:text-fog transition-colors"
                >
                  Diferenciais & Como Funciona
                </a>
              </li>
              <li>
                <Link
                  to="/roteiros"
                  className="hover:text-fog transition-colors inline-flex items-center gap-1"
                >
                  <span>Galeria de Roteiros</span>
                  <ArrowUpRight className="size-3" />
                </Link>
              </li>
              <li>
                <a
                  href="#contato"
                  onClick={(e) => {
                    e.preventDefault();
                    smoothScrollToHash("contato");
                  }}
                  className="hover:text-fog transition-colors"
                >
                  Contato & Reservas
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <p className="font-mono text-[10px] tracking-widest uppercase text-fog/70">
              Destinos na Serra
            </p>
            <ul className="space-y-2.5 text-sm text-white/75">
              {CITIES.map((c) => (
                <li key={c.slug}>
                  <Link
                    to={`/roteiros/${c.slug}`}
                    className="hover:text-fog transition-colors flex items-center justify-between"
                  >
                    <span>{c.name}</span>
                    <span className="font-mono text-[10px] text-white/40 uppercase">
                      {c.nickname}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-white/60 font-mono">
          <p>
            © {new Date().getFullYear()} {SITE.name} · CNPJ e Guia Cadastur Ubajara, CE.
          </p>

          <div className="flex items-center gap-6">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-fog transition-colors inline-flex items-center gap-1.5"
            >
              <MessageCircle className="size-3.5" />
              <span>WhatsApp</span>
            </a>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-fog transition-colors inline-flex items-center gap-1.5"
            >
              <Instagram className="size-3.5" />
              <span>Instagram</span>
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="hover:text-fog transition-colors inline-flex items-center gap-1.5"
            >
              <Mail className="size-3.5" />
              <span>E-mail</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
