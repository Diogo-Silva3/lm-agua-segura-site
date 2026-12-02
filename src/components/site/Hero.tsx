import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight, FileText, MessageCircle, Droplets, Recycle, Leaf } from "lucide-react";
import heroImg from "@/assets/water-treatment-plant.jpg";
import { whatsappLink } from "@/config/site";
import { WaterWaves } from "./WaterWaves";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.14, delayChildren: 0.3 } } };
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};

const pillars = [
  { icon: Droplets, label: "Tratamento de água" },
  { icon: Recycle, label: "Tratamento de efluentes" },
  { icon: Leaf, label: "Soluções ambientais" },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "25%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, reduce ? 1.05 : 1.15]);

  return (
    <section id="inicio" ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden bg-deep">
      <motion.div 
        style={{ y, scale }} 
        className="absolute inset-0"
      >
        <motion.img
          src={heroImg}
          alt="Estação de tratamento de água com tanques circulares ao entardecer"
          width={1920}
          height={1088}
          fetchPriority="high"
          className="h-full w-full object-cover"
          animate={{ 
            scale: [1, 1.2, 1],
            x: [0, -40, 0],
            y: [0, -20, 0]
          }}
          transition={{
            duration: 15,
            ease: "easeInOut",
            repeat: Infinity,
            repeatDelay: 0
          }}
        />
      </motion.div>
      <div className="bg-hero-overlay absolute inset-0" />
      <div aria-hidden className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-cyan/10 blur-3xl" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-40 pt-36 sm:px-8">
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-3xl">
          <motion.span variants={item} className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-deep/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-cyan">
            <span className="h-2 w-2 rounded-full bg-eco" /> Tecnologia ambiental
          </motion.span>
          <motion.h1 variants={item} className="mt-6 text-4xl font-extrabold leading-[1.08] text-ice sm:text-5xl lg:text-7xl">
            Tecnologia e soluções para um futuro com{" "}
            <span className="bg-water bg-clip-text text-transparent">água segura.</span>
          </motion.h1>
          <motion.p variants={item} className="mt-6 max-w-2xl text-lg leading-relaxed text-ice/80 sm:text-xl">
            Soluções em tratamento de água e efluentes, unindo tecnologia, eficiência e responsabilidade ambiental.
          </motion.p>
          <motion.div variants={item} className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#solucoes" className="group inline-flex items-center justify-center gap-2 rounded-xl bg-water px-6 py-4 font-semibold text-ice shadow-glow transition-transform hover:-translate-y-0.5">
              Conheça nossas soluções <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="/#orcamento" className="inline-flex items-center justify-center gap-2 rounded-xl bg-ice px-6 py-4 font-semibold text-deep transition-transform hover:-translate-y-0.5">
              <FileText className="h-5 w-5" /> Solicitar orçamento
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-ice/30 bg-transparent px-6 py-4 font-semibold text-ice transition-all hover:bg-ice/10">
              <MessageCircle className="h-5 w-5" /> Fale conosco
            </a>
          </motion.div>
        </motion.div>

        <motion.ul variants={container} initial="hidden" animate="show" className="mt-16 grid max-w-3xl gap-3 sm:grid-cols-3">
          {pillars.map(({ icon: Icon, label }) => (
            <motion.li
              key={label}
              variants={item}
              whileHover={reduce ? {} : { y: -6, rotateX: 6, rotateY: -6 }}
              style={{ transformPerspective: 800 }}
              className="flex items-center gap-3 rounded-2xl border border-ice/20 bg-deep/30 px-4 py-4 text-ice transition-all hover:border-ice/40 hover:bg-deep/50"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-water"><Icon className="h-5 w-5" /></span>
              <span className="text-sm font-semibold">{label}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
      <WaterWaves />
    </section>
  );
}
