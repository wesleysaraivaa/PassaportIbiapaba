import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X, MessageCircle, Mountain } from "lucide-react";
import { SITE, WHATSAPP_LINK } from "@/data/site";
import { handleHashLinkClick } from "@/utils/smooth-scroll";

const NAV = [
  { to: "/", label: "Início", num: "01", hash: undefined },
  { to: "/", label: "Roteiros prontos", num: undefined, hash: "roteiros-prontos" },
  { to: "/", label: "O Destino", num: "02", hash: "serra" },
  { to: "/", label: "Passeios", num: undefined, hash: "passeios" },
  { to: "/", label: "Diferenciais", num: "04", hash: "diferenciais" },
  { to: "/roteiros", label: "Roteiros", num: "05", hash: undefined },
  { to: "/", label: "Depoimentos", num: "06", hash: "depoimentos" },
  { to: "/", label: "Contato", num: "07", hash: "contato" },
] as const;

const SPY_IDS = NAV.flatMap(({ hash }) => (hash ? [hash] : []));

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string | null>(null);
  const location = useLocation();
  const pathname = location.pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Observador de seção ativa para destacar o link no menu
  useEffect(() => {
    if (pathname !== "/") {
      setActiveHash(null);
      return;
    }
    const els = SPY_IDS.map((id) => document.getElementById(id)).filter((el): el is HTMLElement =>
      Boolean(el),
    );
    if (!els.length) return;

    const compute = () => {
      const headerEl = document.querySelector("header.fixed");
      const headerH = headerEl ? headerEl.getBoundingClientRect().height : 64;
      const line = headerH + 60;
      let current: string | null = null;
      for (const el of els) {
        const top = el.getBoundingClientRect().top;
        if (top - line <= 0) current = el.id;
      }
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 8) {
        current = els[els.length - 1].id;
      }
      setActiveHash(current);
    };
    compute();
    window.addEventListener("scroll", compute, { passive: true });
    window.addEventListener("resize", compute);
    return () => {
      window.removeEventListener("scroll", compute);
      window.removeEventListener("resize", compute);
    };
  }, [pathname]);

  // Bloqueia a rolagem do corpo quando o menu móvel está aberto
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (item: (typeof NAV)[number]) => {
    if (item.to === "/roteiros") return pathname.startsWith("/roteiros");
    if (item.hash) return pathname === "/" && activeHash === item.hash;
    if (item.label === "Início") return pathname === "/" && activeHash === null;
    return false;
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-petrol/95 backdrop-blur-md border-b border-white/10 shadow-md py-3"
          : "bg-petrol/70 backdrop-blur-sm border-b border-white/5 py-4"
      } text-white`}
    >
      <div className="container-editorial flex items-center justify-between gap-6">
        {/* Logotipo da Marca */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 min-w-0 focus-visible:outline-2 focus-visible:outline-forest-mat focus-visible:outline-offset-4"
        >
          <div className="w-8 h-8 rounded-full bg-forest-mat border border-fog/30 flex items-center justify-center text-white group-hover:bg-forest-deep transition-colors">
            <Mountain className="size-4 text-fog" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-serif text-xl sm:text-2xl tracking-tight leading-none text-white group-hover:text-fog transition-colors">
              Passaport <span className="italic font-light">Ibiapaba</span>
            </span>
            <sup className="font-mono text-[9px] tracking-wider text-fog font-medium">°CE</sup>
          </div>
        </Link>

        {/* Navegação Desktop */}
        <nav className="hidden xl:flex items-center gap-5 2xl:gap-8">
          {NAV.map((item) => {
            const active = isActive(item);
            return (
              <Link
                key={`${item.to}-${item.hash ?? "root"}`}
                to={item.hash ? `${item.to}#${item.hash}` : item.to}
                onClick={handleHashLinkClick(item.hash)}
                aria-current={active ? "page" : undefined}
                className={`group/nav flex items-baseline gap-1 whitespace-nowrap text-[13px] font-medium tracking-wide transition-colors ${
                  active ? "text-fog" : "text-white/80 hover:text-white"
                }`}
              >
                <span className="relative">
                  {item.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-fog transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover/nav:w-full"
                    }`}
                  />
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Ação WhatsApp Desktop */}
        <div className="hidden sm:flex items-center gap-4">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-forest-mat hover:bg-forest-deep text-white font-mono text-xs uppercase tracking-wider transition-all duration-300 shadow-sm"
          >
            <MessageCircle className="size-3.5 text-fog" />
            <span>Falar no WhatsApp</span>
          </a>
        </div>

        {/* Botão Hamburguer Mobile */}
        <button
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="xl:hidden p-2 text-white hover:text-fog transition-colors focus-visible:outline-2 focus-visible:outline-forest-mat"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Gaveta do Menu Mobile */}
      {open && (
        <div className="xl:hidden fixed inset-x-0 top-15 bottom-0 bg-petrol/98 backdrop-blur-xl border-t border-white/10 overflow-y-auto">
          <div className="container-editorial py-8 flex flex-col gap-2">
            <p className="font-mono text-[10px] uppercase tracking-widest text-fog/70 mb-2">
              Menu de Navegação
            </p>
            {NAV.map((item) => (
              <Link
                key={`${item.to}-${item.hash ?? "root"}`}
                to={item.hash ? `${item.to}#${item.hash}` : item.to}
                onClick={(e) => {
                  setOpen(false);
                  handleHashLinkClick(item.hash)(e);
                }}
                className="flex items-baseline gap-3 py-3.5 text-2xl font-serif text-white hover:text-fog border-b border-white/10 transition-colors"
              >
                {item.num && <span className="font-mono text-xs text-fog/70">{item.num}</span>}
                <span>{item.label}</span>
              </Link>
            ))}

            <div className="mt-8 pt-6 border-t border-white/10 space-y-4">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="w-full inline-flex items-center justify-center gap-3 bg-forest-mat text-white px-6 py-4 font-mono text-xs font-semibold uppercase tracking-widest hover:bg-forest-deep transition-colors shadow-lg"
              >
                <MessageCircle className="size-4" />
                <span>Reservar pelo WhatsApp</span>
              </a>

              <div className="text-center font-mono text-[11px] text-white/60 space-y-1">
                <p>Ubajara · Serra da Ibiapaba · Ceará</p>
                <p>{SITE.email}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
