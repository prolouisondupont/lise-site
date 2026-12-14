// Un sous-domaine = une offre d'emploi : {offre}.liseoudda.com (cf. CLAUDE.md §10).
// Partagé par le site, le Studio (aperçu) et l'intégration de routage (build).

/** Domaine des offres : chaque offre vit sur son sous-domaine. */
export const OFFRES_DOMAIN = 'liseoudda.com';

/** Slug d'offre = étiquette de sous-domaine : minuscules, chiffres et tirets. */
export const OFFRE_SLUG = /^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$/;

/**
 * Slugs interdits : ils entreraient en conflit avec les pages, les routes techniques ou les sous-domaines réservés
 * (les offres autres que celle par défaut sont construites sous /{offre}/).
 */
export const RESERVED_SLUGS = new Set([
  'accueil',
  'danser',
  'regarder',
  'raconter',
  'plan-de-communication',
  'a-propos',
  'admin',
  'api',
  'preview',
  'fonts',
  'maquettes',
  'textures',
  'www',
  '404',
]);

export interface Offre {
  slug: string;
  isDefault: boolean | null;
}

/** Adresse publique d'une offre, sans barre finale : https://ccnt.liseoudda.com */
export function offreOrigin(slug: string): string {
  return `https://${slug}.${OFFRES_DOMAIN}`;
}

/** Slug d'offre lu dans le nom de domaine (ccnt.liseoudda.com → ccnt), ou null hors du domaine des offres. */
export function offreFromHost(host: string | null | undefined): string | null {
  const hostname = (host ?? '').toLowerCase().replace(/:\d+$/, '');
  const suffix = `.${OFFRES_DOMAIN}`;
  if (!hostname.endsWith(suffix)) return null;
  const slug = hostname.slice(0, -suffix.length);
  return OFFRE_SLUG.test(slug) ? slug : null;
}

/**
 * Offre par défaut (servie à la racine du build, donc aussi sur l'adresse vercel.app) et autres offres
 * (construites sous /{offre}/). Lève une erreur s'il n'y a aucune offre : le build échoue et le
 * déploiement en place reste en ligne, plutôt que de publier un site dont tous les sous-domaines sont en 404.
 */
export function splitOffres(list: ReadonlyArray<{ slug: string | null; isDefault: boolean | null }>) {
  const offres = list.filter((offre): offre is Offre => Boolean(offre.slug && OFFRE_SLUG.test(offre.slug) && !RESERVED_SLUGS.has(offre.slug)));
  const fallback = offres.find((offre) => offre.isDefault) ?? offres[0];
  if (!fallback) {
    throw new Error('Aucune offre publiée dans Sanity (type « Offre ») : impossible de construire le site.');
  }
  return { defaultSlug: fallback.slug, others: offres.filter((offre) => offre.slug !== fallback.slug).map((offre) => offre.slug) };
}
