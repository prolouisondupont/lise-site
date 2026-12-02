import { defineArrayMember, defineField, defineType, type SanityDocument } from 'sanity';
import { StarIcon } from '@sanity/icons/Star';
import { TextIcon } from '@sanity/icons/Text';

/** Couleurs autorisées pour les verbes du hero (tokens de src/styles/tokens.css). */
export const HERO_LINE_COLORS = [
  { title: 'Lilas (très grand texte uniquement)', value: 'lilas' },
  { title: 'Violet intense', value: 'violet-intense' },
  { title: 'Indigo', value: 'indigo' },
  { title: 'Encre', value: 'encre' },
  { title: 'Rose pâle (très grand texte uniquement)', value: 'rose-pale' },
] as const;

/** Fonds disponibles (composant GradientBackground). D'autres variantes viendront avec leurs sections. */
export const BACKGROUND_VARIANTS = [
  { title: 'Lavande', value: 'lavande' },
  { title: 'Aube', value: 'aube' },
] as const;

/** Le hero de l'Accueil (verbes) et celui des pages intérieures (surtitre) partagent ce type. */
const isHome = (document: SanityDocument | undefined) =>
  (document?.['slug'] as { current?: string } | undefined)?.current === 'accueil';

export const heroPage = defineType({
  name: 'heroPage',
  title: 'En-tête de page (hero)',
  type: 'object',
  icon: StarIcon,
  fields: [
    defineField({
      name: 'kicker',
      title: 'Surtitre',
      description: 'Petite ligne au-dessus du titre : « Pratiquer & partager ».',
      type: 'string',
      hidden: ({ document }) => isHome(document),
    }),
    defineField({
      name: 'title',
      title: 'Titre',
      description: 'En capitales. Un tiret entouré d’espaces marque un temps dans l’animation : « Lise Oudda - Candidature au CCNT ».',
      type: 'string',
      validation: (rule) => rule.required().max(60).warning('Au-delà de 60 caractères, le titre devient très long.'),
    }),
    defineField({
      name: 'intro',
      title: 'Texte d’introduction',
      description: 'Quelques lignes sous le titre. Gras et italique possibles ; Entrée pour un nouveau paragraphe.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [{ title: 'Paragraphe', value: 'normal' }],
          lists: [],
          marks: {
            decorators: [
              { title: 'Gras', value: 'strong' },
              { title: 'Italique', value: 'em' },
            ],
            annotations: [],
          },
        }),
      ],
    }),
    defineField({
      name: 'lines',
      title: 'Verbes',
      description: 'Les grands mots sous le texte (en capitales). Glisser-déposer pour changer l’ordre.',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'heroLine',
          title: 'Verbe',
          type: 'object',
          icon: TextIcon,
          fields: [
            defineField({
              name: 'text',
              title: 'Texte',
              type: 'string',
              validation: (rule) => rule.required().max(16).warning('Au-delà de 16 caractères, le mot risque de déborder.'),
            }),
            defineField({
              name: 'color',
              title: 'Couleur',
              type: 'string',
              options: { list: [...HERO_LINE_COLORS], layout: 'radio', direction: 'horizontal' },
              initialValue: 'violet-intense',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'link',
              title: 'Page ouverte au clic (facultatif)',
              type: 'reference',
              to: [{ type: 'page' }],
              options: { disableNew: true },
            }),
            defineField({
              name: 'image',
              title: 'Photo au survol (facultatif)',
              description: 'Apparaît sous le curseur quand on survole le mot (ordinateur uniquement). Format portrait conseillé.',
              type: 'image',
              options: { hotspot: true },
            }),
          ],
          preview: {
            select: { title: 'text', color: 'color', media: 'image' },
            prepare: ({ title, color, media }) => ({
              title: title || 'Verbe vide',
              subtitle: HERO_LINE_COLORS.find((c) => c.value === color)?.title,
              media,
            }),
          },
        }),
      ],
      hidden: ({ document }) => !isHome(document),
      validation: (rule) =>
        rule
          .max(4)
          .custom((lines, { document }) => (isHome(document) && !lines?.length ? 'Au moins un verbe.' : true)),
    }),
    defineField({
      name: 'background',
      title: 'Fond',
      type: 'string',
      options: { list: [...BACKGROUND_VARIANTS], layout: 'radio' },
      initialValue: 'lavande',
    }),
  ],
});
