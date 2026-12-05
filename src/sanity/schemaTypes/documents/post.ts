import { defineArrayMember, defineField, defineType } from 'sanity';
import { ImageIcon } from '@sanity/icons/Image';
import { formatField, imageMember } from '../shared';

export const POST_KINDS = [
  { title: 'Post', value: 'post' },
  { title: 'Carrousel', value: 'carrousel' },
  { title: 'Reel', value: 'reel' },
  { title: 'Story', value: 'story' },
  { title: 'Page web', value: 'web' },
] as const;

/** Publication simulée : une seule source pour le téléphone, les carrousels et (plus tard) le calendrier. */
export const post = defineType({
  name: 'post',
  title: 'Publication',
  type: 'document',
  icon: ImageIcon,
  groups: [
    { name: 'visuel', title: 'Visuel', default: true },
    { name: 'legende', title: 'Légende' },
    { name: 'plan', title: 'Planification' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Nom de la publication',
      description: 'Pour s’y retrouver dans le Studio (non affiché sur le site).',
      type: 'string',
      group: 'visuel',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'kind',
      title: 'Type',
      type: 'string',
      group: 'visuel',
      options: { list: [...POST_KINDS], layout: 'radio', direction: 'horizontal' },
      initialValue: 'post',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'visuals',
      title: 'Visuels',
      description: 'Format portrait 4:5 (1080 × 1350 px conseillé). Plusieurs visuels = un carrousel à faire glisser.',
      type: 'array',
      group: 'visuel',
      of: [imageMember()],
      validation: (rule) => rule.required().min(1).max(10),
    }),
    defineField({
      name: 'label',
      title: 'Étiquette',
      description: 'Bandeau rouge sur le premier visuel : « À la rencontre de ». Pour un Reel : la phrase en sous-titre.',
      type: 'string',
      group: 'visuel',
      validation: (rule) => rule.max(40),
    }),
    defineField({
      name: 'headline',
      title: 'Titre sur le visuel',
      type: 'string',
      group: 'visuel',
      validation: (rule) => rule.max(24),
    }),
    defineField({
      name: 'subline',
      title: 'Sous-titre sur le visuel',
      type: 'string',
      group: 'visuel',
      validation: (rule) => rule.max(40),
    }),
    defineField({
      name: 'credit',
      title: 'Crédit photo',
      description: 'Affiché en petit sur le visuel : « ©Julien Reyes ».',
      type: 'string',
      group: 'visuel',
    }),
    defineField({ name: 'captionTitle', title: 'Première ligne de la légende', type: 'string', group: 'legende' }),
    defineField({ name: 'caption', title: 'Légende', type: 'text', rows: 5, group: 'legende' }),
    defineField({
      name: 'hashtags',
      title: 'Hashtags',
      type: 'array',
      group: 'legende',
      of: [defineArrayMember({ type: 'string' })],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'likes',
      title: 'Nombre de « J’aime » (fictif)',
      type: 'number',
      group: 'legende',
      validation: (rule) => rule.integer().min(0),
    }),
    defineField({
      name: 'dayOffset',
      title: 'Jour par rapport à la représentation',
      description: '-21 = trois semaines avant le Jour J, 0 = le Jour J, 2 = deux jours après.',
      type: 'number',
      group: 'plan',
      validation: (rule) => rule.integer(),
    }),
    formatField('plan'),
  ],
  preview: {
    select: { title: 'title', kind: 'kind', media: 'visuals.0' },
    prepare: ({ title, kind, media }) => ({
      title: title || 'Publication sans nom',
      subtitle: POST_KINDS.find((k) => k.value === kind)?.title,
      media,
    }),
  },
});
