import { defineField, defineType } from 'sanity';
import { StarIcon } from '@sanity/icons/Star';

/** Le spectacle mis en avant dans le plan de communication : sa date fixe le Jour J, les publications suivent. */
export const piece = defineType({
  name: 'piece',
  title: 'Spectacle mis en avant',
  type: 'document',
  icon: StarIcon,
  fields: [
    defineField({ name: 'title', title: 'Nom', description: '« Jeune ballet du CNSMD de Lyon »', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'shortTitle', title: 'Nom court', description: 'Pastille du Jour J : « Jeune ballet ».', type: 'string' }),
    defineField({ name: 'calendarLabel', title: 'Mot dans la case du Jour J', description: '« Ballet »', type: 'string', validation: (rule) => rule.max(10) }),
    defineField({ name: 'venue', title: 'Lieu', description: '« CCNT »', type: 'string' }),
    defineField({ name: 'note', title: 'Précision', description: '« date fictive »', type: 'string' }),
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
