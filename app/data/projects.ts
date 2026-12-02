/**
 * Fonte única dos projetos exibidos no portfólio (home v2, /projetos e /[id]).
 * Conteúdo definido no brief da DR Inovações; imagens locais em public/projetos.
 * O Sanity permanece exclusivamente para o blog.
 */

export type LocalizedText = { pt: string; en: string };

export type Project = {
  id: string;
  slug: string;
  title: LocalizedText;
  segment: LocalizedText;
  tagline: LocalizedText;
  shortDescription: LocalizedText;
  description: LocalizedText;
  image: string;
  /** vídeo opcional — o card usa imagem quando ausente */
  video?: string;
  href: string;
  technologies: string[];
  publishedAt: string;
  /** cor de destaque usada no detalhe do projeto */
  accentColor: string;
};

export const projects: Project[] = [
  {
    id: "sports",
    slug: "sports",
    title: { pt: "Sport+", en: "Sport+" },
    segment: {
      pt: "Estúdio criativo · Esporte",
      en: "Creative studio · Sport",
    },
    tagline: {
      pt: "24/7 hunting the next.",
      en: "24/7 hunting the next.",
    },
    shortDescription: {
      pt: "Site e rebrand de estúdio criativo esportivo com motion e arquivo de trabalhos.",
      en: "Rebrand and website for a sports creative studio with motion and a work archive.",
    },
    description: {
      pt: "Rebrand e site para estúdio criativo esportivo: identidade, tipografia, motion e páginas de trabalho, estúdio, arquivo, vagas e contato.",
      en: "Rebrand and website for a sports creative studio: identity, typography, motion and work, studio, archive, jobs and contact pages.",
    },
    image: "/projetos/sports.webp",
    href: "https://portifolio-sites-eight.vercel.app/sports",
    technologies: ["Astro", "GSAP", "CSS autoral"],
    publishedAt: "2026-11-18",
    accentColor: "#B6FF3B",
  },
  {
    id: "nexus",
    slug: "nexus",
    title: { pt: "NEXUS™", en: "NEXUS™" },
    segment: {
      pt: "Venture capital · Web3",
      en: "Venture capital · Web3",
    },
    tagline: {
      pt: "Capital for the open web.",
      en: "Capital for the open web.",
    },
    shortDescription: {
      pt: "Site institucional para fundo de venture capital com portfólio, time e conteúdo.",
      en: "Institutional site for a venture capital fund with portfolio, team and writing.",
    },
    description: {
      pt: "Site institucional para fundo de venture capital, com portfólio de empresas, time, textos e páginas legais.",
      en: "Institutional site for a venture capital fund, with a company portfolio, team, writing and legal pages.",
    },
    image: "/projetos/tecnology.webp",
    href: "https://portifolio-sites-eight.vercel.app/tecnology",
    technologies: ["Astro", "GSAP", "CSS autoral"],
    publishedAt: "2026-11-19",
    accentColor: "#7C6BFF",
  },
  {
    id: "aurora",
    slug: "aurora",
    title: { pt: "AURORA™", en: "AURORA™" },
    segment: {
      pt: "Residências de luxo · NYC & Miami",
      en: "Private residences & estates · NYC & Miami",
    },
    tagline: {
      pt: "Where architecture meets horizon.",
      en: "Where architecture meets horizon.",
    },
    shortDescription: {
      pt: "Portal imobiliário de luxo com busca, guias de bairro e blog.",
      en: "Luxury real estate portal with search, neighborhood guides and blog.",
    },
    description: {
      pt: "Portal imobiliário de luxo com busca, guias de bairros, blog, agentes e serviços.",
      en: "Luxury real estate portal with search, neighborhood guides, blog, agents and services.",
    },
    image: "/projetos/imoveis.webp",
    href: "https://portifolio-sites-eight.vercel.app/imoveis",
    technologies: ["Astro", "Lenis", "GSAP ScrollTrigger"],
    publishedAt: "2026-11-20",
    accentColor: "#C9A227",
  },
  {
    id: "braseiro",
    slug: "braseiro",
    title: { pt: "BRASEIRO™", en: "BRASEIRO™" },
    segment: {
      pt: "Cozinha de fogo & açougue · São Paulo",
      en: "Fire kitchen & butcher · São Paulo",
    },
    tagline: {
      pt: "Cozinha de fogo & açougue.",
      en: "Cozinha de fogo & açougue.",
    },
    shortDescription: {
      pt: "Restaurante com animação em canvas, cardápio e identidade de fogo.",
      en: "Restaurant site with canvas animation, menu and a fire identity.",
    },
    description: {
      pt: "Site de restaurante com animação em canvas frame a frame, cardápio e identidade de fogo e açougue.",
      en: "Restaurant site with frame-by-frame canvas animation, menu and a fire-and-butcher identity.",
    },
    image: "/projetos/restaurants.webp",
    href: "https://portifolio-sites-eight.vercel.app/restaurants",
    technologies: ["Astro", "GSAP ScrollTrigger", "Canvas"],
    publishedAt: "2026-11-21",
    accentColor: "#E2542C",
  },
  {
    id: "iris",
    slug: "iris",
    title: { pt: "ÍRIS™", en: "ÍRIS™" },
    segment: {
      pt: "Óptica autoral · WebGL 3D",
      en: "Designer eyewear · WebGL 3D",
    },
    tagline: {
      pt: "Design para o seu olhar.",
      en: "Design para o seu olhar.",
    },
    shortDescription: {
      pt: "Conceito de óptica com óculos 3D interativo em WebGL.",
      en: "Designer eyewear concept with interactive 3D glasses in WebGL.",
    },
    description: {
      pt: "Conceito de óptica autoral com óculos 3D interativo em WebGL e acabamentos configuráveis.",
      en: "Designer eyewear concept with interactive 3D glasses in WebGL and configurable finishes.",
    },
    image: "/projetos/oculos.webp",
    href: "https://portifolio-sites-eight.vercel.app/oculos",
    technologies: ["Astro", "Three.js/WebGL", "Web Worker"],
    publishedAt: "2026-11-22",
    accentColor: "#5AA9FF",
  },
  {
    id: "moenda",
    slug: "moenda",
    title: { pt: "MOENDA™", en: "MOENDA™" },
    segment: {
      pt: "Torrefação autoral · Scrollytelling",
      en: "Specialty coffee · Scrollytelling",
    },
    tagline: {
      pt: "Precisão em cada extração.",
      en: "Precisão em cada extração.",
    },
    shortDescription: {
      pt: "Torrefação com scrollytelling em 365 frames e narrativa de origem.",
      en: "Coffee roastery with scrollytelling, a 365-frame sequence and origin narrative.",
    },
    description: {
      pt: "Site de torrefação com scrollytelling, sequência de 365 frames e narrativa de origem e torra.",
      en: "Coffee roastery site with scrollytelling, a 365-frame sequence and an origin-and-roast narrative.",
    },
    image: "/projetos/coffe.webp",
    href: "https://portifolio-sites-eight.vercel.app/coffe",
    technologies: ["Astro", "GSAP", "Canvas"],
    publishedAt: "2026-11-23",
    accentColor: "#B07A4A",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function localized(text: LocalizedText, lang: "pt" | "en"): string {
  return text[lang] ?? text.en;
}
