import { FEATURED_SLUG, PROJECTS } from '@/constants/projects';
import type { Project, ProjectSlug } from '@/types/project';

export function isProjectSlug(value: string): value is ProjectSlug {
  return PROJECTS.some((project) => project.slug === value);
}

export function getProject(slug: ProjectSlug): Project {
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) throw new Error(`Unknown project slug: ${slug}`);
  return project;
}

export function getFeaturedProject(): Project {
  return getProject(FEATURED_SLUG);
}

export function getOtherProjects(): readonly Project[] {
  return PROJECTS.filter((p) => p.slug !== FEATURED_SLUG);
}

/** The project after this one, wrapping round to the first. */
export function getNextProject(slug: ProjectSlug): Project {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  if (!next) throw new Error('No projects defined');
  return next;
}
