import { defineArrayMember, defineField, defineType } from 'sanity';
import { DocumentIcon } from '@sanity/icons/Document';

// Les 4 pages du site sont des documents fixes (page-accueil, page-danser, …) :
// pas de création ni de suppression depuis le Studio (voir sanity.config.ts).
// Les types de sections s’ajoutent au fur et à mesure (tableau `sections`).
export const page = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  icon: DocumentIcon,
  groups: [
    { name: 'content', title: 'Contenu', default: true },
    { name: 'seo', title: 'Référencement' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Titre de la page',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Adresse (slug)',
      description: 'Fixée par le site, non modifiable.',
      type: 'slug',
      group: 'content',
      readOnly: true,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'visible',
      title: 'Page visible sur le site',
      description: 'Décocher pour retirer la page (menu, pied de page, bouton de l’Accueil) sans la supprimer.',
      type: 'boolean',
      group: 'content',
      initialValue: true,
      hidden: ({ document }) => (document?.['slug'] as { current?: string } | undefined)?.current === 'accueil',
    }),
    defineField({
      name: 'hero',
      title: 'En-tête (hero)',
      type: 'heroPage',
      group: 'content',
    }),
    defineField({
      name: 'sections',
      title: 'Sections',
      description: 'Glisser-déposer pour changer l’ordre.',
      type: 'array',
      group: 'content',
      of: [
        defineArrayMember({ type: 'frise' }),
        defineArrayMember({ type: 'capsule' }),
        defineArrayMember({ type: 'onglets' }),
        defineArrayMember({ type: 'coulisses' }),
        defineArrayMember({ type: 'carrousel' }),
        defineArrayMember({ type: 'planDeCom' }),
        defineArrayMember({ type: 'texte' }),
      ],
    }),
    defineField({
      name: 'seo',
      title: 'Référencement de la page',
      description: 'Laisser vide pour reprendre les réglages par défaut du site.',
      type: 'seo',
      group: 'seo',
    }),
  ],
  preview: {
    select: { title: 'title', slug: 'slug.current' },
    prepare: ({ title, slug }) => ({
      title: title || 'Page sans titre',
      subtitle: slug === 'accueil' ? '/' : slug ? `/${slug}` : undefined,
    }),
  },
});
