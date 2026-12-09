import { defineField, defineType } from 'sanity';
import { ClipboardIcon } from '@sanity/icons/Clipboard';

/** Fiche format : une idée de format de communication, reliée à une section (et plus tard à des posts). */
export const format = defineType({
  name: 'format',
  title: 'Fiche format',
  type: 'document',
  icon: ClipboardIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Nom de la fiche',
      description: 'Pour s’y retrouver dans le Studio (non affiché sur le site).',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'concept', title: 'Concept', type: 'text', rows: 3 }),
    defineField({ name: 'objectif', title: 'Objectif', type: 'text', rows: 3 }),
    defineField({ name: 'publication', title: 'Publication', type: 'text', rows: 2 }),
    defineField({ name: 'realisation', title: 'Réalisation', type: 'text', rows: 3 }),
    defineField({ name: 'declinaison', title: 'Déclinaison', type: 'text', rows: 3 }),
    defineField({
      name: 'note',
      title: 'Mention sous la fiche',
      description: 'Petite note en italique sous la carte, par exemple : *Autorisation droit à l’image requise.',
      type: 'string',
    }),
  ],
  preview: { select: { title: 'title', subtitle: 'concept' } },
});
