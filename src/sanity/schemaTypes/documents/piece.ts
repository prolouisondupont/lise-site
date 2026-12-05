import { defineField, defineType } from 'sanity';
import { StarIcon } from '@sanity/icons/Star';

/** La pièce fictive qui sert de fil rouge (« MUE ») : sa date fixe le Jour J du plan de communication. */
export const piece = defineType({
  name: 'piece',
  title: 'Pièce',
  type: 'document',
  icon: StarIcon,
  fields: [
    defineField({ name: 'title', title: 'Nom', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'date',
      title: 'Date de la représentation (Jour J)',
      type: 'date',
      options: { dateFormat: 'DD/MM/YYYY' },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'time', title: 'Heure', description: '« 20h »', type: 'string' }),
    defineField({ name: 'choreographer', title: 'Chorégraphe', type: 'string' }),
  ],
  preview: { select: { title: 'title', subtitle: 'date' } },
});
