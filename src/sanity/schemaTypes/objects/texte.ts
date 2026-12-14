import { defineArrayMember, defineField, defineType } from 'sanity';
import { TextIcon } from '@sanity/icons/Text';
import { introField, toneField, toneTitle } from '../shared';

/** Texte : surtitre, titre, texte riche et, au besoin, des documents (CV, lettre de motivation) à voir et à télécharger. */
export const texte = defineType({
  name: 'texte',
  title: 'Texte',
  type: 'object',
  icon: TextIcon,
  fields: [
    defineField({ name: 'kicker', title: 'Surtitre', description: '« Mes stages au CCNT »', type: 'string' }),
    defineField({ name: 'title', title: 'Titre', type: 'string', validation: (rule) => rule.required() }),
    { ...introField(), name: 'body', title: 'Texte' },
    defineField({
      name: 'documents',
      title: 'Documents',
      description: 'Facultatif : CV, lettre de motivation… Chaque carte montre l’aperçu, un bouton « Voir » (le document en grand) et « Télécharger (PDF) ».',
      type: 'array',
      validation: (rule) => rule.max(4),
      of: [
        defineArrayMember({
          name: 'fichier',
          title: 'Document',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Titre',
              description: '« Mon CV », « Ma lettre de motivation ».',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'image',
              title: 'Aperçu',
              description: 'La page en image (PNG, A4 portrait, 1800 px de large environ) : aperçu sur la carte et document en grand.',
              type: 'image',
              validation: (rule) => rule.required(),
              fields: [defineField({ name: 'alt', title: 'Description', description: 'Lue par les lecteurs d’écran.', type: 'string' })],
            }),
            defineField({
              name: 'file',
              title: 'PDF',
              description: 'Le fichier téléchargé, sous son nom d’origine (« Lise-Oudda-CV.pdf »).',
              type: 'file',
              options: { accept: 'application/pdf' },
            }),
          ],
          preview: {
            select: { title: 'title', media: 'image', file: 'file.asset.originalFilename' },
            prepare: ({ title, media, file }) => ({ title, media, subtitle: file || 'Sans PDF' }),
          },
        }),
      ],
    }),
    toneField('creme'),
  ],
  preview: {
    select: { title: 'title', tone: 'tone' },
    prepare: ({ title, tone }) => ({ title: title || 'Texte', subtitle: ['Texte', toneTitle(tone)].filter(Boolean).join(' · ') }),
  },
});
