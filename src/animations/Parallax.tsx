import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap, prefersReducedMotion, registerGsap, ScrollTrigger } from "./presets";

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  /** Deslocamento total em % da altura do elemento durante a rolagem. */
  speed?: number;
  /** Escala extra no elemento interno para esconder as bordas do movimento. */
  scale?: number;
};

/**
 * Move o primeiro filho suavemente conforme a seção cruza a viewport,
 * criando profundidade (mesma ideia das camadas da hero).
 */
export function Parallax({ children, className, speed = 12, scale = 1 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) return;
    registerGsap();

    const alvo = el.firstElementChild as HTMLElement | null;
    if (!alvo) return;

    if (scale !== 1) gsap.set(alvo, { scale });

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        gsap.set(alvo, { yPercent: (self.progress - 0.5) * speed });
      },
    });

    return () => {
      st.kill();
      gsap.set(alvo, { clearProps: "transform" });
    };
  }, [speed, scale]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
