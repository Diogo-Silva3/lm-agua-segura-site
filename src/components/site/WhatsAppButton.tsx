import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/config/site";

export function WhatsAppButton() {
  return (
    <Button asChild size="icon" className="fixed bottom-5 right-5 z-40 h-14 w-14 rounded-full border-2 border-ice bg-eco text-ice shadow-lg transition-transform hover:scale-105 hover:bg-eco/90" >
      <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Falar com a LM Água Segura pelo WhatsApp" title="Fale conosco pelo WhatsApp"><MessageCircle className="size-7" /></a>
    </Button>
  );
}