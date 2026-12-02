import {
  projects as staticProjects,
  type Project as StaticProject,
} from '@/app/data/projects'
import type {Project, ProjectCategory} from '@/app/types/portfolio'

function formatDate(iso?: string): string {
  if (!iso) return ''
  return new Intl.DateTimeFormat('pt-BR', {
    month: 'short',
    year: 'numeric',
  }).format(new Date(iso))
}

function toCategory(project: StaticProject, index: number): ProjectCategory {
  return {
    id: project.slug,
    slug: project.slug,
    title: project.segment.pt,
    headline: project.tagline.pt,
    description: project.description.pt,
    accentColor: project.accentColor,
    order: index,
  }
}

function mapProject(project: StaticProject, index: number): Project {
  return {
    id: project.id,
    slug: project.slug,
    title: project.title.pt,
    category: toCategory(project, index),
    shortDescription: project.shortDescription.pt,
    description: project.description.pt,
    coverImage: project.image,
    gallery: [],
    technologies: project.technologies,
    liveUrl: project.href,
    publishedAt: formatDate(project.publishedAt),
  }
}

/** Lista os projetos da fonte estática em app/data/projects.ts (PT). */
export function getStaticProjects(): Project[] {
  return staticProjects.map(mapProject)
}

/** Resolve um projeto pelo slug na mesma fonte estática. */
export function getStaticProjectBySlug(slug: string): Project | null {
  const index = staticProjects.findIndex((project) => project.slug === slug)
  if (index === -1) return null
  return mapProject(staticProjects[index], index)
}
