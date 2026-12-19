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
  window.scrollTo({ top, behavior });
  return true;
}

export function smoothScrollToHash(hash: string, offset = getScrollOffset()) {
  const id = hash.replace(/^#/, "");
  if (!scrollToHash(id, "smooth", offset)) return false;

  // Atualiza a URL sem recarregar a rota
  if (window.history.pushState) {
    window.history.pushState(null, "", `#${id}`);
  } else {
    window.location.hash = id;
  }

  return true;
}

export function handleHashLinkClick(hash: string | undefined) {
  return (e: React.MouseEvent) => {
    if (!hash) return;
    const currentPath = window.location.pathname;
    if (currentPath !== "/") return; // deixa o roteador cuidar da navegação com hash entre páginas
    if (smoothScrollToHash(hash)) {
      e.preventDefault();
    }
  };
}
