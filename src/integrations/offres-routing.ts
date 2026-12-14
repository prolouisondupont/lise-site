// Aiguillage par sous-domaine : {offre}.liseoudda.com → contenu de l'offre {offre} (cf. CLAUDE.md §10).
//
// Pourquoi une intégration et pas vercel.json ni un middleware Astro :
// - les pages publiques sont pré-rendues (fichiers statiques) ; sur Vercel, les réécritures de vercel.json
//   ne s'appliquent qu'APRÈS la recherche de fichier, donc ccnt.liseoudda.com/danser servirait toujours
//   /danser/index.html, et un sous-domaine inconnu afficherait le site au lieu d'une 404 ;
// - le middleware Astro ne s'exécute pas pour les pages pré-rendues sur Vercel ;
// - l'adaptateur @astrojs/vercel écrit lui-même .vercel/output/config.json (Build Output API v3).
// On ajoute donc, à la fin du build (l'adaptateur passe avant les autres intégrations), quelques règles en tête
// de la table de routage, AVANT la recherche de fichier. Les conditions sur le nom de domaine utilisent des
// comparaisons exactes (eq / inc / suf), pas d'expression régulière.
//
// Organisation du build : l'offre par défaut est à la racine (servie sur son sous-domaine et sur l'adresse
// vercel.app des aperçus) ; les autres offres sont construites sous /{offre}/ et servies sur leur sous-domaine
// par réécriture. L'adresse visible ne change jamais.
import { readFile, writeFile } from 'node:fs/promises';
import type { AstroIntegration } from 'astro';
import { createClient } from '@sanity/client';
import { OFFRES_DOMAIN, splitOffres } from '../lib/offres';
import { PAGE_SLUGS } from '../lib/routes';
import { apiVersion, dataset, projectId } from '../sanity/env';
import { OFFRES_QUERY } from '../sanity/lib/queries';

type Route = Record<string, unknown>;

/** Pages servies pour une offre : / et /danser, /regarder… (avec ou sans barre finale). */
const PAGE_PATHS = PAGE_SLUGS.filter((slug) => slug !== 'accueil').join('|');

export function offresRoutes(defaultSlug: string, others: readonly string[]): Route[] {
  const onOffresDomain = [{ type: 'host', value: { suf: `.${OFFRES_DOMAIN}` } }];
  const known = [defaultSlug, ...others].map((slug) => `${slug}.${OFFRES_DOMAIN}`);

  return [
    // 0. Aucune page du site ne doit être indexée (offres comprises, adresse vercel.app des aperçus aussi) ;
    //    doublé par la balise meta robots de BaseLayout.
    { src: '^/.*$', headers: { 'X-Robots-Tag': 'noindex, nofollow' }, continue: true },
    // 1. Sous-domaine sans offre publiée → 404 (toutes les adresses, API comprise).
    {
      src: '^/.*$',
      has: onOffresDomain,
      missing: [{ type: 'host', value: { inc: known } }],
      dest: '/404.html',
      status: 404,
    },
    // 2. Sur un sous-domaine, les dossiers /{offre}/ des autres offres ne s'ouvrent pas directement.
    ...(others.length
      ? [{ src: `^/(?:${others.join('|')})(?:/.*)?$`, has: onOffresDomain, dest: '/404.html', status: 404 }]
      : []),
    // 3. Offres autres que celle par défaut : leurs pages, construites sous /{offre}/.
    ...others.map((slug) => ({
      src: `^/((?:${PAGE_PATHS})/?)?$`,
      has: [{ type: 'host', value: { eq: `${slug}.${OFFRES_DOMAIN}` } }],
      dest: `/${slug}/$1`,
      check: true,
    })),
  ];
}

export function offresRouting(): AstroIntegration {
  let root: URL;
  return {
    name: 'offres-routing',
    hooks: {
      'astro:config:done': ({ config }) => {
        root = config.root;
      },
      'astro:build:done': async ({ logger }) => {
        const client = createClient({ projectId, dataset, apiVersion, useCdn: false, perspective: 'published' });
        const { defaultSlug, others } = splitOffres(await client.fetch(OFFRES_QUERY));

        const configUrl = new URL('./.vercel/output/config.json', root);
        const config = JSON.parse(await readFile(configUrl, 'utf8')) as { routes?: Route[] };
        config.routes = [...offresRoutes(defaultSlug, others), ...(config.routes ?? [])];
        await writeFile(configUrl, JSON.stringify(config, null, 2));

        logger.info(`Offres : ${[defaultSlug, ...others].map((slug) => `${slug}.${OFFRES_DOMAIN}`).join(', ')} (par défaut : ${defaultSlug}).`);
      },
    },
  };
}
