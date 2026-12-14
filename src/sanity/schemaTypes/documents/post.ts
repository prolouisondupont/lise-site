import { defineArrayMember, defineField, defineType } from 'sanity';
import { ImageIcon } from '@sanity/icons/Image';
import { formatField, imageMember } from '../shared';

export const POST_KINDS = [
  { title: 'Post', value: 'post' },
  { title: 'Carrousel', value: 'carrousel' },
  { title: 'Reel', value: 'reel' },
  { title: 'Story', value: 'story' },
  { title: 'Page web', value: 'web' },
] as const;

/** Publication simulée : une seule source pour le téléphone, les carrousels et (plus tard) le calendrier. */
export const post = defineType({
  name: 'post',
  title: 'Publication',
  type: 'document',
  icon: ImageIcon,
  groups: [
    { name: 'visuel', title: 'Visuel', default: true },
    { name: 'legende', title: 'Légende' },
    { name: 'plan', title: 'Plan de communication' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Nom de la publication',
      description: 'Pour s’y retrouver dans le Studio (non affiché sur le site).',
      type: 'string',
      group: 'visuel',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'kind',
      title: 'Type',
      type: 'string',
      group: 'visuel',
      options: { list: [...POST_KINDS], layout: 'radio', direction: 'horizontal' },
      initialValue: 'post',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'visuals',
      title: 'Visuels',
      description:
        'Format portrait 4:5 (1080 × 1350 px conseillé). Plusieurs visuels = un carrousel à faire glisser. Sans visuel : visuel typographique sur fond violet (plan de communication).',
      type: 'array',
      group: 'visuel',
      of: [imageMember()],
      validation: (rule) => rule.max(10),
    }),
    defineField({
      name: 'video',
      title: 'Vidéo (Reel)',
      description:
        'MP4 court qui tourne en boucle dans le téléphone, lancé sans le son (640 px de large, quelques Mo au plus). Le premier visuel sert d’image d’attente.',
      type: 'file',
      group: 'visuel',
      options: { accept: 'video/mp4' },
    }),
    defineField({
      name: 'videoSound',
      title: 'Proposer le son',
      description: 'Ajoute le bouton « Activer le son » sur le Reel. À laisser décoché si la bande-son n’apporte rien.',
      type: 'boolean',
      group: 'visuel',
      initialValue: false,
      hidden: ({ document }) => !document?.video,
    }),
    defineField({
      name: 'label',
      title: 'Étiquette',
      description: 'Bandeau rouge sur le premier visuel : « À la rencontre de ». Pour un Reel : la phrase en sous-titre.',
      type: 'string',
      group: 'visuel',
      validation: (rule) => rule.max(40),
    }),
    defineField({
      name: 'headline',
      title: 'Titre sur le visuel',
      type: 'string',
      group: 'visuel',
      validation: (rule) => rule.max(24),
    }),
    defineField({
      name: 'subline',
      title: 'Sous-titre sur le visuel',
      type: 'string',
      group: 'visuel',
      validation: (rule) => rule.max(80),
    }),
    defineField({
      name: 'credit',
      title: 'Crédit photo',
      description: 'Affiché en petit sur le visuel : « ©Julien Reyes ».',
      type: 'string',
      group: 'visuel',
    }),
    defineField({ name: 'captionTitle', title: 'Première ligne de la légende', type: 'string', group: 'legende' }),
    defineField({
      name: 'caption',
      title: 'Légende',
      description: 'Retours à la ligne conservés. Entourer des mots d’astérisques pour l’italique : *Je repars avec*.',
      type: 'text',
      rows: 5,
      group: 'legende',
    }),
    defineField({
      name: 'hashtags',
      title: 'Hashtags',
      type: 'array',
      group: 'legende',
      of: [defineArrayMember({ type: 'string' })],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'likes',
      title: 'Nombre de « J’aime » (fictif)',
      type: 'number',
      group: 'legende',
      validation: (rule) => rule.integer().min(0),
    }),
    defineField({
      name: 'dayOffset',
      title: 'Jour par rapport à la représentation',
      description: '-21 = trois semaines avant le Jour J, 0 = le Jour J, 2 = deux jours après.',
      type: 'number',
      group: 'plan',
      validation: (rule) => rule.integer(),
    }),
    defineField({
      name: 'planImage',
      title: 'Image dans le plan de communication',
      description:
        'Facultatif : remplace le premier visuel dans l’aperçu du calendrier seulement (le téléphone garde ses visuels). Cadrage paysage.',
      type: 'image',
      group: 'plan',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Description de l’image',
          description: 'Lue par les lecteurs d’écran.',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'time',
      title: 'Heure de publication',
      description: '« 18h »',
      type: 'string',
      group: 'plan',
    }),
    defineField({
      name: 'heading',
      title: 'Titre dans le plan',
      description: '« 1 mot pour entrer dans l’œuvre ». Vide : le titre sur le visuel.',
      type: 'string',
      group: 'plan',
    }),
    defineField({
      name: 'summary',
      title: 'Description dans le plan',
      description: 'Vide : le concept de la fiche format.',
      type: 'text',
      rows: 3,
      group: 'plan',
    }),
    defineField({
      name: 'channel',
      title: 'Canal',
      description: 'Vide : la publication de la fiche format.',
      type: 'string',
      group: 'plan',
    }),
    defineField({
      name: 'goal',
      title: 'Objectif',
      description: 'Vide : l’objectif de la fiche format.',
      type: 'string',
      group: 'plan',
    }),
    formatField('plan'),
  ],
  preview: {
    select: { title: 'title', kind: 'kind', media: 'visuals.0' },
    prepare: ({ title, kind, media }) => ({
      title: title || 'Publication sans nom',
      subtitle: POST_KINDS.find((k) => k.value === kind)?.title,
      media,
    }),
  },
});
