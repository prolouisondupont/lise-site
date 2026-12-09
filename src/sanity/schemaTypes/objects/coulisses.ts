import { defineArrayMember, defineField, defineType } from 'sanity';
import { DesktopIcon } from '@sanity/icons/Desktop';
import { EyeOpenIcon } from '@sanity/icons/EyeOpen';
import { formatField, imageWithAlt, introField, postField, toneField, toneTitle, TONES } from '../shared';

/** Coulisses : une bascule entre deux regards, chacun avec sa page web et son carrousel. */
export const coulisses = defineType({
  name: 'coulisses',
  title: 'Coulisses',
  type: 'object',
  icon: DesktopIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Titre de la section',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    introField(),
    defineField({
      name: 'regards',
      title: 'Regards',
      description: 'Les choix de la bascule. Le premier est affiché à l’arrivée.',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'regard',
          title: 'Regard',
          type: 'object',
          icon: EyeOpenIcon,
          fields: [
            defineField({
              name: 'label',
              title: 'Nom dans la bascule',
              type: 'string',
              validation: (rule) => rule.required().max(24),
            }),
            defineField({ name: 'url', title: 'Barre d’adresse de la page web', type: 'string' }),
            defineField({ name: 'kicker', title: 'Surtitre de la page web', type: 'string' }),
            defineField({
              name: 'pageTitle',
              title: 'Titre de la page web',
              type: 'string',
              validation: (rule) => rule.required().max(80),
            }),
            defineField({ name: 'image', title: 'Grande photo', ...imageWithAlt, fields: [...imageWithAlt.fields] }),
            defineField({
              name: 'image2',
              title: 'Petite photo',
              ...imageWithAlt,
              fields: [
                ...imageWithAlt.fields,
                defineField({ name: 'caption', title: 'Légende ou crédit (facultatif)', description: 'Ex. « ©Jackie Kopcsak ».', type: 'string' }),
              ],
            }),
            defineField({ name: 'note', title: 'Note (encart rose)', type: 'string' }),
            defineField({ name: 'text', title: 'Texte de la page web', type: 'text', rows: 3 }),
            postField('Carrousel Instagram', 'Posé sur la page web. Plusieurs visuels : il se fait glisser.'),
          ],
          preview: { select: { title: 'label', subtitle: 'pageTitle', media: 'image' } },
        }),
      ],
      validation: (rule) => rule.required().min(1).max(3),
    }),
    formatField(),
    toneField('blanc'),
    defineField({
      name: 'toneEnd',
      title: 'Fond du bas',
      description: 'Couleur qui arrive à mi-hauteur de la page web. Vide : le fond ne change pas.',
      type: 'string',
      options: { list: [...TONES], layout: 'radio' },
      initialValue: 'creme',
    }),
  ],
  preview: {
    select: { title: 'title', tone: 'tone' },
    prepare: ({ title, tone }) => ({
      title: title || 'Coulisses sans titre',
      subtitle: ['Coulisses', toneTitle(tone)].filter(Boolean).join(' · '),
    }),
  },
});
