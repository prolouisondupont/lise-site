import { defineArrayMember, defineField, defineType } from 'sanity';
import { ImagesIcon } from '@sanity/icons/Images';
import { DocumentIcon } from '@sanity/icons/Document';
import { formatField, introField, toneField, toneTitle } from '../shared';

export const SLIDE_TONES = [
  { title: 'Dégradé Aube', value: 'aube' },
  { title: 'Rose pâle', value: 'rose' },
  { title: 'Crème', value: 'creme' },
  { title: 'Lilas', value: 'lilas' },
] as const;

/** Carrousel : un texte et une pile de visuels à faire glisser (« Histoires de danse »). */
export const carrousel = defineType({
  name: 'carrousel',
  title: 'Carrousel',
  type: 'object',
  icon: ImagesIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Titre de la section',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    introField(),
    defineField({
      name: 'slides',
      title: 'Visuels',
      description: 'La pile du carrousel, du premier au dernier. Glisser-déposer pour changer l’ordre.',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'slide',
          title: 'Visuel',
          type: 'object',
          icon: DocumentIcon,
          fields: [
            defineField({
              name: 'tone',
              title: 'Fond',
              type: 'string',
              options: { list: [...SLIDE_TONES], layout: 'radio', direction: 'horizontal' },
              initialValue: 'rose',
            }),
            defineField({ name: 'kicker', title: 'Surtitre', description: '« Histoires de danse #1 »', type: 'string' }),
            defineField({ name: 'title', title: 'Titre', type: 'string', validation: (rule) => rule.max(40) }),
            defineField({
              name: 'titleSize',
              title: 'Taille du titre',
              type: 'string',
              options: {
                list: [
                  { title: 'Très grand (« Le plié », « 1661 »)', value: 'grand' },
                  { title: 'Moyen', value: 'moyen' },
                ],
                layout: 'radio',
              },
              initialValue: 'grand',
            }),
            defineField({ name: 'accent', title: 'Titre en violet', type: 'boolean', initialValue: false }),
            defineField({
              name: 'image',
              title: 'Illustration',
              description: 'Dessin ou pictogramme centré (SVG ou PNG transparent).',
              type: 'image',
              fields: [defineField({ name: 'alt', title: 'Description', type: 'string' })],
            }),
            defineField({ name: 'text', title: 'Texte', type: 'text', rows: 3 }),
            defineField({ name: 'footer', title: 'Pied de visuel', description: '« Glissez → »', type: 'string' }),
          ],
          preview: {
            select: { title: 'title', subtitle: 'text', media: 'image' },
            prepare: ({ title, subtitle, media }) => ({ title: title || 'Visuel', subtitle, media }),
          },
        }),
      ],
      validation: (rule) => rule.required().min(1).max(10),
    }),
    defineField({ ...formatField(), description: 'Non affichée ici ; sert au bouton « Voir le format » du plan de communication.' }),
    toneField('blanc'),
  ],
  preview: {
    select: { title: 'title', tone: 'tone' },
    prepare: ({ title, tone }) => ({
      title: title || 'Carrousel sans titre',
      subtitle: ['Carrousel', toneTitle(tone)].filter(Boolean).join(' · '),
    }),
  },
});
