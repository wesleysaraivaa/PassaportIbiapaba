import { useLayoutEffect, useRef, type HTMLAttributes, type ReactNode } from "react";
import { gsap } from "gsap";
import { DEFAULT_DURATION, DEFAULT_EASE, useScrollPlugins } from "./presets";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  variante?: "up" | "fade";
  duration?: number;
  /** Deslocamento vertical inicial (px) usado na variante "up". */
  y?: number;
  start?: string;
} & Omit<HTMLAttributes<HTMLDivElement>, "children">;

/**
 * Revela o bloco quando ele entra na viewport.
 */
export function Reveal({
  children,
  className,
  variante = "up",
  delay = 0,
  duration = DEFAULT_DURATION,
  y = 30,
  start = "top 88%",
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const plugins = useScrollPlugins(ref);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !plugins) return;
    const { ScrollTrigger } = plugins;

    const destino = { autoAlpha: 1, duration, ease: DEFAULT_EASE, delay, paused: true };
    const tween =
      variante === "fade"
        ? gsap.fromTo(el, { autoAlpha: 0 }, destino)
        : gsap.fromTo(el, { autoAlpha: 0, y }, { ...destino, y: 0 });

    const st = ScrollTrigger.create({
      trigger: el,
      start,
      once: true,
      onEnter: () => tween.play(),
    });

    return () => {
      st.kill();
      tween.kill();
    };
  }, [plugins, variante, delay, duration, y, start]);

  return (
    <div ref={ref} className={className} {...rest}>
      {children}
    </div>
  );
}
