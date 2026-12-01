import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import logo from "@/assets/lm-agua-segura-logo.png.asset.json";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <motion.nav
        aria-label="Menu principal"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl px-4 py-2 transition-all duration-500",
          scrolled ? "bg-ice/90 shadow-lg backdrop-blur-xl" : "glass",
        )}
      >
        <a href="/#inicio" className="flex shrink-0 items-center gap-3 rounded-xl bg-ice/95 px-2 py-1" aria-label="LM Água Segura — início">
          <img src={logo.url} alt="Logo LM Água Segura" width={345} height={722} className="h-14 w-auto" />
          <span className="hidden font-display text-sm font-bold leading-tight text-deep sm:block">
            LM ÁGUA
            <br />
            <span className="text-eco">SEGURA</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {siteConfig.nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={cn(
                  "group relative rounded-lg px-5 py-2.5 text-base font-semibold tracking-wide transition-colors",
                  scrolled ? "text-deep hover:text-ocean" : "text-ice hover:text-cyan",
                )}
              >
                {item.label}
                <span className="absolute inset-x-5 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-water transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon"
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className={cn("rounded-lg p-2 lg:hidden", scrolled ? "text-deep" : "text-ice")}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mx-auto mt-2 max-w-7xl rounded-2xl bg-ice/95 p-4 shadow-xl backdrop-blur-xl lg:hidden"
          >
            <ul className="grid gap-1">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 font-medium text-deep hover:bg-cyan/10">
                    {item.label}
                  </a>
                </li>
              ))}

            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
