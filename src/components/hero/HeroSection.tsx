import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowDown, MessageCircle } from "lucide-react";
import { gsap } from "gsap";
import { WHATSAPP_LINK } from "@/data/site";
import { smoothScrollToHash } from "@/utils/smooth-scroll";
import "@/styles/hero.css";

const FOLGA = 90;

const UNIDADE = {
  computador: (L: number, A: number) => Math.min(L, A * 1.9) / 100,
  celular: (L: number, A: number) => Math.max(L, A * 0.62) / 100,
};

const telaAtual = () => (window.innerWidth <= 760 ? "celular" : "computador");

const SAIDA = {
  texto: [0.02, 0.3],
  textoSobe: 0.62,
  hud: [0, 0.22],
  sombra: [0.02, 0.3],
  ilha: [0.28, 0.58],
  veu: [0.5, 0.9],
  muro: [1.16, 1.62],
};

const limitar = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const suave = (a: number, b: number, v: number) => {
  const t = limitar((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const palcoRef = useRef<HTMLDivElement>(null);
  const chamadaRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [horaTexto, setHoraTexto] = useState("10:40");

  useLayoutEffect(() => {
    const hero = heroRef.current;
    const chamada = chamadaRef.current;
    if (!hero || !chamada) return;

    const medirChamada = () => {
      hero.style.setProperty("--altura-chamada", `${chamada.offsetHeight}px`);
    };

    medirChamada();
    const observer = new ResizeObserver(medirChamada);
    observer.observe(chamada);
    return () => observer.disconnect();
  }, []);

  // Relógio vivo no HUD
  useEffect(() => {
    const atualizaHora = () => {
      const agora = new Date();
      const h = String(agora.getHours()).padStart(2, "0");
      const m = String(agora.getMinutes()).padStart(2, "0");
      setHoraTexto(`${h}:${m}`);
    };
    atualizaHora();
    const timer = setInterval(atualizaHora, 15000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setMounted(true);
    const hero = heroRef.current;
    const palco = palcoRef.current;
    if (!hero || !palco) return;

    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1. Gerador de grão de filme uma vez em canvas
    if (!document.documentElement.style.getPropertyValue("--grao")) {
      const c = document.createElement("canvas");
      c.width = c.height = 180;
      const ctx = c.getContext("2d");
      if (ctx) {
        const img = ctx.createImageData(180, 180);
        const d = img.data;
        for (let i = 0; i < d.length; i += 4) {
          const v = 128 + (Math.random() + Math.random() - 1) * 120;
          d[i] = d[i + 1] = d[i + 2] = v;
          d[i + 3] = 255;
        }
        ctx.putImageData(img, 0, 0);
        document.documentElement.style.setProperty("--grao", `url(${c.toDataURL("image/png")})`);
      }
    }

    // 2. Posicionamento e loop de deriva das nuvens
    const itensNuvens: Array<{
      el: HTMLDivElement;
      img: HTMLImageElement;
      tela: string;
      x: number;
      y: number;
      w: number;
      proporcao: () => number;
      vel: number;
      blur: number;
    }> = [];

    const camadasNuvens = palco.querySelectorAll<HTMLElement>("[data-nuvens]");
    camadasNuvens.forEach((camada) => {
      const vel = Number(camada.dataset.vel) || 0.5;
      const blur = Number(camada.dataset.blur) || 0;
      const imgs = camada.querySelectorAll<HTMLImageElement>(":scope > img");

      imgs.forEach((img) => {
        const el = document.createElement("div");
        el.className = img.hasAttribute("data-espelhada") ? "nuvem nuvem--flip" : "nuvem";
        if (img.dataset.opacidade) el.style.opacity = img.dataset.opacidade;
        img.before(el);
        el.append(img);
        img.decoding = "async";
        img.draggable = false;
        const d = img.dataset;

        itensNuvens.push({
          el,
          img,
          tela: d.tela || "computador",
          x: Number(d.x) || 0,
          y: Number(d.y) || 0.5,
          w: Number(d.largura) || 20,
          proporcao: () =>
            (Number(img.getAttribute("height")) || img.naturalHeight || 1) /
            (Number(img.getAttribute("width")) || img.naturalWidth || 1),
          vel,
          blur,
        });
      });
    });

    const posicionarNuvens = () => {
      const tela = telaAtual();
      const L = palco.clientWidth;
      const A = palco.clientHeight;
      const u = UNIDADE[tela](L, A);

      itensNuvens.forEach((n) => {
        n.el.hidden = n.tela !== tela;
        if (n.el.hidden) return;
        const w = n.w * u;
        const h = w * n.proporcao();
        const inicio = -w - FOLGA;
        const percurso = L + w + 2 * FOLGA;
        const dur = percurso / (n.vel * u);
        const fase = ((((n.x * L - inicio) / percurso) % 1) + 1) % 1;
        const s = n.el.style;
        s.width = `${w}px`;
        s.height = `${h}px`;
        s.top = `${n.y * A - h / 2}px`;
        s.setProperty("--de", `${inicio}px`);
        s.setProperty("--ate", `${inicio + percurso}px`);
        s.setProperty("--x", `${n.x * L}px`);
        s.setProperty("--dur", `${dur.toFixed(2)}s`);
        s.setProperty("--atraso", `${(-fase * dur).toFixed(2)}s`);
        s.setProperty("--blur", `${((n.blur * u) / 14).toFixed(2)}px`);
      });
    };

    posicionarNuvens();
    const onResize = () => posicionarNuvens();
    window.addEventListener("resize", onResize);

    // 3. Mascara no bondinho
    const ilhaImg = palco.querySelector<HTMLImageElement>(".ilha__img");
    const ilhaCaixa = palco.querySelector<HTMLElement>(".ilha");
    if (ilhaImg && ilhaCaixa) {
      ilhaCaixa.style.aspectRatio = "574 / 1024";
      ilhaCaixa.style.setProperty("--ilha-mascara", `url("${ilhaImg.src}")`);
    }

    if (reduzido) return;

    // 4. Orquestração da Entrada (GSAP Timeline)
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

    // Estado inicial invisível
    gsap.set('[data-camada="ceu"] > .camada__in', { autoAlpha: 0 });
    gsap.set('[data-camada="fundo"] > .camada__in', { autoAlpha: 0, y: 40 });
    gsap.set('[data-camada="horizonte"] > .camada__in', { autoAlpha: 0, y: 70 });
    gsap.set('[data-camada="ilha"] > .camada__in', {
      autoAlpha: 0,
      y: -30,
      scale: 0.96,
    });
    gsap.set('[data-camada="frente"] > .camada__in', { autoAlpha: 0, y: 130 });
    gsap.set(".sombra-in", { autoAlpha: 0 });
    gsap.set(".marca__letra", { yPercent: 115, visibility: "hidden" });
    gsap.set(".marca__sol", { scale: 0, rotate: -140 });
    gsap.set(".linha > span", { yPercent: 115, visibility: "hidden" });
    gsap.set(".chamada__botoes", { autoAlpha: 0, y: 18 });
    gsap.set(".hud p", { autoAlpha: 0 });
    gsap.set(".dica", { autoAlpha: 0 });

    tl.to(
      '[data-camada="ceu"] > .camada__in',
      { autoAlpha: 1, duration: 1.4, ease: "power2.inOut" },
      0,
    )
      .to('[data-camada="fundo"] > .camada__in', { autoAlpha: 1, y: 0, duration: 2.2 }, 0.3)
      .to('[data-camada="horizonte"] > .camada__in', { autoAlpha: 1, y: 0, duration: 2.2 }, 0.45)
      .to(
        '[data-camada="ilha"] > .camada__in',
        { autoAlpha: 1, y: 0, scale: 1, duration: 2.8, ease: "power3.out" },
        0.6,
      )
      .to('[data-camada="frente"] > .camada__in', { autoAlpha: 1, y: 0, duration: 2.4 }, 0.8)
      .to(".sombra-in", { autoAlpha: 1, duration: 1.6, ease: "power1.out" }, 0.9)
      .set(".marca__letra", { visibility: "visible" }, 1.15)
      .to(".marca__letra", { yPercent: 0, duration: 1.4, stagger: 0.05 }, 1.15)
      .to(".marca__sol", { scale: 1, rotate: 0, duration: 1.6 }, 1.55)
      .set(".linha > span", { visibility: "visible" }, 1.4)
      .to(".linha > span", { yPercent: 0, duration: 1.2, stagger: 0.09 }, 1.4)
      .to(".chamada__botoes", { autoAlpha: 1, y: 0, duration: 1.1 }, 1.7)
      .to(".hud p", { autoAlpha: 1, duration: 0.6, stagger: 0.12, ease: "power1.out" }, 1.3)
      .to(".dica", { autoAlpha: 0.85, duration: 1.2, ease: "power1.out" }, 2.3);

    // 5. Parallax do cursor + Saída da rolagem sincronizada
    const RATO = { x: 38, y: 22 };
    const camadas = [...palco.querySelectorAll<HTMLElement>(".camada[data-camada]")]
      .filter((el) => el.dataset.camada !== "muro")
      .map((el) => ({
        el,
        prof: Number(el.dataset.prof) || 0,
        saida: Number(el.dataset.saida) || 0,
        escala: Number(el.dataset.escala) || 0,
        ilha: el.dataset.camada === "ilha",
      }));

    const ilhaElemento = palco.querySelector<HTMLElement>(".ilha");
    const muro = palco.querySelector<HTMLElement>('[data-camada="muro"]');
    const textos = hero.querySelectorAll<HTMLElement>(".texto");
    const chamada = chamadaRef.current;
    const huds = palco.querySelectorAll<HTMLElement>(".hud");
    const veu = palco.querySelector<HTMLElement>(".veu");
    const sombra = palco.querySelector<HTMLElement>(".sombra");

    const alvo = { x: 0, y: 0 };
    const rato = { x: 0, y: 0 };
    let prog = 0;
    const H = palco.clientHeight;
    let frameId = 0;

    const onPointerMove = (e: PointerEvent) => {
      alvo.x = (e.clientX / window.innerWidth) * 2 - 1;
      alvo.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const onPointerLeave = () => {
      alvo.x = 0;
      alvo.y = 0;
    };

    window.addEventListener("pointermove", onPointerMove);
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    const alvoProg = () => {
      const curso = hero.offsetHeight - window.innerHeight;
      return curso > 0 ? limitar(window.scrollY / curso) : 0;
    };

    let antes = performance.now();
    const animarQuadro = (agora: number) => {
      const dt = Math.min(0.05, (agora - antes) / 1000);
      antes = agora;
      const kRato = 1 - Math.pow(1 - 0.065, dt * 60);
      const kProg = 1 - Math.pow(1 - 0.16, dt * 60);
      rato.x += (alvo.x - rato.x) * kRato;
      rato.y += (alvo.y - rato.y) * kRato;
      const p = alvoProg();
      prog += (p - prog) * kProg;
      if (Math.abs(p - prog) < 0.0004) prog = p;

      // Desenhar transformações de cada camada
      for (const c of camadas) {
        if (c.ilha) {
          // O bondinho se desloca ao longo da diagonal do cabo de aço (descida suave)
          // txCabo avança para a direita e tyCabo desce na mesma proporção do cabo
          const txCabo = prog * 160;
          const tyCabo = prog * 135;
          const tx = -rato.x * RATO.x * c.prof + txCabo;
          const ty = -rato.y * RATO.y * c.prof + tyCabo;
          const s = 1 + prog * c.escala;
          c.el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${s.toFixed(4)})`;
          c.el.style.opacity = (1 - suave(SAIDA.ilha[0], SAIDA.ilha[1], prog)).toFixed(3);
        } else {
          const tx = -rato.x * RATO.x * c.prof;
          const ty = -rato.y * RATO.y * c.prof - prog * c.saida * H;
          const s = 1 + prog * c.escala;
          c.el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${s.toFixed(4)})`;
        }
      }

      // Inclinação física pendular do bondinho reagindo dinamicamente ao mouse
      if (ilhaElemento) {
        const balancoMouse = -rato.x * 3.8;
        ilhaElemento.style.setProperty("--balanco-mouse", `${balancoMouse.toFixed(2)}deg`);
      }

      if (muro) {
        const ty = (SAIDA.muro[0] - prog * SAIDA.muro[1]) * H;
        muro.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
      }

      const tOpac = 1 - suave(SAIDA.texto[0], SAIDA.texto[1], prog);
      const deslocamentoTexto = (-prog * SAIDA.textoSobe * H).toFixed(1);
      textos.forEach((texto) => {
        texto.style.opacity = tOpac.toFixed(3);
        texto.style.transform = `translate3d(0, ${deslocamentoTexto}px, 0)`;
      });
      if (chamada) chamada.inert = tOpac <= 0.01;

      huds.forEach((h) => {
        h.style.opacity = (1 - suave(SAIDA.hud[0], SAIDA.hud[1], prog)).toFixed(3);
      });

      if (sombra) {
        sombra.style.opacity = (1 - suave(SAIDA.sombra[0], SAIDA.sombra[1], prog)).toFixed(3);
      }

      if (veu) {
        veu.style.opacity = suave(SAIDA.veu[0], SAIDA.veu[1], prog).toFixed(3);
      }

      frameId = requestAnimationFrame(animarQuadro);
    };

    frameId = requestAnimationFrame(animarQuadro);

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      cancelAnimationFrame(frameId);
      tl.kill();
    };
  }, []);

  const handleVerPasseios = (e: React.MouseEvent) => {
    e.preventDefault();
    smoothScrollToHash("passeios");
  };

  return (
    <>
      <div className="grao" aria-hidden="true" />

      <header ref={heroRef} className="hero-zenite" id="inicio">
        <div ref={palcoRef} className="palco">
          {/* 1. Céu, Serra e Cabo do Teleférico */}
          <div className="camada camada--ceu" data-camada="ceu" data-prof="0.05" data-saida="0.06">
            <div className="camada__in">
              <div className="ceu" />
              <svg
                className="serra"
                viewBox="0 0 1000 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M0 100 L0 74 C60 70 110 58 170 62 C230 66 260 52 320 50 C380 48 420 64 480 66 C540 68 580 54 640 44 C690 36 730 42 780 50 C830 58 870 40 920 36 C955 33 980 40 1000 44 L1000 100 Z" />
              </svg>
              <svg
                className="cabo-teleferico"
                viewBox="0 0 1000 600"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="caboAcoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1a2e26" stopOpacity="0.75" />
                    <stop offset="50%" stopColor="#455e53" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#1a2e26" stopOpacity="0.75" />
                  </linearGradient>
                </defs>
                {/* Cabo de sustentação do teleférico alinhado exatamente ao braço mecânico da cabine */}
                <path
                  d="M 320 -90 L 1050 535"
                  stroke="url(#caboAcoGrad)"
                  strokeWidth="3.2"
                  fill="none"
                  strokeLinecap="round"
                />
                {/* Cabo auxiliar de tração */}
                <path
                  d="M 335 -76 L 1065 549"
                  stroke="#15201B"
                  strokeWidth="1.4"
                  fill="none"
                  opacity="0.45"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          {/* 2. Nuvens de Fundo */}
          <div
            className="camada camada--fundo"
            data-camada="fundo"
            data-prof="0.18"
            data-saida="0.16"
          >
            <div className="camada__in nuvens" data-nuvens="fundo" data-vel="0.32" data-blur="0.8">
              <img
                src="/img/nuvem-2.webp"
                width="350"
                height="211"
                alt=""
                data-tela="computador"
                data-x="0.03"
                data-y="0.36"
                data-largura="11"
                data-espelhada="true"
                data-opacidade="0.8"
              />
              <img
                src="/img/nuvem-7.webp"
                width="279"
                height="210"
                alt=""
                data-tela="computador"
                data-x="0.77"
                data-y="0.22"
                data-largura="9"
                data-opacidade="0.75"
              />
              <img
                src="/img/nuvem-4.webp"
                width="434"
                height="255"
                alt=""
                data-tela="computador"
                data-x="0.89"
                data-y="0.4"
                data-largura="12"
                data-opacidade="0.8"
              />
              <img
                src="/img/nuvem-1.webp"
                width="1110"
                height="240"
                alt=""
                data-tela="computador"
                data-x="0.6"
                data-y="0.33"
                data-largura="18"
                data-opacidade="0.55"
              />
              <img
                src="/img/nuvem-7.webp"
                width="279"
                height="210"
                alt=""
                data-tela="computador"
                data-x="0.16"
                data-y="0.19"
                data-largura="6"
                data-espelhada="true"
                data-opacidade="0.5"
              />

              {/* Celular */}
              <img
                src="/img/nuvem-2.webp"
                width="350"
                height="211"
                alt=""
                data-tela="celular"
                data-x="-0.12"
                data-y="0.22"
                data-largura="34"
                data-espelhada="true"
                data-opacidade="0.85"
              />
              <img
                src="/img/nuvem-7.webp"
                width="279"
                height="210"
                alt=""
                data-tela="celular"
                data-x="0.66"
                data-y="0.17"
                data-largura="22"
                data-opacidade="0.7"
              />
              <img
                src="/img/nuvem-4.webp"
                width="434"
                height="255"
                alt=""
                data-tela="celular"
                data-x="0.78"
                data-y="0.44"
                data-largura="26"
                data-opacidade="0.8"
              />
            </div>
          </div>

          {/* 3. Mar de Nuvens do Horizonte */}
          <div
            className="camada camada--horizonte"
            data-camada="horizonte"
            data-prof="0.34"
            data-saida="0.32"
          >
            <div
              className="camada__in nuvens"
              data-nuvens="horizonte"
              data-vel="0.55"
              data-blur="0.3"
            >
              <div className="neblina neblina--horizonte" />
              <img
                src="/img/nuvem-3.webp"
                width="705"
                height="369"
                alt=""
                data-tela="computador"
                data-x="-0.05"
                data-y="0.53"
                data-largura="33"
              />
              <img
                src="/img/nuvem-6.webp"
                width="1208"
                height="246"
                alt=""
                data-tela="computador"
                data-x="0.16"
                data-y="0.67"
                data-largura="74"
              />
              <img
                src="/img/nuvem-1.webp"
                width="1110"
                height="240"
                alt=""
                data-tela="computador"
                data-x="0.6"
                data-y="0.61"
                data-largura="52"
                data-espelhada="true"
              />
              <img
                src="/img/nuvem-4.webp"
                width="434"
                height="255"
                alt=""
                data-tela="computador"
                data-x="0.86"
                data-y="0.53"
                data-largura="19"
                data-espelhada="true"
              />

              {/* Celular */}
              <img
                src="/img/nuvem-3.webp"
                width="705"
                height="369"
                alt=""
                data-tela="celular"
                data-x="-0.36"
                data-y="0.47"
                data-largura="78"
              />
              <img
                src="/img/nuvem-6.webp"
                width="1208"
                height="246"
                alt=""
                data-tela="celular"
                data-x="0.04"
                data-y="0.56"
                data-largura="150"
              />
              <img
                src="/img/nuvem-1.webp"
                width="1110"
                height="240"
                alt=""
                data-tela="celular"
                data-x="0.52"
                data-y="0.5"
                data-largura="110"
                data-espelhada="true"
              />
            </div>
          </div>

          {/* 4. O Bondinho Real de Ubajara */}
          <div
            className="camada camada--ilha"
            data-camada="ilha"
            data-prof="0.58"
            data-saida="0.6"
            data-escala="-0.14"
          >
            <div className="camada__in">
              <div className="ilha" title="Teleférico do Parque Nacional de Ubajara">
                <div className="ilha__flutua">
                  <img
                    className="ilha__img"
                    src="/img/bondinho-ubajara.png"
                    alt="Cabine amarela real do teleférico de Ubajara suspensa no céu sobre as nuvens da serra"
                    width="574"
                    height="1024"
                    fetchPriority="high"
                    decoding="async"
                  />
                  <div className="ilha__ar" aria-hidden="true" />
                </div>
                <div className="ilha__nevoa" aria-hidden="true" />
              </div>
            </div>
          </div>

          {/* 5. Nuvens da Frente */}
          <div
            className="camada camada--frente"
            data-camada="frente"
            data-prof="1"
            data-saida="1.25"
            data-escala="0.38"
          >
            <div className="camada__in nuvens" data-nuvens="frente" data-vel="0.95" data-blur="0">
              <div className="neblina neblina--frente" />
              <img
                src="/img/nuvem-6.webp"
                width="1208"
                height="246"
                alt=""
                data-tela="computador"
                data-x="0.3"
                data-y="0.83"
                data-largura="72"
                data-espelhada="true"
              />
              <img
                src="/img/nuvem-1.webp"
                width="1110"
                height="240"
                alt=""
                data-tela="computador"
                data-x="-0.2"
                data-y="0.88"
                data-largura="80"
              />
              <img
                src="/img/nuvem-3.webp"
                width="705"
                height="369"
                alt=""
                data-tela="computador"
                data-x="0.72"
                data-y="0.79"
                data-largura="36"
                data-espelhada="true"
              />
              <img
                src="/img/nuvem-7.webp"
                width="279"
                height="210"
                alt=""
                data-tela="computador"
                data-x="0.06"
                data-y="0.74"
                data-largura="13"
              />
              <img
                src="/img/nuvem-2.webp"
                width="350"
                height="211"
                alt=""
                data-tela="computador"
                data-x="0.5"
                data-y="0.97"
                data-largura="30"
              />

              {/* Celular */}
              <img
                src="/img/nuvem-6.webp"
                width="1208"
                height="246"
                alt=""
                data-tela="celular"
                data-x="-0.3"
                data-y="0.62"
                data-largura="160"
                data-espelhada="true"
              />
              <img
                src="/img/nuvem-3.webp"
                width="705"
                height="369"
                alt=""
                data-tela="celular"
                data-x="0.56"
                data-y="0.6"
                data-largura="82"
                data-espelhada="true"
              />
              <img
                src="/img/nuvem-1.webp"
                width="1110"
                height="240"
                alt=""
                data-tela="celular"
                data-x="0.2"
                data-y="0.74"
                data-largura="170"
              />
            </div>
          </div>

          {/* 6. Sombra de Nuvem Suave */}
          <div className="sombra-in" aria-hidden="true">
            <div className="sombra" />
          </div>

          {/* 7. Muro de Nuvens Desfocadas que Fecham a Tela na Saída */}
          <div className="camada camada--muro" data-camada="muro" aria-hidden="true">
            <div className="camada__in nuvens" data-nuvens="muro" data-vel="0.5" data-blur="2.2">
              <div className="neblina neblina--muro" />
              <img
                src="/img/nuvem-3.webp"
                width="705"
                height="369"
                alt=""
                data-tela="computador"
                data-x="-0.05"
                data-y="0.17"
                data-largura="70"
              />
              <img
                src="/img/nuvem-4.webp"
                width="434"
                height="255"
                alt=""
                data-tela="computador"
                data-x="0.6"
                data-y="0.15"
                data-largura="52"
                data-espelhada="true"
              />
              <img
                src="/img/nuvem-6.webp"
                width="1208"
                height="246"
                alt=""
                data-tela="computador"
                data-x="-0.3"
                data-y="0.42"
                data-largura="160"
                data-espelhada="true"
              />
              <img
                src="/img/nuvem-1.webp"
                width="1110"
                height="240"
                alt=""
                data-tela="computador"
                data-x="0.36"
                data-y="0.47"
                data-largura="140"
              />
              <img
                src="/img/nuvem-3.webp"
                width="705"
                height="369"
                alt=""
                data-tela="computador"
                data-x="0.42"
                data-y="0.66"
                data-largura="80"
                data-espelhada="true"
              />

              {/* Celular */}
              <img
                src="/img/nuvem-3.webp"
                width="705"
                height="369"
                alt=""
                data-tela="celular"
                data-x="-0.4"
                data-y="0.14"
                data-largura="150"
              />
              <img
                src="/img/nuvem-4.webp"
                width="434"
                height="255"
                alt=""
                data-tela="celular"
                data-x="0.45"
                data-y="0.12"
                data-largura="110"
                data-espelhada="true"
              />
              <img
                src="/img/nuvem-6.webp"
                width="1208"
                height="246"
                alt=""
                data-tela="celular"
                data-x="-1"
                data-y="0.38"
                data-largura="320"
                data-espelhada="true"
              />
            </div>
          </div>

          {/* Véu creme suave que cobre na rolagem */}
          <div className="veu" aria-hidden="true" />

          {/* HUD Atmosférico nos cantos */}
          <div className="hud hud--esq">
            <p>03° 51′ S · Ubajara, CE · Elev. 847,5m</p>
            <p>Parque Nacional · Gruta e Mirantes</p>
          </div>

          <div className="hud hud--dir text-right">
            <p>{horaTexto} · Teleférico Aberto</p>
            <p>Percurso ≈ 550m · Desnível 220m</p>
          </div>

          {/* Texto Principal da Hero */}
          <div className="texto">
            <h1 className="marca">
              <span className="marca__linha">
                {"Passaport".split("").map((letra, i) => (
                  <span key={i} className="marca__letra">
                    {letra}
                  </span>
                ))}
              </span>
              <span className="marca__linha">
                {"Ibiapaba".split("").map((letra, i) => (
                  <span key={i} className="marca__letra">
                    {letra}
                  </span>
                ))}
                <span className="marca__sol" aria-hidden="true">
                  <svg viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="16" />
                    <line
                      x1="50"
                      y1="12"
                      x2="50"
                      y2="28"
                      stroke="currentColor"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                    <line
                      x1="50"
                      y1="72"
                      x2="50"
                      y2="88"
                      stroke="currentColor"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                    <line
                      x1="12"
                      y1="50"
                      x2="28"
                      y2="50"
                      stroke="currentColor"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                    <line
                      x1="72"
                      y1="50"
                      x2="88"
                      y2="50"
                      stroke="currentColor"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                    <line
                      x1="23"
                      y1="23"
                      x2="34"
                      y2="34"
                      stroke="currentColor"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                    <line
                      x1="66"
                      y1="66"
                      x2="77"
                      y2="77"
                      stroke="currentColor"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                    <line
                      x1="23"
                      y1="77"
                      x2="34"
                      y2="66"
                      stroke="currentColor"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                    <line
                      x1="66"
                      y1="34"
                      x2="77"
                      y2="23"
                      stroke="currentColor"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </h1>
          </div>

          <div className="dica">[ role para descer a serra ]</div>
        </div>

        <div className="chamada-camada">
          <div className="texto texto--chamada">
            <div className="chamada" ref={chamadaRef}>
              <p className="chamada__texto">
                <span className="linha">
                  <span>Roteiros guiados por quem</span>
                </span>{" "}
                <span className="linha">
                  <span>
                    <strong>nasceu em Ubajara.</strong> Cachoeiras,
                  </span>
                </span>{" "}
                <span className="linha">
                  <span>mirantes e a serra no seu ritmo.</span>
                </span>
              </p>

              <div className="chamada__botoes flex flex-wrap items-center gap-3">
                <a
                  href="#passeios"
                  onClick={handleVerPasseios}
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-forest-mat hover:bg-forest-deep transition-all duration-300 ring-1 ring-white/30 shadow-[0_10px_30px_-6px_rgba(0,0,0,0.65)] focus-visible:outline-2 focus-visible:outline-white"
                >
                  <span>Ver passeios</span>
                  <ArrowDown className="size-4" />
                </a>

                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#14233a]/95 hover:bg-[#14233a] border border-white/35 hover:border-white/55 backdrop-blur-md transition-all duration-300 shadow-[0_10px_30px_-8px_rgba(0,0,0,0.55)]"
                >
                  <MessageCircle className="size-4 text-fog" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
