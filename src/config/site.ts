// Contatos e dados institucionais fornecidos pelo cliente.
export const siteConfig = {
  name: "LM Água Segura",
  tagline: "Assegurando a qualidade da sua água",
  description: "Tratamento de águas, efluentes e manutenção industrial em Pernambuco.",
  developer: "DS SOLUTION",
  instagram: "https://www.instagram.com/lemaguasegura/",
  instagramMaterial: "https://www.instagram.com/seguraagualm/",
  whatsapp: "5581998771854",
  phoneDisplay: "(81) 9 9877-1854",
  email: "contato@lmaguasegura.com",
  address: {
    street: "Rua Miguel Arcanjo, 21",
    neighborhood: "Piedade",
    complement: "Sala 013 - Galeria Piedade Trade Center",
    zipCode: "54410-050",
    city: "Jaboatão dos Guararapes",
    state: "PE",
    full: "Rua Miguel Arcanjo, 21, Sala 013 - Galeria Piedade Trade Center, Piedade, Jaboatão dos Guararapes - PE, CEP: 54410-050"
  },
  region: "Pernambuco",
  technicalDirector: "Luiz Mário Lourenço",
  teamExperienceYears: 30,
  nav: [
    { label: "Início", href: "/#inicio" },
    { label: "Quem somos", href: "/#quem-somos" },
    { label: "Soluções", href: "/#solucoes" },
    { label: "Contato", href: "/#contato" },
  ],
} as const;

export const whatsappLink = (msg = "Olá! Gostaria de mais informações sobre os serviços da LM Água Segura.") =>
  `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(msg)}`;
