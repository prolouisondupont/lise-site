import { stegaClean } from '@sanity/client/stega';
import type { PAGE_VIEW_QUERY_RESULT } from '../../sanity.types';
import { loadQuery } from '../sanity/lib/load-query';
import { PAGE_VIEW_QUERY } from '../sanity/lib/queries';
import type { NavItem } from '../components/Nav.astro';
import { PAGES, pagePath, type PageSlug } from './routes';
import { PAGE_DESCRIPTIONS, shareImage, type SeoValues } from './seo';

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

const cleanSeo = (seo: SeoValues | null | undefined): SeoValues => ({
  title: stegaClean(seo?.title),
  description: stegaClean(seo?.description),
  image: seo?.image,
  imageAlt: stegaClean(seo?.imageAlt),
});

/**
 * Métadonnées <head>, sans stega (CLAUDE.md §11). Priorité : la page (Sanity), puis l'offre, puis les valeurs
 * par défaut (Réglages pour le titre et la description de l'accueil, PAGE_DESCRIPTIONS, og-ccnt.jpg).
 * `origin` : sous-domaine de l'offre, pour l'adresse absolue de l'image par défaut.
 */
export function buildMeta(data: PAGE_VIEW_QUERY_RESULT, slug: PageSlug, { origin, offre }: { origin: string; offre?: SeoValues | null }) {
  const siteName = stegaClean(data.settings?.siteName) || 'Lise';
  const fallbackTitle = PAGES.find((page) => page.slug === slug)?.title ?? '';
  const pageTitle = stegaClean(data.page?.title) || fallbackTitle;
  const defaultSeo = cleanSeo(data.settings?.seo);
  const pageSeo = cleanSeo(data.page?.seo);
  const offreSeo = cleanSeo(offre);
  const isHome = slug === 'accueil';

  const title = pageSeo.title || (isHome ? offreSeo.title || defaultSeo.title || siteName : `${pageTitle} · ${siteName}`);
  const description =
    pageSeo.description || offreSeo.description || (isHome ? defaultSeo.description : undefined) || PAGE_DESCRIPTIONS[slug];

  return { title, description, image: shareImage([pageSeo, offreSeo, defaultSeo], origin) };
}
