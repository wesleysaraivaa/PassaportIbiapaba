import { useEffect, useRef, useState } from "react";
import { ChevronRight, Menu, MessageCircle, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/logo_passaport_ibiapaba.webp";
import { SITE, WHATSAPP_LINK } from "@/data/site";
import { handleHashLinkClick } from "@/utils/smooth-scroll";
import "@/styles/header.css";

const NAV = [
  { to: "/", label: "Início", hash: "inicio" },
  { to: "/", label: "Roteiros", hash: "roteiros-prontos" },
  { to: "/passeios", label: "Passeios", hash: undefined },
  { to: "/", label: "Diferenciais", hash: "diferenciais" },
  { to: "/", label: "Depoimentos", hash: "depoimentos" },
  { to: "/", label: "Contato", hash: "contato" },
] as const;

const SPY_IDS = NAV.flatMap(({ hash }) => (hash && hash !== "inicio" ? [hash] : []));

export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string | null>(null);
  const { pathname, key } = useLocation();

  useEffect(() => {
    const sections =
      pathname === "/"
        ? SPY_IDS.map((id) => document.getElementById(id)).filter((el): el is HTMLElement =>
            Boolean(el),
          )
        : [];

    const onScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 30);
      if (!scrollY || !sections.length) {
        setActiveHash(null);
        return;
      }

      const line = (headerRef.current?.getBoundingClientRect().height ?? 64) + 60;
      let current: string | null = null;

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) current = section.id;
      }

      if (window.innerHeight + scrollY >= document.body.offsetHeight - 8) {
        current = sections.at(-1)?.id ?? null;
      }

      setActiveHash(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    menuRef.current?.close();
  }, [key]);

  useEffect(() => {
    if (!open) return;

    const desktop = window.matchMedia("(min-width: 80rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) menuRef.current?.close();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    desktop.addEventListener("change", closeOnDesktop);
    closeOnDesktop();

    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  function openMenu() {
    const menu = menuRef.current;
    if (!menu || menu.open) return;
    menu.showModal();
    setOpen(true);
  }

  function closeMenu() {
    menuRef.current?.close();
  }

  function isActive(item: (typeof NAV)[number]) {
    if (item.to === "/passeios") {
      return pathname === "/passeios" || pathname.startsWith("/passeios/");
    }

    if (pathname !== "/") return false;
    return item.hash === "inicio" ? activeHash === null : activeHash === item.hash;
  }

  const links = NAV.map((item) => (
    <li key={item.label}>
      <Link
        to={item.hash ? `${item.to}#${item.hash}` : item.to}
        onClick={(event) => {
          closeMenu();
          handleHashLinkClick(item.hash)(event);
        }}
        aria-current={isActive(item) ? (item.hash ? "location" : "page") : undefined}
        className="site-nav-link"
      >
        {item.label}
        <ChevronRight aria-hidden="true" className="site-nav-chevron" size={17} strokeWidth={1.6} />
      </Link>
    </li>
  ));

  const contact = (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      onClick={closeMenu}
      className="site-nav-contact"
    >
      <MessageCircle size={16} strokeWidth={1.7} aria-hidden="true" />
      Falar no WhatsApp
    </a>
  );

  return (
    <header
      ref={headerRef}
      className="site-header fixed inset-x-0 top-0 z-50"
      data-home={pathname === "/"}
      data-scrolled={scrolled}
      data-solid={scrolled || pathname !== "/"}
    >
      <div className="site-header-row">
        <Link
          to="/#inicio"
          onClick={handleHashLinkClick("inicio")}
          className="site-brand"
          aria-label={`${SITE.name} CE`}
        >
          <img src={logo} alt="" width={175} height={192} className="site-brand-logo" />
          <span className="site-brand-name">
            Passaport <em>Ibiapaba</em>
          </span>
          <sup className="site-brand-local">CE</sup>
        </Link>

        <nav className="site-header-nav" aria-label="Navegação principal">
          <ul>{links}</ul>
        </nav>

        <div className="site-header-actions">
          {contact}
          <button
            type="button"
            className="site-header-menu-button"
            aria-label="Abrir menu"
            aria-expanded={open}
            aria-haspopup="dialog"
            aria-controls="site-menu-mobile"
            onClick={openMenu}
          >
            <Menu size={22} strokeWidth={1.7} aria-hidden="true" />
            <span>Menu</span>
          </button>
        </div>
      </div>

      <dialog
        ref={menuRef}
        id="site-menu-mobile"
        className="site-menu"
        aria-labelledby="site-menu-title"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;

          const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < left ||
            event.clientX > right ||
            event.clientY < top ||
            event.clientY > bottom
          ) {
            closeMenu();
          }
        }}
      >
        <div className="site-menu-head">
          <h2 id="site-menu-title">Menu</h2>
          <button
            type="button"
            className="site-menu-close"
            aria-label="Fechar menu"
            onClick={closeMenu}
          >
            <X size={21} strokeWidth={1.7} aria-hidden="true" />
          </button>
        </div>

        <nav className="site-menu-nav" aria-label="Navegação principal">
          <ul>{links}</ul>
        </nav>

        <div className="site-menu-contact">
          {contact}
          <p>Ubajara · Serra da Ibiapaba · Ceará</p>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
      </dialog>
    </header>
  );
}
