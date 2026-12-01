import { useEffect, useRef, ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ParallaxElementProps {
  children: ReactNode;
  speed?: number;
  direction?: "vertical" | "horizontal";
  className?: string;
}

/**
 * Componente que cria efeito parallax usando GSAP
 * Speed: valores positivos movem mais devagar, negativos mais rápido
 */
export function ParallaxElement({
  children,
  speed = 0.5,
  direction = "vertical",
  className = "",
}: ParallaxElementProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const movement = direction === "vertical" ? { y: -100 * speed } : { x: -100 * speed };

    const tween = gsap.to(element, {
      ...movement,
      ease: "none",
      scrollTrigger: {
        trigger: element,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    return () => {
      tween.kill();
    };
  }, [speed, direction]);

  return (
    <div ref={elementRef} className={className}>
      {children}
    </div>
  );
}
