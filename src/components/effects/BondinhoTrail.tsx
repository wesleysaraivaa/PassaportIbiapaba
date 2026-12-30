import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
  useMotionValueEvent,
} from "framer-motion";
import { BondinhoModal } from "./BondinhoModal";
type Tone = "ink" | "paper" | "gold";
type Mode = "hide" | "show" | "spotlight";

function BondinhoSvg({ tone, spotlight }: { tone: Tone; spotlight: boolean }) {
  // Paleta adaptativa
  const bodyFill = tone === "ink" ? "#f5efe1" : "var(--fundo-escuro, #1a201c)";
  const bodyStroke = tone === "gold" ? "#d4a24a" : tone === "paper" ? "#d4a24a" : "#d4a24a";
  const windowFill = spotlight ? "#f3c46a" : tone === "paper" ? "#d4a24a" : "#f5efe1";

  return (
    <svg
      width="74"
      height="92"
      viewBox="0 0 74 92"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      {/* Braço de fixação */}
      <line x1="37" y1="0" x2="37" y2="14" stroke={bodyStroke} strokeWidth="1.5" />
      {/* Roldana */}
      <circle cx="37" cy="6" r="4" fill={bodyFill} stroke={bodyStroke} strokeWidth="1.25" />
      <circle cx="37" cy="6" r="1.5" fill={bodyStroke} />
      {/* Suspensão */}
      <line x1="22" y1="20" x2="37" y2="14" stroke={bodyStroke} strokeWidth="1.25" />
      <line x1="52" y1="20" x2="37" y2="14" stroke={bodyStroke} strokeWidth="1.25" />
      {/* Corpo da cabine */}
      <rect
        x="10"
        y="20"
        width="54"
        height="56"
        rx="6"
        fill={bodyFill}
        stroke={bodyStroke}
        strokeWidth="1.5"
      />
      {/* Friso do teto */}
      <rect x="10" y="20" width="54" height="6" rx="3" fill={bodyStroke} opacity="0.35" />
      {/* Janelas */}
      <rect
        x="16"
        y="30"
        width="18"
        height="22"
        rx="2"
        fill={windowFill}
        opacity={spotlight ? 0.95 : 0.6}
      />
      <rect
        x="40"
        y="30"
        width="18"
        height="22"
        rx="2"
        fill={windowFill}
        opacity={spotlight ? 0.95 : 0.6}
      />
      {/* Faixa inferior */}
      <rect x="10" y="58" width="54" height="3" fill={bodyStroke} opacity="0.4" />
      {/* Porta */}
      <rect x="30" y="62" width="14" height="14" rx="1.5" fill={bodyStroke} opacity="0.25" />
      {/* Base / pés */}
      <line x1="18" y1="80" x2="18" y2="88" stroke={bodyStroke} strokeWidth="1.25" />
      <line x1="56" y1="80" x2="56" y2="88" stroke={bodyStroke} strokeWidth="1.25" />
      {/* Brilho quando em destaque */}
      {spotlight && (
        <rect
          x="6"
          y="16"
          width="62"
          height="64"
          rx="8"
          fill="none"
          stroke="#d4a24a"
          strokeOpacity="0.35"
          strokeWidth="6"
          filter="blur(4px)"
        />
      )}
    </svg>
  );
}

export function BondinhoTrail() {
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const enabled = pathname !== "/" && !prefersReducedMotion;
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const pathLength = useRef(0);
  const [pos, setPos] = useState({ x: 0, y: 0, angle: 0 });
  const [tone, setTone] = useState<Tone>("paper");
  const [mode, setMode] = useState<Mode>("show");
  const [sway, setSway] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [hovered, setHovered] = useState(false);

  // Quem conduz a cabine é o mouse, não a rolagem: a altura do cursor na tela
  // vira a posição do bondinho no cabo (sem isso ele descia sozinho e parava no rodapé).
  const cursorY = useMotionValue(0.12);
  const curso = useSpring(cursorY, { stiffness: 80, damping: 22, mass: 0.6 });

  const place = useCallback((progress: number) => {
    const path = pathRef.current;
    const length = pathLength.current;
    if (!path || length === 0) return;

    const clamped = Math.min(1, Math.max(0, progress));
    const dist = clamped * length;
    const pt = path.getPointAtLength(dist);
    const ahead = path.getPointAtLength(Math.min(length, dist + 2));
    const angle = (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI - 90;
    setPos({ x: pt.x, y: pt.y, angle });
  }, []);

  // Mede o cabo quando o SVG entra no DOM e ao redimensionar a janela.
  useLayoutEffect(() => {
    if (!enabled) return;

    const measure = () => {
      if (!pathRef.current) return;
      pathLength.current = pathRef.current.getTotalLength();
      place(curso.get());
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [curso, enabled, place]);

  // Onde estiver o mouse, a cabine desliza pelo cabo até essa altura
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cursorY.set(Math.min(1, Math.max(0, e.clientY / window.innerHeight)));
    };
    window.addEventListener("pointermove", onPointerMove);
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [cursorY]);

  // Posiciona a cabine conforme o cursor sobe e desce
  useMotionValueEvent(curso, "change", place);

  // Balanço contínuo sutil
  useEffect(() => {
    if (!enabled) return;
    let raf = 0;
    const start = performance.now();
    const loop = (t: number) => {
      const dt = (t - start) / 1000;
      setSway(Math.sin(dt * 1.6) * 3 + Math.sin(dt * 0.7) * 1.5);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [enabled]);

  // Observa as seções para definir o modo e tom do bondinho
  useEffect(() => {
    if (!enabled) return;

    setMode("show");
    setTone("paper");
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-bondinho-section]"));
    if (!sections.length) return;

    const visiveis = new Map<HTMLElement, number>();
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) visiveis.set(el, entry.intersectionRatio);
          else visiveis.delete(el);
        }

        // O rodapé tem prioridade enquanto estiver visível, mesmo em telas altas.
        const secoes = Array.from(visiveis)
          .sort((a, b) => b[1] - a[1])
          .map(([el]) => el);
        const secao = secoes.find((el) => el.dataset.bondinho === "hide") ?? secoes[0];
        setMode((secao?.dataset.bondinho as Mode) || "show");
        setTone((secao?.dataset.bondinhoTone as Tone) || "paper");
      },
      { threshold: [0.15, 0.4, 0.7] },
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, [enabled, pathname]);

  if (!enabled) return null;

  // Oculta em telas pequenas — muito poluído no celular
  const visible = mode !== "hide";
  const cableColor =
    tone === "paper" ? "rgb(var(--sombra-rgb, 20 28 24) / 35%)" : "rgba(245,239,225,0.35)";

  return (
    <>
      <div
        ref={containerRef}
        inert={!visible}
        className="pointer-events-none fixed inset-0 z-40 hidden lg:block"
      >
        <svg
          className="absolute inset-0 h-full w-full transition-opacity duration-300"
          opacity={visible ? 1 : 0}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden
        >
          {/* O cabo — uma curva em S suave do topo à base pela lateral direita */}
          <path
            ref={pathRef}
            d="M 92 14 C 86 30, 96 42, 88 56 S 80 78, 90 92"
            stroke={cableColor}
            strokeWidth="0.18"
            fill="none"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Bondinho — posicionado via porcentagem da viewport */}
        <motion.div
          className="absolute"
          style={{
            left: `${pos.x}%`,
            top: `${pos.y}%`,
            transform: "translate(-50%, -10%)",
          }}
          animate={{ opacity: visible ? 1 : 0, filter: visible ? "blur(0px)" : "blur(8px)" }}
          transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <motion.button
            type="button"
            onClick={() => setModalOpen(true)}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setHovered(true)}
            onBlur={() => setHovered(false)}
            aria-label="Ver vídeo do bondinho de Ubajara"
            className="relative block cursor-pointer bg-transparent border-0 p-0"
            style={{
              rotate: pos.angle + sway,
              pointerEvents: visible ? "auto" : "none",
            }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            {/* Brilho pulsante */}
            <motion.span
              className="absolute inset-0 -m-3 rounded-full"
              style={{ boxShadow: "0 0 40px 8px rgba(212,162,74,0.55)" }}
              animate={{ opacity: hovered ? 1 : [0.25, 0.55, 0.25] }}
              transition={
                hovered ? { duration: 0.3 } : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
              }
            />
            <BondinhoSvg tone={tone} spotlight={mode === "spotlight" || hovered} />

            {/* Dica flutuante (tooltip) */}
            <motion.span
              className="absolute right-full top-1/2 -translate-y-1/2 mr-4 whitespace-nowrap bg-ink text-paper px-3 py-2 font-mono text-[10px] uppercase tracking-widest pointer-events-none"
              initial={false}
              animate={{
                opacity: hovered && visible ? 1 : 0,
                x: hovered && visible ? 0 : 8,
              }}
              transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
            >
              Ver o passeio
              <span className="ml-2 text-gold">→</span>
              <span className="absolute left-full top-1/2 -translate-y-1/2 border-y-4 border-y-transparent border-l-4 border-l-ink" />
            </motion.span>
          </motion.button>
        </motion.div>
      </div>

      <BondinhoModal open={modalOpen} onOpenChange={setModalOpen} />
    </>
  );
}
