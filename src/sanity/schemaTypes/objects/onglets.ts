import { defineArrayMember, defineField, defineType } from 'sanity';
import { StackCompactIcon } from '@sanity/icons/StackCompact';
import { ImagesIcon } from '@sanity/icons/Images';
import { formatField, imageMember, imageWithAlt, toneField, toneTitle } from '../shared';

/** Angles éditoriaux : des cartes à ouvrir une par une, et une fiche format. */
export const onglets = defineType({
  name: 'onglets',
  title: 'Angles éditoriaux',
  type: 'object',
  icon: StackCompactIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Titre de la section',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'intro', title: 'Présentation', type: 'text', rows: 6 }),
    defineField({
      name: 'angles',
      title: 'Angles',
      description: 'La première carte est ouverte à l’arrivée. Glisser-déposer pour changer l’ordre.',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'angle',
          title: 'Angle',
          type: 'object',
          icon: ImagesIcon,
          fields: [
            defineField({
              name: 'title',
              title: 'Titre',
              type: 'string',
              validation: (rule) => rule.required().max(60),
            }),
            defineField({
              name: 'kind',
              title: 'Type de format',
              description: 'Petit texte au-dessus du titre : « Portrait / interview ».',
              type: 'string',
            }),
            defineField({ name: 'image', title: 'Image', ...imageWithAlt, fields: [...imageWithAlt.fields] }),
            defineField({
              name: 'visuals',
              title: 'Visuels du carrousel',
              description: 'Affichés quand la carte est ouverte, au format portrait (4 au maximum).',
              type: 'array',
              of: [imageMember()],
              validation: (rule) => rule.max(4),
            }),
          ],
          preview: { select: { title: 'title', subtitle: 'kind', media: 'image' } },
        }),
      ],
      validation: (rule) => rule.required().min(1).max(6),
    }),
    formatField(),
    toneField('blanc'),
  ],
  preview: {
    select: { title: 'title', tone: 'tone' },
    prepare: ({ title, tone }) => ({
      title: title || 'Angles sans titre',
      subtitle: ['Angles éditoriaux', toneTitle(tone)].filter(Boolean).join(' · '),
    }),
  },
});
