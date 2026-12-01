import { FEATURED_SLUG, PROJECTS } from '@/constants/projects';
import type { Project, ProjectKind, ProjectSlug } from '@/types/project';

export function isProjectSlug(value: string): value is ProjectSlug {
  return PROJECTS.some((project) => project.slug === value);
}

export function getProject(slug: ProjectSlug): Project {
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) throw new Error(`Unknown project slug: ${slug}`);
  return project;
}

export function isFeaturedProject(project: Project): boolean {
  return project.slug === FEATURED_SLUG;
}

/** Projects of one kind, featured project first. */
export function getProjectsByKind(kind: ProjectKind): readonly Project[] {
  const matches = PROJECTS.filter((p) => p.kinds.includes(kind));
  return [...matches.filter(isFeaturedProject), ...matches.filter((p) => !isFeaturedProject(p))];
}

/** The project after this one, wrapping round to the first. */
export function getNextProject(slug: ProjectSlug): Project {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  if (!next) throw new Error('No projects defined');
  return next;
}
