import type { SiteContent } from "@/content/schema";

/**
 * Conteúdo de DEMONSTRAÇÃO (floricultura fictícia, porém realista) — FR-027.
 * Para apresentar a um cliente real, troque os valores aqui (ou use outro
 * dataset) e os assets em /public/content. Nada de layout muda.
 */
export const demoContent: SiteContent = {
  business: {
    name: "Ateliê Flor & Raiz",
    tagline: "Flores que traduzem o que as palavras não alcançam.",
    description:
      "Somos um ateliê de floricultura artesanal no coração de São Paulo. Trabalhamos com flores frescas selecionadas diariamente no CEAGESP para compor arranjos autorais — do buquê de noiva às homenagens mais delicadas. Cada peça é montada à mão, com técnica e afeto.",
    logo: { src: "/content/logo.svg", alt: "Logotipo do Ateliê Flor & Raiz" },
    foundedYear: 2014,
    socialProof: "Mais de 4.000 entregas feitas com carinho",
  },
  owner: {
    name: "Helena Marques",
    role: "Florista e fundadora",
    bio: "Helena começou ainda criança, no quintal da avó, aprendendo o nome de cada flor. Formada em design e apaixonada por botânica, fundou o Flor & Raiz em 2014 para unir estética e significado. Hoje conduz a equipe e assina pessoalmente os arranjos de casamento — porque acredita que toda flor carrega uma história.",
    photos: [{ src: "/content/owner.svg", alt: "Helena Marques, fundadora do Ateliê Flor & Raiz" }],
  },
  theme: {
    primary: "#4c6a4f",
    secondary: "#2f4534",
    accent: "#b56b6b",
    neutralDark: "#26241f",
    neutralLight: "#f7f3ec",
    fontDisplay: "fraunces",
    fontBody: "inter",
  },
  contact: {
    whatsapp: "+5511998877665",
    whatsappDefaultMessage: "Olá! Vim pelo site do Ateliê Flor & Raiz e gostaria de um orçamento.",
    email: "contato@florraiz.com.br",
    phone: "+551134567890",
    socials: [
      { platform: "instagram", url: "https://instagram.com/florraiz", label: "@florraiz" },
      { platform: "facebook", url: "https://facebook.com/florraiz" },
    ],
  },
  location: {
    addressLine: "Rua das Hortênsias, 234 — Jardim Botânico",
    city: "São Paulo",
    state: "SP",
    postalCode: "04501-000",
    coordinates: { lat: -23.5617, lng: -46.6559 },
    mapZoom: 15,
    directionsNote: "Há estacionamento conveniado na esquina.",
    hours: {
      timezone: "America/Sao_Paulo",
      weekly: [
        { weekday: 0, intervals: [] }, // domingo — fechado
        { weekday: 1, intervals: [{ open: "09:00", close: "19:00" }] },
        { weekday: 2, intervals: [{ open: "09:00", close: "19:00" }] },
        { weekday: 3, intervals: [{ open: "09:00", close: "19:00" }] },
        { weekday: 4, intervals: [{ open: "09:00", close: "19:00" }] },
        { weekday: 5, intervals: [{ open: "09:00", close: "19:00" }] },
        { weekday: 6, intervals: [{ open: "09:00", close: "14:00" }] },
      ],
    },
  },
  about: {
    headline: "Flores frescas, montagem artesanal e entrega no mesmo dia",
    body: "Selecionamos as flores pela manhã e montamos cada arranjo sob encomenda. Trabalhamos com entrega expressa em São Paulo e enviamos para todo o Brasil sob consulta. Atendemos de pequenos gestos a grandes eventos — sempre com o mesmo cuidado.",
    highlights: [
      { label: "Anos de ateliê", value: "10+" },
      { label: "Entrega expressa", value: "no mesmo dia" },
      { label: "Flores selecionadas", value: "diariamente" },
    ],
    image: { src: "/content/about.svg", alt: "Bancada de trabalho do ateliê com flores frescas" },
  },
  services: [
    {
      id: "casamentos",
      occasion: "casamento",
      title: "Casamentos & cerimônias",
      description:
        "Projeto floral completo: buquê de noiva, decoração de altar, mesas e entrada. Reunião de briefing e prova de arranjo inclusas.",
      icon: "Heart",
    },
    {
      id: "datas",
      occasion: "datas",
      title: "Datas especiais",
      description:
        "Dia das Mães, Namorados, aniversários e formaturas. Arranjos autorais com cartão personalizado e entrega no horário combinado.",
      icon: "Gift",
    },
    {
      id: "condolencias",
      occasion: "condolencias",
      title: "Homenagens & condolências",
      description:
        "Coroas e arranjos sóbrios para despedidas, montados com discrição e entregues com pontualidade a velórios e cemitérios.",
      icon: "Flower2",
    },
    {
      id: "corporativo",
      occasion: "corporativo",
      title: "Eventos corporativos",
      description:
        "Recepções, inaugurações e ambientação de escritórios. Contratos recorrentes para empresas com nota fiscal.",
      icon: "Building2",
    },
    {
      id: "assinatura",
      occasion: "assinatura",
      title: "Assinatura de flores",
      description:
        "Receba arranjos frescos toda semana ou quinzena, com curadoria da estação. Planos flexíveis, cancele quando quiser.",
      icon: "CalendarHeart",
    },
  ],
  portfolio: [
    {
      id: "buque-noiva-jardim",
      name: "Buquê de noiva Jardim",
      description: "Peônias, rosas-jardim e folhagens em tons suaves.",
      images: [{ src: "/content/arranjo-1.svg", alt: "Buquê de noiva em tons de rosa e branco" }],
      category: "casamento",
      priceFrom: 480,
      featured: true,
    },
    {
      id: "arranjo-lavanda",
      name: "Arranjo Lavanda",
      description: "Composição em tons de lilás com toque provençal.",
      images: [{ src: "/content/arranjo-2.svg", alt: "Arranjo em tons de lavanda" }],
      category: "datas",
      priceFrom: 220,
    },
    {
      id: "cesta-pessego",
      name: "Cesta Pêssego",
      description: "Rosas e tulipas em tons quentes para presentear.",
      images: [{ src: "/content/arranjo-3.svg", alt: "Cesta com flores em tons de pêssego" }],
      category: "aniversario",
      priceFrom: 260,
      featured: true,
    },
    {
      id: "campo-silvestre",
      name: "Campo Silvestre",
      description: "Flores do campo e folhagens em estilo despojado.",
      images: [{ src: "/content/arranjo-4.svg", alt: "Arranjo de flores do campo" }],
      category: "corporativo",
      priceFrom: 190,
    },
    {
      id: "girassois-sol",
      name: "Girassóis ao Sol",
      description: "Girassóis e margaridas para alegrar o ambiente.",
      images: [{ src: "/content/arranjo-5.svg", alt: "Arranjo de girassóis" }],
      category: "datas",
      priceFrom: 210,
      featured: true,
    },
    {
      id: "homenagem-serena",
      name: "Homenagem Serena",
      description: "Arranjo sóbrio em tons claros para despedidas.",
      images: [{ src: "/content/arranjo-6.svg", alt: "Arranjo sóbrio para condolências" }],
      category: "condolencias",
      priceFrom: 320,
    },
  ],
  testimonials: [
    {
      author: "Marina e Téo",
      quote:
        "O buquê e a decoração do nosso casamento superaram tudo o que imaginamos. A Helena entendeu nossa ideia em minutos.",
      rating: 5,
      occasion: "Casamento",
    },
    {
      author: "Ricardo A.",
      quote:
        "Precisei de uma coroa de última hora e fui atendido com muito respeito e rapidez. Chegou no horário no velório.",
      rating: 5,
      occasion: "Condolências",
    },
    {
      author: "Camila Souza",
      quote: "Assino o plano quinzenal há um ano. Minha casa nunca esteve tão bonita. Recomendo demais.",
      rating: 5,
      occasion: "Assinatura",
    },
  ],
  privacy: {
    controllerName: "Ateliê Flor & Raiz Comércio de Flores LTDA",
    controllerContact: "privacidade@florraiz.com.br",
    lastUpdated: "2026-06-22",
    policyBody:
      "Os dados informados no formulário de contato (nome, e-mail/telefone e mensagem) são utilizados exclusivamente para responder à sua solicitação de orçamento ou atendimento. Não compartilhamos seus dados com terceiros para fins de marketing. Você pode solicitar a exclusão dos seus dados a qualquer momento pelo e-mail do controlador. Tratamos os dados conforme a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018).",
  },
};
