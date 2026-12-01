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
      duration: duration * 1.5,
      delay,
      ease: "back.out(1.4)",
    };

    switch (direction) {
      case "up":
        initialConfig.y = 120;
        initialConfig.scale = 0.8;
        animateConfig.y = 0;
        animateConfig.scale = 1;
        break;
      case "down":
        initialConfig.y = -120;
        initialConfig.scale = 0.8;
        animateConfig.y = 0;
        animateConfig.scale = 1;
        break;
      case "left":
        initialConfig.x = 150;
        initialConfig.rotateY = 25;
        animateConfig.x = 0;
        animateConfig.rotateY = 0;
        break;
      case "right":
        initialConfig.x = -150;
        initialConfig.rotateY = -25;
        animateConfig.x = 0;
        animateConfig.rotateY = 0;
        break;
      case "fade":
        initialConfig.scale = 0.9;
        animateConfig.scale = 1;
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
