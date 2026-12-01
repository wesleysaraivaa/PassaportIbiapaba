import { MessageCircle } from "lucide-react";
import { WHATSAPP_LINK } from "@/data/site";

export function WhatsAppFloat() {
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
