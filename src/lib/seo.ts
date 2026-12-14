// SEO et partage (CLAUDE.md §11) : le site n'est jamais indexé, mais un lien partagé (e-mail, LinkedIn, Slack…)
// doit s'afficher avec un titre, une description et une image.
// Ordre de priorité : valeur Sanity de la page, puis celle de l'offre, puis les valeurs par défaut ci-dessous
// (et, pour l'accueil et l'image, le « SEO par défaut » des Réglages).
import type { PageSlug } from './routes';
import { fr } from './typo';

/** og:site_name. */
export const SITE_NAME = 'Lise Oudda';

/** Couleur de la barre du navigateur sur mobile (encre). */
export const THEME_COLOR = '#2B095C';

/** Description par défaut de chaque page (150 caractères au plus). */
export const PAGE_DESCRIPTIONS: Record<PageSlug, string> = {
  accueil: fr('Un CV interactif : des idées de formats pour faire danser, regarder et raconter le CCNT.'),
  danser: fr('Donner la parole aux amateur·rice·s : des capsules vidéo pour valoriser la pratique de la danse au CCNT.'),
  regarder: fr('Les clés d’un spectacle et les coulisses de la création : des formats pour accompagner la découverte des œuvres au CCNT.'),
  raconter: fr('Micro-interviews à la sortie des spectacles, carrousels « Histoires de danse » et récits autour des œuvres présentées au CCNT.'),
  'plan-de-communication': fr('Sept publications de J-21 à J+1 pour accompagner la venue du Jeune ballet du CNSMD de Lyon au CCNT.'),
  'a-propos': fr('Le parcours de danseuse de Lise Oudda, ses stages au CCNT, son CV et sa lettre de motivation à télécharger.'),
};

/** Image de partage par défaut (public/og-ccnt.jpg), servie sur le sous-domaine de l'offre. */
export const SHARE_IMAGE = {
  path: '/og-ccnt.jpg',
  width: 1200,
  height: 630,
  type: 'image/jpeg',
  alt: 'Lise Oudda, candidature au poste de chargée de communication du Centre chorégraphique national de Tours',
} as const;

export interface ShareImage {
  url: string;
  alt: string;
  width: number;
  height: number;
  type: string;
}

/** Valeurs SEO venues de Sanity (page, offre ou réglages), déjà nettoyées du stega. */
export interface SeoValues {
  title?: string | null;
  description?: string | null;
  image?: string | null;
  imageAlt?: string | null;
}

/**
 * Image de partage : la première image Sanity trouvée (recadrée en 1200 × 630, JPEG), sinon og-ccnt.jpg
 * en adresse absolue sur l'origine donnée (sous-domaine de l'offre).
 */
export function shareImage(sources: ReadonlyArray<SeoValues | null | undefined>, origin: string): ShareImage {
  const found = sources.find((source) => source?.image);
  if (found?.image) {
    return {
      url: `${found.image}?w=${SHARE_IMAGE.width}&h=${SHARE_IMAGE.height}&fit=crop&fm=jpg`,
      alt: found.imageAlt || SHARE_IMAGE.alt,
      width: SHARE_IMAGE.width,
      height: SHARE_IMAGE.height,
      type: SHARE_IMAGE.type,
    };
  }
  return { url: new URL(SHARE_IMAGE.path, origin).href, alt: SHARE_IMAGE.alt, width: SHARE_IMAGE.width, height: SHARE_IMAGE.height, type: SHARE_IMAGE.type };
}
