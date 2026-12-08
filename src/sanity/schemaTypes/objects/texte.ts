import { defineField, defineType } from 'sanity';
import { TextIcon } from '@sanity/icons/Text';
import { introField, toneField, toneTitle } from '../shared';

/** Texte : surtitre, titre, texte riche et, au besoin, une carte CV avec téléchargement du PDF. */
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
      name: 'cv',
      title: 'Carte CV',
      description: 'Facultatif. Sans PDF, le bouton de téléchargement n’apparaît pas.',
      type: 'object',
      options: { collapsible: true, collapsed: false },
      fields: [
        defineField({ name: 'title', title: 'Titre de la carte', type: 'string', initialValue: 'Mon CV' }),
        defineField({
          name: 'image',
          title: 'Aperçu du CV',
          description: 'Image de la première page (portrait).',
          type: 'image',
          fields: [defineField({ name: 'alt', title: 'Description', type: 'string' })],
        }),
        defineField({ name: 'file', title: 'CV (PDF)', type: 'file', options: { accept: 'application/pdf' } }),
        defineField({
          name: 'buttonLabel',
          title: 'Texte du bouton',
          type: 'string',
          initialValue: 'Télécharger le CV (PDF)',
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
