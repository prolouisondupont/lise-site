import { defineArrayMember, defineField, defineType } from 'sanity';
import { CommentIcon } from '@sanity/icons/Comment';
import { formatField, introField, toneField, toneTitle } from '../shared';

/** Capsule : un titre, une présentation, des cartes questions et une fiche format. */
export const capsule = defineType({
  name: 'capsule',
  title: 'Capsule',
  type: 'object',
  icon: CommentIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Titre de la section',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tag',
      title: 'Étiquette',
      description: 'Petit cartouche violet à côté du titre : « Proposition de contenu ». Vide : rien.',
      type: 'string',
      validation: (rule) => rule.max(28),
    }),
    introField(),
    defineField({
      name: 'questions',
      title: 'Questions',
      description:
        'Une carte par question. Glisser-déposer pour changer l’ordre. Au-delà de 32 caractères, la carte s’élargit.',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      validation: (rule) => rule.max(6),
    }),
    formatField(),
    toneField('creme'),
  ],
  preview: {
    select: { title: 'title', tone: 'tone' },
    prepare: ({ title, tone }) => ({
      title: title || 'Capsule sans titre',
      subtitle: ['Capsule', toneTitle(tone)].filter(Boolean).join(' · '),
    }),
  },
});
