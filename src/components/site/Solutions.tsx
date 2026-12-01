import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services, serviceCategories, type ServiceCategory } from "@/config/services";
import { serviceIcons } from "./serviceIcons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Filter = "Todas" | ServiceCategory;

export function Solutions() {
  const [filter, setFilter] = useState<Filter>("Todas");
  const reduce = useReducedMotion();
  const list = filter === "Todas" ? services : services.filter((s) => s.category === filter);

  return (
    <section id="solucoes" className="relative scroll-mt-24 overflow-hidden bg-ice py-24 sm:py-32">
      <div aria-hidden className="absolute -right-40 top-10 h-[28rem] w-[28rem] rounded-full bg-cyan/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
          data-aos="fade-up"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-ocean">Soluções e serviços</span>
          <h2 className="mt-3 text-3xl font-extrabold text-deep sm:text-5xl">
            Engenharia completa para <span className="bg-water bg-clip-text text-transparent">cada etapa da água</span>
          </h2>
          <p className="mt-4 text-lg text-deep/70">
            Do diagnóstico à manutenção, soluções para água, efluentes e adequação ambiental.
          </p>
        </motion.div>

        <div role="tablist" aria-label="Categorias de serviço" className="mt-10 flex flex-wrap gap-2">
          {(["Todas", ...serviceCategories] as Filter[]).map((c) => (
            <Button variant="ghost"
              key={c}
              role="tab"
              aria-selected={filter === c}
              onClick={() => setFilter(c)}
              className={cn(
                "rounded-full border px-5 py-2 text-sm font-semibold transition-all",
                filter === c ? "border-transparent bg-water text-ice shadow-glow" : "border-deep/15 bg-ice text-deep hover:border-ocean hover:text-ocean",
              )}
            >
              {c}
            </Button>
          ))}
        </div>

        <motion.ul key={filter} className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          
            {list.map((s, i) => {
              const Icon = serviceIcons[s.icon];
              return (
                <motion.li
                  key={s.slug}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0, transition: { delay: i * 0.06, duration: 0.5 } }}
                  whileHover={reduce ? {} : { y: -8 }}
                  data-aos="fade-up"
                  data-aos-delay={i * 100}
                >
                  <Link
                    to="/solucoes/$slug"
                    params={{ slug: s.slug }}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-deep/10 bg-card p-6 shadow-sm transition-shadow hover:shadow-glow"
                  >
                    <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-water transition-transform duration-500 group-hover:scale-x-100" />
                    <div className="flex items-start justify-between">
                      <span className="grid h-12 w-12 place-items-center rounded-xl bg-deep text-cyan transition-colors group-hover:bg-water group-hover:text-ice">
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="rounded-full bg-eco/10 px-2.5 py-1 text-xs font-semibold text-eco">{s.category}</span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-deep">{s.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-deep/70">{s.summary}</p>
                    <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-ocean">
                      Ver detalhes <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </motion.li>
              );
            })}
        </motion.ul>
      </div>
    </section>
  );
}
