import { defineArrayMember, defineField, defineType } from 'sanity';
import { CalendarIcon } from '@sanity/icons/Calendar';
import { introField, toneField, toneTitle } from '../shared';

/** Plan de communication : un mois de calendrier autour du Jour J, chaque publication s'ouvre en aperçu. */
export const planDeCom = defineType({
  name: 'planDeCom',
  title: 'Plan de communication',
  type: 'object',
  icon: CalendarIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Titre de la section',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    introField(),
    defineField({
      name: 'piece',
      title: 'Pièce',
      description: 'Sa date est le Jour J : les publications se placent par rapport à elle (J-14, J+1…).',
      type: 'reference',
      to: [{ type: 'piece' }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'posts',
      title: 'Publications',
      description:
        'Chacune se place au jour indiqué dans son champ « Jour par rapport à la représentation ». Deux publications le même jour : deux onglets.',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'post' }] })],
      validation: (rule) => rule.required().min(1),
    }),
    toneField('creme'),
  ],
  preview: {
    select: { title: 'title', tone: 'tone' },
    prepare: ({ title, tone }) => ({
      title: title || 'Plan de communication',
      subtitle: ['Plan de communication', toneTitle(tone)].filter(Boolean).join(' · '),
    }),
  },
});
