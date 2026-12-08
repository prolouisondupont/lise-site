// Source unique des 6 pages fixes du site (le plan de communication est hors de la nav) : identifiants Sanity, slugs et chemins.
// Utilisé à la fois par le Studio (structure, Presentation) et par le front (routes, nav).

export const PAGES = [
  { slug: 'accueil', id: 'page-accueil', title: 'Accueil' },
  { slug: 'danser', id: 'page-danser', title: 'Danser' },
  { slug: 'regarder', id: 'page-regarder', title: 'Regarder' },
  { slug: 'raconter', id: 'page-raconter', title: 'Raconter' },
  // Hors de la nav : on y arrive par le pied de page de Raconter.
  { slug: 'plan-de-communication', id: 'page-plan', title: 'Plan de communication' },
  { slug: 'a-propos', id: 'page-a-propos', title: 'À propos' },
] as const;

export type PageSlug = (typeof PAGES)[number]['slug'];

export const PAGE_SLUGS: readonly PageSlug[] = PAGES.map((page) => page.slug);

export function isPageSlug(value: unknown): value is PageSlug {
  return typeof value === 'string' && (PAGE_SLUGS as readonly string[]).includes(value);
}

/** Préfixe des routes de prévisualisation (draft mode, rendues côté serveur). */
export const PREVIEW_PREFIX = '/preview';

/** Chemin public (ou de prévisualisation) d'une page à partir de son slug. */
export function pagePath(slug: string | null | undefined, options: { preview?: boolean } = {}): string {
  const path = !slug || slug === 'accueil' ? '/' : `/${slug}`;
  if (!options.preview) return path;
  return path === '/' ? PREVIEW_PREFIX : `${PREVIEW_PREFIX}${path}`;
}

/** Slug d'une page à partir du paramètre de route `[...slug]` (undefined = accueil). */
export function slugFromParam(param: string | undefined): string {
  return param ? param.replace(/\/+$/, '') : 'accueil';
}
