// @ts-check
import { defineConfig, envField } from 'astro/config';
import vercel from '@astrojs/vercel';
import react from '@astrojs/react';
import sanity from '@sanity/astro';
import { loadEnv } from 'vite';
import { offresRouting } from './src/integrations/offres-routing.ts';

// astro.config est évalué avant le chargement des variables par Astro :
// on lit les variables publiques Sanity via loadEnv (fichiers .env + process.env).
const env = loadEnv(process.env.NODE_ENV ?? 'development', process.cwd(), '');

// Identifiants publics (non secrets) : valeurs par défaut pour que le build passe
// même sans variables d'environnement. Garder en phase avec src/sanity/env.ts.
const SANITY_PROJECT_ID = env.PUBLIC_SANITY_PROJECT_ID || 'l6lwv33x';
const SANITY_DATASET = env.PUBLIC_SANITY_DATASET || 'production';

export default defineConfig({
  // Adresse de l'offre par défaut. Chaque page calcule sa canonical sur le sous-domaine de son offre (PageView).
  site: env.PUBLIC_SITE_URL || 'https://ccnt.liseoudda.com',

  // Pages publiques pré-rendues ; les routes /preview/* et /api/* passent en SSR
  // (`export const prerender = false`) sur des fonctions Vercel.
  output: 'static',
  adapter: vercel(),

  integrations: [
    sanity({
      projectId: SANITY_PROJECT_ID,
      dataset: SANITY_DATASET,
      apiVersion: '2026-12-01',
      useCdn: false,
      // Studio embarqué. En output static, le Studio est une page unique
      // pré-rendue avec routage par hash (/admin#/structure/...).
      studioBasePath: '/admin',
      // Le stega n'est activé que requête par requête dans loadQuery (draft mode).
      stega: { studioUrl: '/admin' },
    }),
    react(),
    // Aiguillage par sous-domaine ({offre}.liseoudda.com) : règles ajoutées au routage Vercel en fin de build.
    offresRouting(),
  ],

  env: {
    schema: {
      PUBLIC_SANITY_PROJECT_ID: envField.string({ context: 'client', access: 'public', default: SANITY_PROJECT_ID }),
      PUBLIC_SANITY_DATASET: envField.string({ context: 'client', access: 'public', default: SANITY_DATASET }),
      PUBLIC_SANITY_VISUAL_EDITING_ENABLED: envField.boolean({ context: 'server', access: 'public', default: false }),
      SANITY_API_READ_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),
      VISITS_TRACKING_ENABLED: envField.boolean({ context: 'server', access: 'public', default: false }),
      SUPABASE_URL: envField.string({ context: 'server', access: 'secret', optional: true }),
      SUPABASE_SERVICE_ROLE_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },

  vite: {
    // Pré-bundle des modules CommonJS utilisés par les overlays de Visual Editing
    // (nécessaire uniquement pour `astro dev`, cf. guide Sanity). Les entrées lodash
    // du guide sont inutiles : @sanity/visual-editing 6 n'importe plus lodash.
    optimizeDeps: {
      include: ['react/compiler-runtime', 'react/jsx-runtime'],
    },
  },
});
