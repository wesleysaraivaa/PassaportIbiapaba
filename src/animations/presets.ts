import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

/** Easing e durações compartilhados com a hero (mesma linguagem de movimento). */
export const EASE = {
  out: "expo.out",
  soft: "power3.out",
  gentle: "power2.out",
} as const;

export const DUR = {
  fast: 0.7,
  base: 1.1,
  slow: 1.6,
  cinema: 2.2,
} as const;

let iniciado = false;

/** Registra os plugins do GSAP e recalcula após fontes/imagens carregarem. */
export function registerGsap() {
  if (iniciado || typeof window === "undefined") return;
  iniciado = true;
  gsap.registerPlugin(ScrollTrigger, SplitText);

  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener("load", refresh);
  if (document.fonts?.ready) document.fonts.ready.then(refresh).catch(() => {});
}

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export { gsap, ScrollTrigger, SplitText };
