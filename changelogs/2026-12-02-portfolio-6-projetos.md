# Portfólio com 6 projetos (home, /projetos e /[id]) pela fonte estática

**Data:** 2026-12-02

## Contexto

O portfólio passa a ter 6 projetos próprios (Sport+, NEXUS™, AURORA™, BRASEIRO™,
ÍRIS™ e MOENDA™) com screenshots locais. A home v2, `/projetos` e o detalhe
`/[slug]` deixam de depender do Sanity para projetos; o Sanity fica só para o blog.

A fonte única é `app/data/projects.ts` (`Project` localizado em `{pt,en}`, imagem,
stack, `href` da demo e `accentColor`).

## O que foi feito

- `app/services/projects.ts` (novo): `getStaticProjects()` e
  `getStaticProjectBySlug(slug)` mapeiam a fonte estática para o tipo `Project` de
  `app/types/portfolio.ts`.
  - Categoria sintética por projeto: `{ id: slug, slug, title: segment.pt,
    headline: tagline.pt, description: description.pt, accentColor, order }`.
  - `coverImage = image`, `liveUrl = href`, `gallery = []`,
    `publishedAt` em pt-BR (mês/ano), textos em PT (páginas legadas são PT).
- `app/projetos/page.tsx`: dados lidos direto da fonte estática (sem fetch,
  `useEffect`, `useState` ou "Carregando..."). Cards com capa (`next/image`),
  segmento, título, descrição curta e stack; o card inteiro é um `<Link>` para
  `/slug`. Estado vazio mantido apenas para lista vazia.
- `app/[id]/page.tsx`: resolve por `getStaticProjectBySlug`, `notFound()` para slug
  inválido; `generateMetadata` usa a mesma fonte. Composição mantida (Hero,
  Gallery com a capa, Description, Tech, Cta, Nav, Footer, animações) e o botão
  "Link do projeto" continua usando `liveUrl`.
- `app/services/portfolio.ts` permanece intacto (Sanity para o blog e para o
  componente legado `Highlights`).

## Home v2 (seção Projetos)

- `app/v2/_components/ProjectsSection.tsx` passa a consumir `app/data/projects.ts`
  (mesma fonte das rotas legadas); `app/v2/_data/projects.json` foi removido.
- Cada card renderiza `next/image` (`fill` + `object-cover`) quando o projeto não
  tem vídeo; o suporte a vídeo continua opcional.
- Chips de filtro por categoria removidos (cada projeto tem um segmento próprio);
  `PAGE_SIZE = 6` para os seis cards em uma página.
- O rodapé do card mostra o segmento localizado (PT/EN) no lugar da categoria.
- `prefers-reduced-motion`: sem GSAP, o card abre direto (`clip-path` e `scale`
  zerados) e a seta de hover fica oculta, sem sobrepor o título.

## Arquivos alterados

- `app/data/projects.ts` (novo)
- `app/services/projects.ts` (novo)
- `app/projetos/page.tsx`
- `app/[id]/page.tsx`
- `app/v2/_components/ProjectsSection.tsx`
- `app/v2/_i18n/translations.ts`
- `app/v2/_data/projects.json` (removido)
- `public/projetos/*.webp` (6 imagens)
- `changelogs/2026-12-02-portfolio-6-projetos.md` (novo)
- `AGENTS.md`

## Validação

- `pnpm lint`: sem erros (apenas o warning pré-existente de fonte customizada em
  `app/layout.tsx`).
- `pnpm exec tsc --noEmit`: limpo (exit 0).
- `next dev` + `curl`: `/projetos` 200 com os 6 cards e as 6 imagens; `/sports`,
  `/nexus`, `/aurora`, `/braseiro`, `/iris`, `/moenda` 200 com capa, descrição,
  stack e link ao vivo corretos; `/nao-existe` 404.
- Nenhuma requisição ao Sanity nas rotas de projeto.

## Riscos

- Detalhe sem galeria (`gallery: []`): só a capa aparece até haver imagens extras
  na fonte estática.
- Slugs atuais são os mesmos das demos (`/sports`, `/nexus`, …); mudar um slug
  quebra a URL pública do projeto.
- `app/data/projects.ts` e a home (`app/v2/**`) são de outra frente; qualquer
  inclusão de projeto deve ser feita nessa fonte para as três rotas refletirem.

## Rollback

Reverter o commit restaurando `app/projetos/page.tsx` e `app/[id]/page.tsx` para
`app/services/portfolio.ts` (Sanity) e removendo `app/services/projects.ts`.
