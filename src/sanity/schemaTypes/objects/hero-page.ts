import { defineArrayMember, defineField, defineType, type SanityDocument } from 'sanity';
import { StarIcon } from '@sanity/icons/Star';
import { TextIcon } from '@sanity/icons/Text';

/** Couleurs autorisées pour les verbes du hero (tokens de src/styles/tokens.css). */
export const HERO_LINE_COLORS = [
  { title: 'Lilas (très grand texte uniquement)', value: 'lilas' },
  { title: 'Violet intense', value: 'violet-intense' },
  { title: 'Encre', value: 'encre' },
  { title: 'Rose pâle (très grand texte uniquement)', value: 'rose-pale' },
] as const;

/** Fonds disponibles (composant GradientBackground). D'autres variantes viendront avec leurs sections. */
export const BACKGROUND_VARIANTS = [
  { title: 'Lavande', value: 'lavande' },
  { title: 'Aube', value: 'aube' },
  { title: 'Rose', value: 'rose' },
  { title: 'Rose mauve', value: 'rose-mauve' },
] as const;

/** Les verbes n'existent que sur l'Accueil ; les pages intérieures partagent ce type sans eux. */
const isHome = (document: SanityDocument | undefined) =>
  (document?.['slug'] as { current?: string } | undefined)?.current === 'accueil';

export const heroPage = defineType({
  name: 'heroPage',
  title: 'En-tête de page (hero)',
  type: 'object',
  icon: StarIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Titre',
      description: 'Sur l’Accueil, un tiret entouré d’espaces sépare le nom de l’intitulé : « Lise Oudda - Candidature au CCNT ».',
      type: 'string',
      validation: (rule) => rule.required().max(60).warning('Au-delà de 60 caractères, le titre devient très long.'),
    }),
    defineField({
      name: 'kicker',
      title: 'Surtitre',
      description: 'Petite ligne au-dessus du titre (pages intérieures) : « Lise Oudda · chargée de communication… ».',
      type: 'string',
      hidden: ({ document }) => isHome(document),
    }),
    defineField({
      name: 'intro',
      title: 'Texte d’introduction',
      description: 'Quelques lignes sous le titre. Gras, italique et liens possibles ; Entrée pour un nouveau paragraphe.',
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
            annotations: [
              {
                name: 'internalLink',
                title: 'Lien vers une page',
                type: 'object',
                fields: [
                  defineField({ name: 'page', title: 'Page', type: 'reference', to: [{ type: 'page' }], validation: (rule) => rule.required() }),
                ],
              },
            ],
          },
        }),
      ],
    }),
    defineField({
      name: 'lines',
      title: 'Verbes',
      description: 'Les grands mots, un par ligne. Glisser-déposer pour changer l’ordre.',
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
              description: 'Apparaît au centre quand on survole le mot ; celle du premier mot est affichée au repos. Format presque carré (900 px ou plus).',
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
