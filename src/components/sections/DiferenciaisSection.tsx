import {
  ShieldCheck,
  HeartHandshake,
  Award,
  Users,
  Compass,
  CalendarCheck,
  PhoneCall,
  Sparkles,
} from "lucide-react";
import { ABOUT_IMAGE, WHATSAPP_LINK } from "@/data/site";
import { Parallax, Reveal, SplitHeading } from "@/animations";

const DIFFERENTIALS = [
  {
    icon: Compass,
    title: "Guia nativo de Ubajara",
    description:
      "Nosso fundador nasceu na serra e atua há mais de 11 anos como guia. Conhece cada atalho, fenda rochosa, lenda e melhor horário para cada mirante.",
    metric: "11+ anos",
    metricLabel: "de experiência",
  },
  {
    icon: Users,
    title: "Mais de 30 mil viajantes",
    description:
      "Já conduzimos com segurança mais de 30.000 visitantes do Ceará, de todo o Brasil e de outros países, sempre com avaliações de excelência.",
    metric: "30.000+",
    metricLabel: "pessoas guiadas",
  },
  {
    icon: ShieldCheck,
    title: "Segurança e credenciamento",
    description:
      "Roteiros planejados com equipamentos adequados, seguro e condutores certificados para o Parque Nacional de Ubajara e áreas de proteção.",
    metric: "100%",
    metricLabel: "compromisso",
  },
  {
    icon: HeartHandshake,
    title: "Acolhimento serrano autêntico",
    description:
      "Parcerias consolidadas com as melhores hospedagens, cafés coloniais, engenhos de cachaça e produtores de flores da Ibiapaba.",
    metric: "Rede local",
    metricLabel: "conexões reais",
  },
];

const STEPS = [
  {
    num: "01",
    icon: CalendarCheck,
    title: "Escolha seus passeios",
    description:
      "Navegue pelas opções em Ubajara, Tianguá, Viçosa e São Benedito de acordo com os dias da sua viagem.",
  },
  {
    num: "02",
    icon: PhoneCall,
    title: "Fale no WhatsApp",
    description:
      "Tire dúvidas sobre o clima, informe o tamanho do seu grupo e receba a programação ideal com valores claros.",
  },
  {
    num: "03",
    icon: Sparkles,
    title: "Suba a serra",
    description:
      "Encontre seu guia no ponto combinado e viva uma experiência inesquecível com tranquilidade total.",
  },
];

export function DiferenciaisSection() {
  return (
    <section
      id="diferenciais"
      className="bg-mineral text-petrol py-24 lg:py-36 border-t border-petrol/10 scroll-mt-16"
    >
      <div className="container-editorial">
        {/* Cabeçalho dos diferenciais */}
        <div className="grid lg:grid-cols-12 gap-8 items-end pb-16 border-b border-petrol/15">
          <div className="lg:col-span-8">
            <Reveal variante="fade">
              <p className="eyebrow text-forest-mat mb-3">
                04 — Por Que Escolher o Passaport Ibiapaba
              </p>
            </Reveal>
            <SplitHeading
              className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-petrol"
              stagger={0.12}
            >
              Guiado por quem vive <br />
              <em className="text-forest-mat italic">e ama esta serra.</em>
            </SplitHeading>
          </div>
          <Reveal variante="up" delay={0.25} className="lg:col-span-4">
            <p className="text-sm sm:text-base text-sage-text leading-relaxed">
              Transformamos uma simples visita em memórias que ficam para sempre. Conheça a história
              e os números concretos da nossa equipe.
            </p>
          </Reveal>
        </div>

        {/* Destaque do fundador e história */}
        <div className="mt-16 grid lg:grid-cols-12 gap-12 items-center">
          <Reveal variante="up" y={50} className="lg:col-span-5 relative">
            <Parallax
              speed={16}
              scale={1.14}
              className="aspect-[4/5] overflow-hidden border border-petrol/15 shadow-lg bg-petrol/10"
            >
              <img
                src={ABOUT_IMAGE}
                alt="Equipe do Passaport Ibiapaba"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </Parallax>
            <div className="absolute -bottom-6 -right-6 hidden sm:block p-5 bg-forest-deep text-white border border-white/10 shadow-xl max-w-xs">
              <p className="font-mono text-[10px] text-fog uppercase tracking-widest">
                Compromisso
              </p>
              <p className="mt-1 font-serif text-xl">Hospitalidade de raiz cearense.</p>
            </div>
          </Reveal>

          <Reveal variante="up" stagger={0.12} className="lg:col-span-7 space-y-6 lg:pl-6">
            <p className="font-serif text-3xl sm:text-4xl leading-tight text-petrol">
              “Nossa missão é mostrar a beleza da serra com respeito à natureza, segurança e o calor
              humano de quem nasceu aqui.”
            </p>
            <p className="text-sm sm:text-base text-sage-text leading-relaxed">
              O Passaport Ibiapaba nasceu do amor de um filho ubajarense pelas trilhas, cavernas e
              mirantes da Chapada da Ibiapaba. Com mais de uma década no turismo receptivo, nosso
              trabalho vai além de levar aos pontos turísticos: conectamos o visitante às pessoas, à
              culinária e aos segredos da nossa serra.
            </p>

            {/* Grade de diferenciais */}
            <Reveal variante="up" stagger={0.09} className="grid sm:grid-cols-2 gap-4 pt-4">
              {DIFFERENTIALS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="p-5 bg-white border border-petrol/10 space-y-2">
                    <div className="flex items-center justify-between">
                      <Icon className="size-5 text-forest-mat" />
                      <span className="font-mono text-xs font-semibold text-forest-mat">
                        {item.metric}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg font-medium text-petrol">{item.title}</h3>
                    <p className="text-xs text-sage-text leading-relaxed">{item.description}</p>
                  </div>
                );
              })}
            </Reveal>
          </Reveal>
        </div>

        {/* Como Funciona a Reserva (Passo a Passo) */}
        <div className="mt-24 pt-20 border-t border-petrol/15">
          <div className="text-center max-w-2xl mx-auto">
            <Reveal variante="fade">
              <p className="eyebrow text-forest-mat">Passo a Passo Simples</p>
            </Reveal>
            <SplitHeading
              className="mt-3 font-serif text-3xl sm:text-4xl text-petrol"
              stagger={0.1}
            >
              Como agendar sua experiência
            </SplitHeading>
            <Reveal variante="fade" delay={0.15}>
              <p className="mt-3 text-xs sm:text-sm text-sage-text">
                Sem burocracia. Atendimento rápido e transparente direto pelo WhatsApp oficial.
              </p>
            </Reveal>
          </div>

          <Reveal variante="up" stagger={0.12} className="mt-12 grid md:grid-cols-3 gap-8">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <div
                  key={i}
                  className="relative p-7 bg-white border border-petrol/10 flex flex-col justify-between space-y-4 shadow-sm"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-forest-mat">
                        {step.num}
                      </span>
                      <Icon className="size-5 text-forest-mat" />
                    </div>
                    <h4 className="font-serif text-xl text-petrol">{step.title}</h4>
                    <p className="text-xs text-sage-text leading-relaxed">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </Reveal>

          <Reveal variante="up" className="mt-10 text-center">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-forest-mat text-white hover:bg-forest-deep font-semibold uppercase text-xs tracking-widest transition-colors shadow-md"
            >
              <span>Conversar agora no WhatsApp</span>
              <Award className="size-4" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
