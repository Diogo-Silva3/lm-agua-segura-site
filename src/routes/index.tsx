import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Solutions } from "@/components/site/Solutions";
import { Contact } from "@/components/site/Contact";
import { SiteFooter } from "@/components/site/SiteFooter";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LM Água Segura — Tecnologia em tratamento de água e efluentes" },
      { name: "description", content: "Soluções em tratamento de água e efluentes, unindo tecnologia, eficiência e responsabilidade ambiental." },
      { property: "og:title", content: "LM Água Segura — Tecnologia para um futuro com água segura" },
      { property: "og:description", content: "Soluções em tratamento de água e efluentes, unindo tecnologia, eficiência e responsabilidade ambiental." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Solutions />
        <Contact />
      </main>
      <SiteFooter />
      <WhatsAppButton />
    </>
  );
}
