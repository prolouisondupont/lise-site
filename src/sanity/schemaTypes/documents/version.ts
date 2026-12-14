import { defineField, defineType } from 'sanity';
import { EarthGlobeIcon } from '@sanity/icons/EarthGlobe';
import { OFFRE_SLUG, OFFRES_DOMAIN, RESERVED_SLUGS } from '../../../lib/offres';

/**
 * Une offre d'emploi = une version du site, servie sur son sous-domaine : {slug}.liseoudda.com.
 * Pour l'instant toutes les offres affichent le même contenu ; les textes et sections propres à
 * chaque offre (CLAUDE.md §5) viendront plus tard.
 */
export const version = defineType({
  name: 'version',
  title: 'Offre',
  type: 'document',
  icon: EarthGlobeIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Nom interne',
      description: '« CCNT : chargée de communication ». Jamais affiché sur le site.',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Sous-domaine',
      description: `L'offre sera en ligne sur https://[sous-domaine].${OFFRES_DOMAIN} (minuscules, chiffres et tirets). Elle apparaît après la prochaine publication du site.`,
      type: 'slug',
      options: { source: 'title', maxLength: 64 },
      validation: (rule) =>
        rule.required().custom((value) => {
          const slug = value?.current;
          if (!slug) return true;
          if (!OFFRE_SLUG.test(slug)) return 'Uniquement des minuscules, des chiffres et des tirets (pas de tiret au début ni à la fin).';
          if (RESERVED_SLUGS.has(slug)) return 'Ce nom est déjà utilisé par le site : choisis-en un autre.';
          return true;
        }),
    }),
    defineField({
      name: 'target',
      title: 'Offre ciblée',
      description: 'Notes internes : intitulé du poste, structure, lien vers l’annonce. Jamais affiché sur le site.',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'isDefault',
      title: 'Offre par défaut',
      description: 'Contenu servi sur l’adresse vercel.app (aperçus). Une seule offre doit être cochée.',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'seo',
      title: 'Partage du lien',
      description:
        'Facultatif. Titre (page d’accueil), description et image (1200 × 630) affichés quand le lien de cette offre est partagé. La valeur saisie sur une page reste prioritaire ; sans rien, les valeurs par défaut du site et og-ccnt.jpg.',
      type: 'seo',
    }),
  ],
  preview: {
    select: { title: 'title', slug: 'slug.current', isDefault: 'isDefault' },
    prepare: ({ title, slug, isDefault }) => ({
      title,
      subtitle: `${slug ? `${slug}.${OFFRES_DOMAIN}` : 'sous-domaine à choisir'}${isDefault ? ' · par défaut' : ''}`,
    }),
  },
});
