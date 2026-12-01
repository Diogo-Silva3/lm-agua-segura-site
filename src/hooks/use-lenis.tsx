import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Hook para inicializar o Lenis Smooth Scroll
 * Adiciona scroll suave e profissional em toda a aplicação
 */
export function useLenis() {
  useEffect(() => {
    // Inicializar Lenis com configurações otimizadas
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    // Função de animação
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Cleanup
    return () => {
      lenis.destroy();
    };
  }, []);
}
