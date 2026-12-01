import { Instagram, MapPin } from "lucide-react";
import logo from "@/assets/lm-agua-segura-logo.png.asset.json";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="bg-ice text-deep">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <a href="/#inicio" className="inline-flex items-center gap-4" aria-label="LM Água Segura — início">
            <img src={logo.url} width={345} height={722} alt="Logo oficial LM Água Segura" loading="lazy" className="h-24 w-auto" />
            <span className="font-display text-xl font-bold">LM ÁGUA SEGURA</span>
          </a>
          <p className="mt-4 max-w-sm text-sm text-deep/70">{siteConfig.tagline}</p>
        </div>
        <nav aria-label="Menu do rodapé">
          <h2 className="mb-4 text-sm font-bold">Institucional</h2>
          <ul className="space-y-3 text-sm text-deep/75">{siteConfig.nav.map(item => <li key={item.href}><a href={item.href} className="hover:text-ocean">{item.label}</a></li>)}</ul>
        </nav>
        <div>
          <h2 className="mb-4 text-sm font-bold">Fale com a LM</h2>
          <a href={`tel:+${siteConfig.whatsapp}`} className="block text-sm hover:text-ocean">{siteConfig.phoneDisplay}</a>
          <a href={`mailto:${siteConfig.email}`} className="mt-3 block break-all text-sm hover:text-ocean">{siteConfig.email}</a>
          <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm text-ocean"><Instagram className="h-4 w-4" /> @lemaguasegura</a>
          <p className="mt-3 flex items-center gap-2 text-sm text-deep/70"><MapPin className="h-4 w-4" />{siteConfig.region}</p>
        </div>
      </div>
      <div className="border-t border-deep/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-deep/65 sm:flex-row sm:justify-between sm:px-8">
          <p>LM Água Segura · Todos os direitos reservados.</p>
          <p>Desenvolvido por <span className="font-semibold">{siteConfig.developer}</span></p>
        </div>
      </div>
    </footer>
  );
}