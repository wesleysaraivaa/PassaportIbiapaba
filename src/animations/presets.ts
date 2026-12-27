import { useEffect, useState, type RefObject } from "react";
import { useInView } from "framer-motion";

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

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function useScrollPlugins(ref: RefObject<HTMLElement | null>) {
  const near = useInView(ref, { margin: "320px 0px", once: true });
  const [plugins, setPlugins] = useState<typeof import("./plugins") | null>(null);

  useEffect(() => {
    if (!near || prefersReducedMotion()) return;
    let active = true;
    import("./plugins").then((module) => {
      if (!active) return;
      module.registerGsap();
      setPlugins(module);
    });
    return () => {
      active = false;
    };
  }, [near]);

  return plugins;
}
