/**
 * Site-wide settings and the list of project sections.
 *
 * To add a new kind of project (e.g. "Woodworking"), add an entry to
 * `categories` below. The content schema, the home page section, and the
 * sidebar entry all derive from this list.
 */

export const site = {
  name: 'Derek Zhang',
  title: 'Derek Zhang',
  description:
    'Derek Zhang is a software developer. Software projects, 3D printing, and other things he has built.',
  url: 'https://derekzhang.dev',
  links: [
    { label: 'GitHub', href: 'https://github.com/chromestone' },
    { label: 'Gists', href: 'https://gist.github.com/chromestone' },
    { label: 'Medium', href: 'https://medium.com/@dzhang21' },
  ],
} as const;

export const categories = [
  {
    id: 'software',
    title: 'Software Projects',
    blurb: 'Apps, research code, and tools.',
  },
  {
    id: '3d-printing',
    title: '3D Printing',
    blurb: 'Models, prints, and additive manufacturing work.',
  },
] as const;

export type CategoryId = (typeof categories)[number]['id'];

export const categoryIds = categories.map((c) => c.id) as [CategoryId, ...CategoryId[]];

export function categoryTitle(id: CategoryId): string {
  return categories.find((c) => c.id === id)?.title ?? id;
}

/** Number of projects shown per page in each home page section. */
export const PAGE_SIZE = 5;

/** Maximum number of featured projects shown at the top of the home page. */
export const MAX_FEATURED = 3;
