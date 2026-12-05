import { defineArrayMember, defineField, defineType } from 'sanity';
import { StackCompactIcon } from '@sanity/icons/StackCompact';
import { ImagesIcon } from '@sanity/icons/Images';
import { formatField, introField, postField, toneField, toneTitle } from '../shared';

/** Angles éditoriaux : des onglets, la publication choisie dans un téléphone, et une fiche format. */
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
    defineField({
      name: 'tag',
      title: 'Étiquette',
      description: 'Petit cartouche violet à côté du titre : « Proposition de contenu ». Vide : rien.',
      type: 'string',
      validation: (rule) => rule.max(28),
    }),
    introField(),
    defineField({
      name: 'angles',
      title: 'Angles',
      description: 'Le premier est choisi à l’arrivée. Glisser-déposer pour changer l’ordre.',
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
            postField('Publication', 'Affichée dans le téléphone quand l’angle est choisi.'),
          ],
          preview: { select: { title: 'title', subtitle: 'kind', media: 'post.visuals.0' } },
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
