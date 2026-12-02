# DR Inovações — AGENTS.md

## Resumo

Portfólio da empresa **DR Inovações** (desenvolvimento de software). Site minimalista inspirado no design da Apple, com animações GSAP/ScrollTrigger e scroll suave via Lenis.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Linguagem:** TypeScript
- **Estilo:** Tailwind CSS
- **Animações:** GSAP + ScrollTrigger + Lenis
- **CMS:** Sanity (Studio standalone em `../studio-drinovações/`)
- **Package manager:** pnpm

## Estrutura

```
app/
  v2/                             # Experiência principal do site (também servida em `/`)
  v2/_i18n/                       # i18n leve (EN padrão + PT): provider + dicionário
  v2/_components/                 # Preloader, Hero, Projects, About, Contact, LetterGlitch, RotatingSeal, PortraitMark, BackgroundAudio
  data/projects.ts                # Fonte única dos 6 projetos (home v2, /projetos e /[id])
  _components/portfolio/          # Componentes do novo portfólio
  _components/portfolio/project-detail/  # Layout de detalhe de projeto
  hooks/useSmoothScroll.ts        # Lenis + GSAP ticker
  data/portfolio.ts        # Dados estáticos do portfólio
  services/projects.ts     # Projetos da fonte estática (rotas /projetos e /[id])
  services/portfolio.ts    # Sanity: blog e leituras legadas de projetos
  page.tsx                 # Home (= experiência v2)
  icon.png / apple-icon.png # Favicon (logo-dr-mark)
  projetos/page.tsx        # Lista de projetos
  politica-de-privacidade/page.tsx  # Política de privacidade (LGPD)
  [id]/page.tsx            # Detalhe do projeto
public/                    # Assets estáticos (imagens, vídeos)
sanity/client.ts           # Cliente Sanity (blog)
../studio-drinovações/     # Sanity Studio (standalone)
```

## Sanity

- **Project ID:** `d930rucp`
- **Dataset:** `production`
- **Conta CLI:** GitHub (`glinhas55@hotmail.com`)
- **Tipos:** `projectCategory` (categorias cadastráveis), `project` (referência à categoria), `post`

## Changelog

- [2026-12-02 — Portfólio com 6 projetos pela fonte estática](./changelogs/2026-12-02-portfolio-6-projetos.md)
- [2026-11-17 — Fix build Vercel (LetterGlitch props)](./changelogs/2026-11-17-fix-letterglitch-build-types.md)
- [2026-11-17 — v2 como home + ícone novo](./changelogs/2026-11-17-v2-replace-home-and-icon.md)
- [2026-11-17 — v2 / Section contato (“Let’s work together”)](./changelogs/2026-11-17-v2-contact-section.md)
- [2026-11-17 — v2 / Section "Sobre mim" (estilo Lusion)](./changelogs/2026-11-17-v2-about-section.md)
- [2026-11-17 — v2 / Timing do preloader (sem flash no hero)](./changelogs/2026-11-17-v2-preloader-reveal-timing.md)
- [2026-11-17 — v2 / Section de projetos (estilo mowa)](./changelogs/2026-11-17-v2-projects-section.md)
- [2026-11-17 — v2 / Música de fundo + mute](./changelogs/2026-11-17-v2-background-audio.md)
- [2026-11-17 — WhatsApp flutuante à esquerda com animação](./changelogs/2026-11-17-whatsapp-float-left-animate.md)
- [2026-11-17 — v2 / Marca com retrato no hero](./changelogs/2026-11-17-v2-hero-portrait-mark.md)
- [2026-11-17 — v2 / Section 1 (Preloader + Hero vivo)](./changelogs/2026-11-17-v2-section1-hero.md)
- [2026-11-17 — Aprovar builds do pnpm](./changelogs/2026-11-17-pnpm-allow-builds.md)
- [2026-10-20 — Página de política de privacidade](./changelogs/2026-10-20-politica-de-privacidade.md)
- [2026-06-23 — Scroll do hero travado no mobile](./changelogs/2026-06-23-mobile-hero-scroll-unlock.md)
- [2026-06-23 — Sanity client fallback para build na Vercel](./changelogs/2026-06-23-sanity-client-build-fallback.md)
- [2026-06-23 — Layout de detalhe de projetos](./changelogs/2026-06-23-project-detail-layout.md)
- [2026-06-23 — Botão flutuante do WhatsApp](./changelogs/2026-06-23-whatsapp-float-button.md)
- [2026-06-23 — Consolidar assets em public/ na raiz](./changelogs/2026-06-23-consolidate-public-folder.md)
- [2026-06-23 — Linha vertical no vídeo dos serviços](./changelogs/2026-06-23-services-video-seam-fix.md)
- [2026-06-23 — Espaçamento do texto no scroll do stack](./changelogs/2026-06-23-hero-text-spacing-scroll-stack.md)
- [2026-06-22 — Highlights vídeo no hover](./changelogs/2026-06-22-highlights-video-hover.md)
- [2026-06-22 — Highlights com projetos por categoria](./changelogs/2026-06-22-highlights-projetos-categoria.md)
- [2026-06-17 — Setup Sanity CMS](./changelogs/2026-06-17-sanity-setup.md)
- [2026-06-16 — Redesign portfólio Apple](./changelogs/2026-06-16-portfolio-redesign.md)
