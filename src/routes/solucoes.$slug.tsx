import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, FileText, MessageCircle } from "lucide-react";
import { getService, services } from "@/config/services";
import { whatsappLink } from "@/config/site";
import { SiteHeader } from "@/components/site/SiteHeader";
import { serviceIcons } from "@/components/site/serviceIcons";
import { SiteFooter } from "@/components/site/SiteFooter";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";

export const Route = createFileRoute("/solucoes/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.service;
    const title = s ? `${s.title} — LM Água Segura` : "Serviço — LM Água Segura";
    const desc = s?.summary ?? "Soluções em tratamento de água e efluentes.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(s ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: ServicePage,
  notFoundComponent: () => (
    <div className="grid min-h-screen place-items-center bg-ice px-5 text-center">
      <div>
        <h1 className="text-3xl font-bold text-deep">Serviço não encontrado</h1>
        <Link to="/" hash="solucoes" className="mt-6 inline-block font-semibold text-ocean">Ver todas as soluções</Link>
      </div>
    </div>
  ),
  errorComponent: () => (
    <div className="grid min-h-screen place-items-center bg-ice text-deep">Não foi possível carregar este serviço.</div>
  ),
});

function ServicePage() {
  const { service: s } = Route.useLoaderData();
  const Icon = serviceIcons[s.icon];
  const others = services.filter((o) => o.category === s.category && o.slug !== s.slug);

  return (
    <>
      <SiteHeader />
      <main className="bg-ice">
        <section className="relative overflow-hidden bg-deep pb-20 pt-40">
          <div aria-hidden className="absolute -left-20 top-20 h-80 w-80 rounded-full bg-cyan/20 blur-3xl" />
          <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
            <Link to="/" hash="solucoes" className="inline-flex items-center gap-2 text-sm font-semibold text-cyan hover:text-ice">
              <ArrowLeft className="h-4 w-4" /> Todas as soluções
            </Link>
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-water text-ice shadow-glow"><Icon className="h-8 w-8" /></span>
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-eco">{s.category}</span>
                <h1 className="mt-1 text-4xl font-extrabold text-ice sm:text-5xl">{s.title}</h1>
              </div>
            </motion.div>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ice/80">{s.description}</p>
          </div>
        </section>

        <section className="mx-auto grid max-w-5xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_320px]">
          <div>
            <h2 className="text-2xl font-bold text-deep">O que inclui</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {s.scope.map((item, i) => (
                <motion.li key={item} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.08 }} className="flex items-start gap-3 rounded-xl border border-deep/10 bg-card p-4">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-eco" />
                  <span className="font-medium text-deep">{item}</span>
                </motion.li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-deep/60">Serviço informado no material institucional. Descrição ampliada PROVISÓRIA; escopo final sujeito à avaliação técnica.</p>
          </div>
          <aside className="h-fit rounded-2xl bg-deep p-6 text-ice">
            <h2 className="text-lg font-bold">Precisa deste serviço?</h2>
            <p className="mt-2 text-sm text-ice/70">Fale com nossa equipe para avaliar sua necessidade.</p>
            <a href="/#orcamento" className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-water px-4 py-3 font-semibold shadow-glow">
              <FileText className="h-4 w-4" /> Solicitar orçamento
            </a>
            <a href={whatsappLink(`Olá! Gostaria de informações sobre ${s.title}.`)} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-ice/20 px-4 py-3 font-semibold hover:bg-ice/10">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </aside>
        </section>

        {others.length > 0 && (
          <section className="mx-auto max-w-5xl px-5 pb-24 sm:px-8">
            <h2 className="text-xl font-bold text-deep">Soluções relacionadas</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {others.map((o) => (
                <Link key={o.slug} to="/solucoes/$slug" params={{ slug: o.slug }} className="rounded-full border border-deep/15 bg-card px-4 py-2 text-sm font-semibold text-deep hover:border-ocean hover:text-ocean">
                  {o.title}
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
      <WhatsAppButton />
    </>
  );
}
