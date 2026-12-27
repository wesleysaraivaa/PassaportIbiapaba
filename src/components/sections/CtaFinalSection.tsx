import { MessageCircle, Phone, Mail, Instagram, ArrowUpRight } from "lucide-react";
import sunset from "@/assets/viajantes-mirante.webp";
import { SITE, WHATSAPP_LINK } from "@/data/site";
import { smoothScrollToHash } from "@/utils/smooth-scroll";
import { Parallax, Reveal, SplitHeading } from "@/animations";

export function CtaFinalSection() {
  return (
    <section
      id="contato"
      className="relative min-h-155 lg:min-h-175 overflow-hidden flex items-center justify-center bg-forest-deep text-white border-t border-white/10 scroll-mt-16"
    >
      {/* Imagem de fundo com iluminação calorosa de entardecer */}
      <Parallax className="absolute inset-0" speed={18} scale={1.16}>
        <img
          src={sunset}
          alt="Pôr do sol na Serra da Ibiapaba"
          width={1024}
          height={1280}
          className="h-full w-full object-cover brightness-[0.35] saturate-[1.1]"
          loading="lazy"
        />
      </Parallax>
      <div className="absolute inset-0 bg-linear-to-t from-forest-deep via-forest-deep/70 to-forest-deep/50 pointer-events-none" />
      <div className="grain-overlay opacity-30 pointer-events-none" />

      <div className="relative z-10 container-editorial py-24 text-center max-w-4xl mx-auto space-y-8">
        <Reveal variante="fade">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-mat/40 border border-fog/30 text-fog font-mono text-xs uppercase tracking-widest">
            <span>Próxima Parada</span>
            <span>•</span>
            <span>Serra da Ibiapaba, Ceará</span>
          </div>
        </Reveal>

        <SplitHeading
          className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[0.95] tracking-tight text-white"
          stagger={0.12}
        >
          Sua viagem inesquecível <br />
          <em className="text-fog italic font-normal">começa aqui.</em>
        </SplitHeading>

        <Reveal variante="up" delay={0.15}>
          <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto font-light leading-relaxed">
            Tire dúvidas, confira a previsão do tempo para a serra e monte o roteiro perfeito com
            quem é de Ubajara. Atendimento ágil e personalizado.
          </p>
        </Reveal>

        {/* Botões de ação */}
        <Reveal variante="up" delay={0.25} className="pt-4">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-forest-mat text-white font-semibold uppercase text-xs tracking-widest hover:bg-fog hover:text-forest-deep transition-all duration-300 shadow-xl"
            >
              <MessageCircle className="size-4" />
              <span>Falar no WhatsApp</span>
            </a>

            <a
              href="#passeios"
              onClick={(e) => {
                e.preventDefault();
                smoothScrollToHash("passeios");
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 border border-white/30 text-white font-semibold uppercase text-xs tracking-widest hover:border-white hover:bg-white/20 transition-all duration-300"
            >
              <span>Ver passeios</span>
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </Reveal>

        {/* Faixa com informações de contato */}
        <Reveal variante="fade" delay={0.35} className="pt-10 border-t border-white/15">
          <div className="flex flex-wrap items-center justify-center gap-8 font-mono text-xs text-white/70">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-fog transition-colors"
            >
              <Phone className="size-3.5 text-fog/80" />
              <span>(88) 99000-0000</span>
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="flex items-center gap-2 hover:text-fog transition-colors"
            >
              <Mail className="size-3.5 text-fog/80" />
              <span>{SITE.email}</span>
            </a>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-fog transition-colors"
            >
              <Instagram className="size-3.5 text-fog/80" />
              <span>@passaportibiapaba</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
