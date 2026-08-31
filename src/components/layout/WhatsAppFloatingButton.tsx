import { MessageCircle } from "lucide-react";

import { WHATSAPP_URL } from "@/lib/constants";

/**
 * Bouton WhatsApp flottant discret, présent sur toutes les pages
 * (rendu dans le Layout). Message pré-rempli via WHATSAPP_URL.
 */
function WhatsAppFloatingButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Nous écrire sur WhatsApp"
      className="fixed right-5 bottom-5 z-40 flex size-12 items-center justify-center rounded-full bg-primary text-white shadow-md transition-transform hover:scale-105 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      <MessageCircle className="size-5" strokeWidth={1.5} aria-hidden="true" />
    </a>
  );
}

export default WhatsAppFloatingButton;