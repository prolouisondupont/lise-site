import { defineField, defineType } from 'sanity';
import { SearchIcon } from '@sanity/icons/Search';

export const seo = defineType({
  name: 'seo',
  title: 'Référencement (SEO)',
  type: 'object',
  icon: SearchIcon,
  options: { collapsible: true, collapsed: false },
  fields: [
    defineField({
      name: 'title',
      title: 'Titre affiché dans Google et l’onglet du navigateur',
      type: 'string',
      validation: (rule) => rule.max(60).warning('Au-delà de 60 caractères, Google coupe le titre.'),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      description: 'Une ou deux phrases qui résument la page (aperçu dans Google et sur les réseaux).',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.max(160).warning('Au-delà de 160 caractères, la description est coupée.'),
    }),
    defineField({
      name: 'image',
      title: 'Image de partage',
      description: 'Image affichée quand le lien est partagé (format conseillé : 1200 × 630 px).',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Texte alternatif',
          type: 'string',
        }),
      ],
    }),
  ],
});
