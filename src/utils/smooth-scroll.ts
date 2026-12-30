import { prefersReducedMotion } from "@/animations/presets";

export function getScrollOffset() {
  // Lê a altura real do cabeçalho para adaptar o deslocamento dinamicamente.
  const header = document.querySelector("header.fixed");
  const headerHeight = header ? header.getBoundingClientRect().height : 64;

  // Adiciona um respiro proporcional ao tamanho da tela.
  const gap = window.innerWidth < 768 ? 16 : 24;

  return headerHeight + gap;
}

export function scrollToHash(hash: string, behavior: ScrollBehavior, offset = getScrollOffset()) {
  const id = hash.replace(/^#/, "");
  const el = document.getElementById(id);
  if (!el) return false;

  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  el.focus({ preventScroll: true });
  window.scrollTo({ top, behavior });
  return true;
}

export function smoothScrollToHash(hash: string, offset = getScrollOffset()) {
  const id = hash.replace(/^#/, "");
  if (!scrollToHash(id, prefersReducedMotion() ? "instant" : "smooth", offset)) return false;

  // Atualiza a URL sem recarregar a rota
  if (window.history.pushState) {
    window.history.pushState(null, "", `#${id}`);
  } else {
    window.location.hash = id;
  }

  return true;
}

export function handleHashLinkClick(hash: string | undefined) {
  return (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!hash || e.currentTarget.pathname !== window.location.pathname) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    if (smoothScrollToHash(hash)) {
      e.preventDefault();
    }
  };
}
