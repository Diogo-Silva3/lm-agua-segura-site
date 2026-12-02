import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig, whatsappLink } from "@/config/site";

export function Contact() {
  const reduce = useReducedMotion();
  return (
    <section id="contato" className="scroll-mt-28 bg-deep py-20 sm:py-28">
      <div id="orcamento" className="mx-auto grid max-w-7xl scroll-mt-28 gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <motion.div 
          initial={reduce ? false : { opacity: 0, x: -30 }} 
          whileInView={{ opacity: 1, x: 0 }} 
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-xs font-semibold uppercase text-cyan">Contato e orçamento</span>
          <h2 className="mt-4 text-3xl font-bold text-ice sm:text-5xl">Vamos cuidar da qualidade da sua água?</h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ice/75">Converse com a LM Água Segura sobre tratamento de água, efluentes e manutenção industrial.</p>
          <p className="mt-6 flex items-center gap-2 font-medium text-ice"><MapPin className="h-5 w-5 text-cyan" /> Atendimento em {siteConfig.region}</p>
        </motion.div>
        <motion.div 
          initial={reduce ? false : { opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-center gap-6"
        >
          <div>
            <p className="mb-3 text-sm text-ice/70">Solicite uma avaliação da sua necessidade</p>
            <Button asChild size="lg" className="h-auto min-h-12 w-full whitespace-normal bg-eco py-4 text-ice hover:bg-eco/90 sm:w-auto">
              <a href={whatsappLink("Olá! Gostaria de solicitar um orçamento à LM Água Segura. Minha demanda é:")} target="_blank" rel="noopener noreferrer"><MessageCircle /> Solicitar orçamento <ArrowUpRight /></a>
            </Button>
          </div>
          <div className="border-t border-ice/20 pt-6 space-y-4">
            <a href={`tel:+${siteConfig.whatsapp}`} className="flex items-center gap-3 text-xl font-semibold text-ice hover:text-cyan transition-colors">
              <Phone className="h-5 w-5 shrink-0 text-cyan" />{siteConfig.phoneDisplay}
            </a>
            <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 text-sm text-ice hover:text-cyan sm:text-lg transition-colors">
              <Mail className="h-5 w-5 shrink-0 text-cyan" /><span className="break-all">{siteConfig.email}</span>
            </a>
            <div className="flex items-start gap-3 text-sm text-ice/90 sm:text-base">
              <MapPin className="h-5 w-5 shrink-0 text-cyan mt-0.5" />
              <div>
                <p className="font-medium">{siteConfig.address.street}</p>
                <p>{siteConfig.address.complement}</p>
                <p>{siteConfig.address.neighborhood}, {siteConfig.address.city} - {siteConfig.address.state}</p>
                <p className="text-ice/70">CEP: {siteConfig.address.zipCode}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}