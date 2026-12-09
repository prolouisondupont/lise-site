import { defineArrayMember, defineField, defineType } from 'sanity';
import { CogIcon } from '@sanity/icons/Cog';
import { LinkIcon } from '@sanity/icons/Link';

export const settings = defineType({
  name: 'settings',
  title: 'Réglages du site',
  type: 'document',
  icon: CogIcon,
  groups: [
    { name: 'general', title: 'Général', default: true },
    { name: 'navigation', title: 'Navigation' },
    { name: 'contact', title: 'Coordonnées' },
    { name: 'seo', title: 'Référencement' },
  ],
  fields: [
    defineField({
      name: 'siteName',
      title: 'Nom du site',
      description: 'Utilisé dans l’onglet du navigateur et les partages.',
      type: 'string',
      group: 'general',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'cv',
      title: 'CV (PDF)',
      description: 'Bouton « Télécharger le CV » du pied de page.',
      type: 'file',
      group: 'general',
      options: { accept: 'application/pdf' },
    }),
    defineField({
      name: 'nav',
      title: 'Menu de navigation',
      description: 'Glisser-déposer pour changer l’ordre des liens.',
      type: 'array',
      group: 'navigation',
      of: [
        defineArrayMember({
          name: 'navItem',
          title: 'Lien',
          type: 'object',
          icon: LinkIcon,
          fields: [
            defineField({
              name: 'label',
              title: 'Libellé',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'page',
              title: 'Page',
              type: 'reference',
              to: [{ type: 'page' }],
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: 'label', subtitle: 'page.title' },
            prepare: ({ title, subtitle }) => ({
              title: title || 'Lien sans libellé',
              subtitle: subtitle ? `→ ${subtitle}` : 'Aucune page choisie',
            }),
          },
        }),
      ],
      validation: (rule) => rule.max(5),
    }),
    defineField({
      name: 'contact',
      title: 'Coordonnées',
      type: 'object',
      group: 'contact',
      fields: [
        defineField({
          name: 'email',
          title: 'E-mail',
          type: 'string',
          validation: (rule) => rule.email().error('Adresse e-mail invalide.'),
        }),
        defineField({ name: 'phone', title: 'Téléphone', type: 'string' }),
        defineField({
          name: 'linkedin',
          title: 'LinkedIn',
          type: 'url',
          validation: (rule) => rule.uri({ scheme: ['https'] }),
        }),
        defineField({
          name: 'instagram',
          title: 'Instagram',
          type: 'url',
          validation: (rule) => rule.uri({ scheme: ['https'] }),
        }),
      ],
    }),
    defineField({
      name: 'seo',
      title: 'Référencement par défaut',
      description: 'Utilisé pour toutes les pages qui n’ont pas leurs propres réglages.',
      type: 'seo',
      group: 'seo',
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Réglages du site' }),
  },
});
