import { defineDocuments, defineLocations, type PresentationPluginOptions } from 'sanity/presentation';
import { PAGES, PREVIEW_PREFIX, pagePath } from '../../lib/routes';

// Contrat avec le front : les href ci-dessous doivent correspondre aux routes
// src/pages/preview/[...slug].astro (rendues côté serveur, en draft mode).
export const resolve: PresentationPluginOptions['resolve'] = {
  mainDocuments: defineDocuments([
    { route: PREVIEW_PREFIX, filter: `_type == "page" && slug.current == "accueil"` },
    { route: `${PREVIEW_PREFIX}/:slug`, filter: `_type == "page" && slug.current == $slug` },
  ]),
  locations: {
    page: defineLocations({
      select: { title: 'title', slug: 'slug.current' },
      resolve: (doc) => ({
        locations: [{ title: doc?.title || 'Page sans titre', href: pagePath(doc?.slug, { preview: true }) }],
      }),
    }),
    format: defineLocations({
      message: 'Fiche affichée sur les pages qui l’utilisent.',
      tone: 'positive',
      locations: PAGES.filter((page) => page.slug !== 'accueil').map((page) => ({
        title: page.title,
        href: pagePath(page.slug, { preview: true }),
      })),
    }),
    post: defineLocations({
      message: 'Publication affichée sur les pages qui l’utilisent.',
      tone: 'positive',
      locations: PAGES.filter((page) => page.slug !== 'accueil').map((page) => ({
        title: page.title,
        href: pagePath(page.slug, { preview: true }),
      })),
    }),
    settings: defineLocations({
      message: 'Ces réglages s’appliquent à toutes les pages.',
      tone: 'positive',
      locations: PAGES.map((page) => ({ title: page.title, href: pagePath(page.slug, { preview: true }) })),
    }),
  },
};
