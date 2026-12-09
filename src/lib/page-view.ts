import { stegaClean } from '@sanity/client/stega';
import type { PAGE_VIEW_QUERY_RESULT } from '../../sanity.types';
import { loadQuery } from '../sanity/lib/load-query';
import { PAGE_VIEW_QUERY } from '../sanity/lib/queries';
import type { NavItem } from '../components/Nav.astro';
import { PAGES, pagePath, type PageSlug } from './routes';

export async function loadPageView(slug: PageSlug, perspectiveCookie?: string) {
  return loadQuery<PAGE_VIEW_QUERY_RESULT>({ query: PAGE_VIEW_QUERY, params: { slug }, perspectiveCookie });
}

/** Liens de navigation : réglages Sanity (sans les pages masquées), ou les pages par défaut si le menu est vide. */
export function buildNav(data: PAGE_VIEW_QUERY_RESULT, slug: PageSlug, preview: boolean): NavItem[] {
  const source = data.settings?.nav?.length
    ? data.settings.nav
    : PAGES.filter((page) => page.slug !== 'plan-de-communication').map((page) => ({ _key: page.slug, label: page.title, slug: page.slug }));
  const hidden = new Set((data.hidden ?? []).map((value) => stegaClean(value)));

  return source.flatMap((item) => {
    // Le slug sert dans un href et une comparaison : on retire le stega.
    const itemSlug = stegaClean(item.slug);
    if (!itemSlug || hidden.has(itemSlug)) return [];
    return [
      {
        key: item._key,
        label: item.label ?? '', // affiché tel quel : le stega permet le clic-pour-éditer
        href: pagePath(itemSlug, { preview }),
        current: itemSlug === slug,
      },
    ];
  });
}

/** Métadonnées <head>, sans stega. */
export function buildMeta(data: PAGE_VIEW_QUERY_RESULT, slug: PageSlug) {
  const siteName = stegaClean(data.settings?.siteName) || 'Lise';
  const fallbackTitle = PAGES.find((page) => page.slug === slug)?.title ?? '';
  const pageTitle = stegaClean(data.page?.title) || fallbackTitle;
  const defaultSeo = data.settings?.seo;
  const pageSeo = data.page?.seo;

  const title =
    stegaClean(pageSeo?.title) ||
    (slug === 'accueil' ? stegaClean(defaultSeo?.title) || siteName : `${pageTitle} · ${siteName}`);

  return {
    title,
    description: stegaClean(pageSeo?.description) || stegaClean(defaultSeo?.description) || undefined,
    image: pageSeo?.image || defaultSeo?.image || undefined,
  };
}
