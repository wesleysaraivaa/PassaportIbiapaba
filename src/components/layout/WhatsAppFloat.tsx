import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { useLocation } from "react-router-dom";
import { WHATSAPP_LINK } from "@/data/site";
import { getScrollOffset } from "@/utils/smooth-scroll";

export function WhatsAppFloat() {
  const inicio = useLocation().pathname === "/";
  const [depoisDaHero, setDepoisDaHero] = useState(false);

  useEffect(() => {
    if (!inicio) return;

    const expedicoes = document.getElementById("expedicoes");
    if (!expedicoes) return;

    const atualizar = () => {
      setDepoisDaHero(
        window.scrollY > 0 && expedicoes.getBoundingClientRect().top <= getScrollOffset() + 1,
      );
    };

    atualizar();
    window.addEventListener("scroll", atualizar, { passive: true });
    window.addEventListener("resize", atualizar);

    return () => {
      window.removeEventListener("scroll", atualizar);
      window.removeEventListener("resize", atualizar);
    };
  }, [inicio]);

  if (inicio && !depoisDaHero) return null;

  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Reservar pelo WhatsApp"
      className="wa-pulse fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-forest-mat text-white px-5 py-3.5 shadow-xl hover:bg-forest-deep transition-colors"
    >
      <MessageCircle className="size-5" />
      <span className="hidden sm:inline font-mono text-xs uppercase tracking-widest font-medium">
        Reservar
      </span>
    </a>
  );
}
