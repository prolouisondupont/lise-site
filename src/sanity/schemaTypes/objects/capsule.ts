import { defineArrayMember, defineField, defineType } from 'sanity';
import { CommentIcon } from '@sanity/icons/Comment';
import { formatField, imageWithAlt, introField, postField, toneField, toneTitle, TONES } from '../shared';

/** Capsule : un titre, une présentation, des questions ou une œuvre, un Reel et une fiche format. */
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
    defineField({
      name: 'work',
      title: 'Œuvre',
      description: 'Carte d’un spectacle à gauche du téléphone (facultatif).',
      type: 'object',
      options: { collapsible: true, collapsed: false },
      fields: [
        defineField({ name: 'image', title: 'Photo', ...imageWithAlt, fields: [...imageWithAlt.fields] }),
        defineField({ name: 'title', title: 'Titre', type: 'string' }),
        defineField({ name: 'subtitle', title: 'Chorégraphe', type: 'string' }),
        defineField({ name: 'credit', title: 'Crédit photo', type: 'string' }),
      ],
    }),
    postField('Reel', 'Vidéo verticale simulée, affichée dans un téléphone (publication de type Reel).', 'reel'),
    formatField(),
    toneField('creme'),
    defineField({
      name: 'toneEnd',
      title: 'Fond du bas (fiche et Reel)',
      description: 'Vide : un seul fond. Rempli : le haut prend « Fond », la fiche et le Reel passent sur celui-ci.',
      type: 'string',
      options: { list: [...TONES], layout: 'radio' },
    }),
  ],
  preview: {
    select: { title: 'title', tone: 'tone' },
    prepare: ({ title, tone }) => ({
      title: title || 'Capsule sans titre',
      subtitle: ['Capsule', toneTitle(tone)].filter(Boolean).join(' · '),
    }),
  },
});
