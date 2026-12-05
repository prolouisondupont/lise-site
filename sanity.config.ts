import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { presentationTool } from 'sanity/presentation';
import { frFRLocale } from '@sanity/locale-fr-fr';
import { projectId, dataset } from './src/sanity/env';
import { schemaTypes, FIXED_DOCUMENT_TYPES } from './src/sanity/schemaTypes';
import { structure } from './src/sanity/structure';
import { resolve } from './src/sanity/presentation/resolve';

// Actions autorisées sur les documents fixes (réglages + 4 pages).
// Les 5 pages (4 + plan de communication) sont créées par le site, jamais depuis le Studio.
const FIXED_DOCUMENT_ACTIONS = new Set(['publish', 'discardChanges', 'restore']);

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
        // Relatif : le Studio est embarqué sur le même domaine que le site (/admin).
        initial: '/preview',
        previewMode: { enable: '/api/draft-mode/enable' },
      },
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
