import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/config/site";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export function WhatsAppButton() {
  const buttonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!buttonRef.current) return;

    // Animação de entrada dramática
    gsap.fromTo(
      buttonRef.current,
      {
        scale: 0,
        rotation: -180,
        opacity: 0,
      },
      {
        scale: 1,
        rotation: 0,
        opacity: 1,
        duration: 0.8,
        delay: 1,
        ease: "back.out(2)",
      }
    );

    // Animação de pulsação contínua
    gsap.to(buttonRef.current, {
      scale: 1.15,
      duration: 0.8,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
    });
  }, []);

  return (
    <div ref={buttonRef}>
      <Button asChild size="icon" className="fixed bottom-5 right-5 z-40 h-14 w-14 rounded-full border-2 border-ice bg-eco text-ice shadow-lg transition-transform hover:scale-125 hover:bg-eco/90" >
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Falar com a LM Água Segura pelo WhatsApp" title="Fale conosco pelo WhatsApp"><MessageCircle className="size-7" /></a>
      </Button>
    </div>
  );
}