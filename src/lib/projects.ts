import { getCollection, type CollectionEntry } from 'astro:content';
import { MAX_FEATURED, type CategoryId } from '../data/site';

export type Project = CollectionEntry<'projects'>;

/** All published projects, newest first (ties broken by title). */
export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.year - a.data.year || a.data.title.localeCompare(b.data.title));
}

/** Projects marked `featured`, in their `featured` order, capped at MAX_FEATURED. */
export function featured(projects: Project[]): Project[] {
  return projects
    .filter((p) => p.data.featured !== undefined)
    .sort((a, b) => a.data.featured! - b.data.featured!)
    .slice(0, MAX_FEATURED);
}

export function inCategory(projects: Project[], id: CategoryId): Project[] {
  return projects.filter((p) => p.data.categories.includes(id));
}

export function projectUrl(p: Project): string {
  return `/projects/${p.id}/`;
}
