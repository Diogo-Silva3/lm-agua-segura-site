import { motion, useReducedMotion } from "framer-motion";
import { Target, Eye, HeartHandshake, ShieldCheck, Cpu, Leaf, Users, Wrench } from "lucide-react";
import directorPhoto from "@/assets/luiz-mario-lourenco.jpg.asset.json";
import { siteConfig } from "@/config/site";

const pillars = [
  { icon: Target, title: "Missão", text: "Oferecer soluções em tratamento de água e efluentes que garantam qualidade, segurança e conformidade, com responsabilidade ambiental." },
  { icon: Eye, title: "Visão", text: "Ser reconhecida como parceira de confiança em tecnologia para água segura, contribuindo para um futuro mais sustentável." },
  { icon: HeartHandshake, title: "Valores", text: "Ética, transparência, compromisso com o cliente, inovação contínua e respeito ao meio ambiente." },
];

const differentials = [
  { icon: Cpu, title: "Tecnologia aplicada", text: "Soluções selecionadas conforme a realidade de cada cliente e cada tipo de água." },
  { icon: ShieldCheck, title: "Foco em conformidade", text: "Projetos orientados aos padrões e exigências da legislação aplicável." },
  { icon: Wrench, title: "Atendimento completo", text: "Do diagnóstico à instalação e manutenção, com acompanhamento técnico." },
  { icon: Leaf, title: "Responsabilidade ambiental", text: "Busca por eficiência, reúso e menor impacto em cada solução." },
  { icon: Users, title: "Relacionamento próximo", text: "Comunicação clara e suporte dedicado durante todo o projeto." },
];

const fade = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

export function About() {
  const reduce = useReducedMotion();
  const tilt = reduce ? {} : { y: -8, rotateX: 4, rotateY: -4 };

  return (
    <section id="quem-somos" className="relative scroll-mt-24 overflow-hidden bg-ice py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* História */}
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
            <motion.span variants={fade} className="text-xs font-semibold uppercase tracking-[0.2em] text-ocean">Quem somos</motion.span>
            <motion.h2 variants={fade} className="mt-3 text-3xl font-extrabold text-deep sm:text-5xl">
              Compromisso com a <span className="bg-water bg-clip-text text-transparent">qualidade da sua água</span>
            </motion.h2>
            <motion.p variants={fade} className="mt-6 text-lg leading-relaxed text-deep/75">
              A LM Água Segura é especializada no tratamento de águas, efluentes e manutenção industrial,
              com atendimento em {siteConfig.region}.
            </motion.p>
            <motion.p variants={fade} className="mt-4 leading-relaxed text-deep/70">
              Nossa equipe reúne profissionais com mais de {siteConfig.teamExperienceYears} anos de experiência e trabalhos realizados em multinacionais, conforme nosso material institucional.
            </motion.p>
            <motion.p variants={fade} className="mt-5 font-semibold text-ocean">Direção técnica: {siteConfig.technicalDirector}</motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <img src={directorPhoto.url} alt="Luiz Mário Lourenço em uma instalação de tratamento de água" width={321} height={321} loading="lazy" className="aspect-square w-full object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-deep/80 via-deep/10 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 rounded-2xl bg-deep/90 p-5 text-ice shadow-xl">
                <p className="font-display text-lg font-bold">{siteConfig.technicalDirector}</p>
                <p className="mt-1 text-sm text-ice/75">Diretor técnico · LM Água Segura</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Missão, visão, valores - 3 variações de estilo */}
        <motion.ul variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} className="mt-24 grid gap-5 md:grid-cols-3">
          {pillars.map(({ icon: Icon, title, text }, index) => {
            // Variação 1: Fundo escuro com gradiente (Missão)
            if (index === 0) {
              return (
                <motion.li key={title} variants={fade} whileHover={tilt} style={{ transformPerspective: 900 }}
                  className="group relative overflow-hidden rounded-3xl bg-deep p-8 text-ice shadow-xl">
                  <div aria-hidden className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan/10 blur-3xl transition-transform duration-700 group-hover:scale-125" />
                  <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-water shadow-glow"><Icon className="h-7 w-7" /></span>
                  <h3 className="relative mt-6 text-2xl font-bold">{title}</h3>
                  <p className="relative mt-3 leading-relaxed text-ice/75">{text}</p>
                </motion.li>
              );
            }
            // Variação 2: Borda + fundo claro (Visão)
            if (index === 1) {
              return (
                <motion.li key={title} variants={fade} whileHover={tilt} style={{ transformPerspective: 900 }}
                  className="group relative overflow-hidden rounded-3xl border-2 border-ocean/30 bg-ice p-8 shadow-xl transition-all hover:border-ocean/60 hover:shadow-2xl">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ocean text-ice"><Icon className="h-7 w-7" /></span>
                  <h3 className="mt-6 text-2xl font-bold text-deep">{title}</h3>
                  <p className="mt-3 leading-relaxed text-deep/75">{text}</p>
                </motion.li>
              );
            }
            // Variação 3: Gradiente muito sutil de fundo (Valores)
            return (
              <motion.li key={title} variants={fade} whileHover={tilt} style={{ transformPerspective: 900 }}
                className="group relative overflow-hidden rounded-3xl bg-linear-to-br from-eco/5 via-cyan/3 to-ocean/5 p-8 shadow-xl transition-shadow hover:shadow-2xl">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-eco text-ice"><Icon className="h-7 w-7" /></span>
                <h3 className="mt-6 text-2xl font-bold text-deep">{title}</h3>
                <p className="mt-3 leading-relaxed text-deep/75">{text}</p>
              </motion.li>
            );
          })}
        </motion.ul>

        {/* Diferenciais */}
        <div id="diferenciais" className="mt-24 scroll-mt-24">
          <motion.div variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }} className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-eco">Diferenciais</span>
            <h3 className="mt-3 text-2xl font-extrabold text-deep sm:text-4xl">Por que escolher a LM Água Segura</h3>
          </motion.div>
          <motion.ul variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {differentials.map(({ icon: Icon, title, text }, index) => {
              // Alterna entre 2 estilos para quebrar monotonia
              const isEven = index % 2 === 0;
              
              return (
                <motion.li 
                  key={title} 
                  variants={fade} 
                  whileHover={reduce ? {} : { y: -6 }}
                  className={isEven 
                    ? "group rounded-2xl border border-ocean/20 bg-card p-6 transition-all hover:border-ocean/40 hover:shadow-lg"
                    : "group rounded-2xl bg-ocean/5 p-6 transition-all hover:bg-ocean/10 hover:shadow-lg"
                  }
                >
                  <Icon className={isEven 
                    ? "h-8 w-8 text-ocean transition-colors group-hover:text-eco"
                    : "h-8 w-8 text-eco transition-colors group-hover:text-ocean"
                  } />
                  <h4 className="mt-4 font-display font-bold text-deep">{title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-deep/70">{text}</p>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
