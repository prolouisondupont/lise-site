import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { presentationTool, type PreviewUrlResolverOptions } from 'sanity/presentation';
import { frFRLocale } from '@sanity/locale-fr-fr';
import { apiVersion, projectId, dataset } from './src/sanity/env';
import { OFFRES_DOMAIN, offreFromHost, offreOrigin, splitOffres } from './src/lib/offres';
import { OFFRES_QUERY } from './src/sanity/lib/queries';
import { schemaTypes, FIXED_DOCUMENT_TYPES } from './src/sanity/schemaTypes';
import { structure } from './src/sanity/structure';
import { resolve } from './src/sanity/presentation/resolve';

// Actions autorisées sur les documents fixes (réglages + 4 pages).
// Les 5 pages (4 + plan de communication) sont créées par le site, jamais depuis le Studio.
const FIXED_DOCUMENT_ACTIONS = new Set(['publish', 'discardChanges', 'restore']);

type PreviewInitial = Exclude<NonNullable<PreviewUrlResolverOptions['initial']>, string>;

// Aperçu en direct sur le sous-domaine d'une offre (CLAUDE.md §10).
// - Studio ouvert sur une offre (https://ccnt.liseoudda.com/admin, conseillé) ou en local : aperçu à la même adresse.
// - Ailleurs (adresse vercel.app) : aperçu sur le sous-domaine de l'offre par défaut, lu dans Sanity.
const previewInitial: PreviewInitial = async ({ client, origin }) => {
  const { hostname } = new URL(origin);
  if (hostname === 'localhost' || hostname === '127.0.0.1' || offreFromHost(hostname)) return `${origin}/preview`;
  try {
    const offres = await client.withConfig({ apiVersion, perspective: 'published', useCdn: false }).fetch(OFFRES_QUERY);
    return `${offreOrigin(splitOffres(offres).defaultSlug)}/preview`;
  } catch {
    return `${origin}/preview`;
  }
};

export default defineConfig({
  name: 'default',
  title: 'Lise — CCNT',
  projectId,
  dataset,

  plugins: [
    structureTool({ title: 'Contenu', structure }),
    presentationTool({
      title: 'Aperçu en direct',
      resolve,
      previewUrl: {
        initial: previewInitial,
        // Relatif : résolu sur l'adresse de l'aperçu (sous-domaine de l'offre).
        previewMode: { enable: '/api/draft-mode/enable' },
      },
      // Origines autorisées dans le cadre d'aperçu : toutes les offres, et le développement local.
      allowOrigins: [`https://*.${OFFRES_DOMAIN}`, 'http://localhost:*'],
    }),
    frFRLocale(),
  ],

  schema: {
    types: schemaTypes,
    // Pas de bouton « Créer » pour les documents fixes.
    templates: (templates) => templates.filter(({ schemaType }) => !FIXED_DOCUMENT_TYPES.has(schemaType)),
  },

  document: {
    actions: (input, context) =>
      FIXED_DOCUMENT_TYPES.has(context.schemaType)
        ? input.filter(({ action }) => action !== undefined && FIXED_DOCUMENT_ACTIONS.has(action))
        : input,
    newDocumentOptions: (prev, { creationContext }) =>
      creationContext.type === 'global'
        ? prev.filter((item) => !FIXED_DOCUMENT_TYPES.has(item.templateId))
        : prev,
  },
});
