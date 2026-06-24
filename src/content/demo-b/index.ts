import type { SiteContent } from "@/content/schema";

/**
 * Segundo conjunto de demonstração (US2): prova que trocar este objeto
 * reconfigura 100% da landing — marca, paleta, contatos e localização —
 * sem editar layout. Para usar, em src/content/site.config.ts importe
 * `demoContentB` em vez de `demoContent`.
 */
export const demoContentB: SiteContent = {
  business: {
    name: "Casa Camélia",
    tagline: "A elegância das flores, do nascer ao pôr do sol.",
    description:
      "Boutique de flores no Recife especializada em eventos sociais e arranjos de luxo. Atendimento sob hora marcada e curadoria personalizada para cada cliente.",
    logo: { src: "/content/logo.svg", alt: "Logotipo da Casa Camélia" },
    foundedYear: 2019,
    socialProof: "Parceira de mais de 120 casamentos no litoral",
  },
  owner: {
    name: "Bianca Tavares",
    role: "Designer floral",
    bio: "Bianca trocou a publicidade pela botânica e nunca mais olhou para trás. Especializada em decoração de eventos, transforma espaços com flores que contam histórias.",
    photos: [{ src: "/content/owner.svg", alt: "Bianca Tavares, da Casa Camélia" }],
  },
  theme: {
    primary: "#8a3b52",
    secondary: "#5a2538",
    accent: "#c98a3a",
    neutralDark: "#2a2024",
    neutralLight: "#faf5f2",
    fontDisplay: "playfair",
    fontBody: "inter",
  },
  contact: {
    whatsapp: "+5581991234567",
    whatsappDefaultMessage: "Olá, Casa Camélia! Gostaria de um orçamento para um evento.",
    email: "contato@casacamelia.com.br",
    phone: "+558133221100",
    socials: [{ platform: "instagram", url: "https://instagram.com/casacamelia", label: "@casacamelia" }],
  },
  location: {
    addressLine: "Av. Boa Viagem, 1200 — Boa Viagem",
    city: "Recife",
    state: "PE",
    postalCode: "51011-000",
    coordinates: { lat: -8.1213, lng: -34.8987 },
    hours: {
      timezone: "America/Recife",
      weekly: [
        { weekday: 0, intervals: [] },
        { weekday: 1, intervals: [{ open: "10:00", close: "18:00" }] },
        { weekday: 2, intervals: [{ open: "10:00", close: "18:00" }] },
        { weekday: 3, intervals: [{ open: "10:00", close: "18:00" }] },
        { weekday: 4, intervals: [{ open: "10:00", close: "18:00" }] },
        { weekday: 5, intervals: [{ open: "10:00", close: "18:00" }] },
        { weekday: 6, intervals: [{ open: "10:00", close: "13:00" }] },
      ],
    },
  },
  services: [
    {
      id: "casamentos",
      occasion: "casamento",
      title: "Casamentos & eventos sociais",
      description: "Projeto floral completo para cerimônias e festas, com visita técnica ao local.",
      icon: "Heart",
    },
    {
      id: "corporativo",
      occasion: "corporativo",
      title: "Ambientação corporativa",
      description: "Flores para recepções, lobbies e eventos de empresas, com contrato mensal.",
      icon: "Building2",
    },
    {
      id: "datas",
      occasion: "datas",
      title: "Presentes & datas",
      description: "Arranjos de luxo para presentear em qualquer ocasião especial.",
      icon: "Gift",
    },
  ],
  portfolio: [
    {
      id: "luxo-bordo",
      name: "Composição Bordô",
      images: [{ src: "/content/arranjo-6.svg", alt: "Arranjo em tons de bordô" }],
      category: "casamento",
      priceFrom: 690,
      featured: true,
    },
    {
      id: "dourado",
      name: "Toque Dourado",
      images: [{ src: "/content/arranjo-3.svg", alt: "Arranjo com detalhes dourados" }],
      category: "datas",
      priceFrom: 350,
    },
    {
      id: "corporativo-clean",
      name: "Linha Corporativa",
      images: [{ src: "/content/arranjo-4.svg", alt: "Arranjo clean para empresas" }],
      category: "corporativo",
      priceFrom: 280,
    },
  ],
  testimonials: [
    {
      author: "Patrícia L.",
      quote: "A Casa Camélia transformou nosso casamento em algo digno de revista. Impecável.",
      rating: 5,
      occasion: "Casamento",
    },
  ],
  privacy: {
    controllerName: "Casa Camélia Flores e Eventos LTDA",
    controllerContact: "privacidade@casacamelia.com.br",
    lastUpdated: "2026-06-22",
    policyBody:
      "Os dados informados no formulário são usados apenas para responder ao seu contato. Não compartilhamos dados com terceiros para marketing. Solicite a exclusão a qualquer momento. Tratamos os dados conforme a LGPD (Lei nº 13.709/2018).",
  },
};
