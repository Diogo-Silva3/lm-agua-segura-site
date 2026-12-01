import { useEffect, useRef, ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface RevealOnScrollProps {
  children: ReactNode;
  direction?: "up" | "down" | "left" | "right" | "fade";
  delay?: number;
  duration?: number;
  className?: string;
}

/**
 * Componente que revela elementos ao rolar a página usando GSAP
 */
export function RevealOnScroll({
  children,
  direction = "up",
  delay = 0,
  duration = 1,
  className = "",
}: RevealOnScrollProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // Configuração inicial baseada na direção
    const initialConfig: gsap.TweenVars = {
      opacity: 0,
    };

    const animateConfig: gsap.TweenVars = {
      opacity: 1,
      duration,
      delay,
      ease: "power3.out",
    };

    switch (direction) {
      case "up":
        initialConfig.y = 60;
        animateConfig.y = 0;
        break;
      case "down":
        initialConfig.y = -60;
        animateConfig.y = 0;
        break;
      case "left":
        initialConfig.x = 60;
        animateConfig.x = 0;
        break;
      case "right":
        initialConfig.x = -60;
        animateConfig.x = 0;
        break;
      case "fade":
        // Apenas fade, sem movimento
        break;
    }

    // Definir estado inicial
    gsap.set(element, initialConfig);

    // Criar animação com ScrollTrigger
    gsap.to(element, {
      ...animateConfig,
      scrollTrigger: {
        trigger: element,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });
  }, [direction, delay, duration]);

  return (
    <div ref={elementRef} className={className}>
      {children}
    </div>
  );
}
