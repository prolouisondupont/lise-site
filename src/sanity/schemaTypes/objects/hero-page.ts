import { defineArrayMember, defineField, defineType } from 'sanity';
import { StarIcon } from '@sanity/icons/Star';
import { TextIcon } from '@sanity/icons/Text';

/** Couleurs autorisées pour les lignes du titre (tokens de src/styles/tokens.css). */
export const HERO_LINE_COLORS = [
  { title: 'Violet intense', value: 'violet-intense' },
  { title: 'Encre', value: 'encre' },
  { title: 'Rose pâle (très grand texte uniquement)', value: 'rose-pale' },
] as const;

/** Fonds disponibles (composant GradientBackground). D'autres variantes viendront avec leurs sections. */
export const BACKGROUND_VARIANTS = [{ title: 'Lavande', value: 'lavande' }] as const;

export const heroPage = defineType({
  name: 'heroPage',
  title: 'En-tête de page (hero)',
  type: 'object',
  icon: StarIcon,
  fields: [
    defineField({
      name: 'lines',
      title: 'Lignes du titre',
      description: 'Chaque ligne s’affiche en très grand (en capitales). Glisser-déposer pour changer l’ordre.',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'heroLine',
          title: 'Ligne',
          type: 'object',
          icon: TextIcon,
          fields: [
            defineField({
              name: 'text',
              title: 'Texte',
              type: 'string',
              validation: (rule) => rule.required().max(16).warning('Au-delà de 16 caractères, la ligne risque de déborder.'),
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
              title: title || 'Ligne vide',
              subtitle: HERO_LINE_COLORS.find((c) => c.value === color)?.title,
              media,
            }),
          },
        }),
      ],
      validation: (rule) => rule.required().min(1).max(4),
    }),
    defineField({
      name: 'intro',
      title: 'Texte d’introduction',
      description: 'Quelques lignes sous le titre.',
      type: 'text',
      rows: 4,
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
