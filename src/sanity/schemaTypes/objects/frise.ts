import { defineArrayMember, defineField, defineType } from 'sanity';
import { ClockIcon } from '@sanity/icons/Clock';
import { TimelineIcon } from '@sanity/icons/Timeline';
import { toneField } from '../shared';

/** Frise : un titre et des étapes (âge, sous-titre, récit, photos) reliées par un ruban. */
export const frise = defineType({
  name: 'frise',
  title: 'Frise',
  type: 'object',
  icon: TimelineIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Titre de la section',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'steps',
      title: 'Étapes',
      description: 'Glisser-déposer pour changer l’ordre. La mise en page alterne automatiquement.',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'friseStep',
          title: 'Étape',
          type: 'object',
          icon: ClockIcon,
          fields: [
            defineField({
              name: 'age',
              title: 'Repère',
              description: 'Affiché en très grand : « 12 ans ».',
              type: 'string',
              validation: (rule) => rule.required().max(12),
            }),
            defineField({ name: 'subtitle', title: 'Sous-titre', type: 'string' }),
            defineField({ name: 'text', title: 'Récit', type: 'text', rows: 6 }),
            defineField({
              name: 'photos',
              title: 'Photos',
              description:
                'Une ou deux photos : la première presque carrée, la seconde en paysage. Sans photo, un emplacement vide s’affiche.',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'image',
                  options: { hotspot: true },
                  fields: [
                    defineField({
                      name: 'alt',
                      title: 'Description de la photo',
                      description: 'Lue par les lecteurs d’écran.',
                      type: 'string',
                      validation: (rule) => rule.required().warning('Décrire la photo en quelques mots.'),
                    }),
                  ],
                }),
              ],
              validation: (rule) => rule.max(2),
            }),
            toneField('rose'),
          ],
          preview: {
            select: { title: 'age', subtitle: 'subtitle', media: 'photos.0' },
          },
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: {
    select: { title: 'title' },
    prepare: ({ title }) => ({ title: title || 'Frise sans titre', subtitle: 'Frise' }),
  },
});
