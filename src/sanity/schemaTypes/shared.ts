import { defineArrayMember, defineField } from 'sanity';

/** Fonds de section (composant Backdrop) — Style Guide v2 « Rythme des fonds ». */
export const TONES = [
  { title: 'Tension — rose pâle', value: 'rose' },
  { title: 'Tension — lilas', value: 'lilas' },
  { title: 'Relâchement — blanc', value: 'blanc' },
  { title: 'Pause — crème', value: 'creme' },
] as const;

export const toneField = (initialValue: (typeof TONES)[number]['value']) =>
  defineField({
    name: 'tone',
    title: 'Fond',
    description: 'Éviter deux fonds identiques à la suite : c’est le changement de couleur qui crée le mouvement.',
    type: 'string',
    options: { list: [...TONES], layout: 'radio' },
    initialValue,
  });

export const toneTitle = (value: unknown) => TONES.find((tone) => tone.value === value)?.title;

/** Image avec sa description pour les lecteurs d’écran. */
export const imageWithAlt = {
  type: 'image',
  options: { hotspot: true },
  fields: [
    defineField({
      name: 'alt',
      title: 'Description de l’image',
      description: 'Lue par les lecteurs d’écran.',
      type: 'string',
      validation: (rule) => rule.required().warning('Décrire l’image en quelques mots.'),
    }),
  ],
} as const;

export const imageMember = () =>
  defineArrayMember({
    type: 'image',
    options: { hotspot: true },
    fields: [...imageWithAlt.fields],
  });

/** Présentation d'une section : paragraphes, gras, italique, liste à puces. */
export const introField = () =>
  defineField({
    name: 'intro',
    title: 'Présentation',
    description: 'Gras, italique et liste à puces possibles ; Entrée pour un nouveau paragraphe.',
    type: 'array',
    of: [
      defineArrayMember({
        type: 'block',
        styles: [{ title: 'Paragraphe', value: 'normal' }],
        lists: [{ title: 'Liste à puces', value: 'bullet' }],
        marks: {
          decorators: [
            { title: 'Gras', value: 'strong' },
            { title: 'Italique', value: 'em' },
          ],
          annotations: [
            {
              name: 'internalLink',
              title: 'Lien vers une page',
              type: 'object',
              fields: [
                defineField({ name: 'page', title: 'Page', type: 'reference', to: [{ type: 'page' }], validation: (rule) => rule.required() }),
                defineField({
                  name: 'tooltip',
                  title: 'Infobulle',
                  description: 'Apparaît au survol du lien, ex. « Découvrir le plan de communication → ». Vide : « Voir la page … ».',
                  type: 'string',
                  validation: (rule) => rule.max(60),
                }),
              ],
            },
          ],
        },
      }),
    ],
  });

export const postField = (title: string, description: string, name = 'post') =>
  defineField({ name, title, description, type: 'reference', to: [{ type: 'post' }] });

export const formatField = (group?: string) =>
  defineField({
    name: 'format',
    ...(group ? { group } : {}),
    title: 'Fiche format',
    description: 'Affichée à droite de la section. Les fiches se modifient dans « Fiches format ».',
    type: 'reference',
    to: [{ type: 'format' }],
  });
