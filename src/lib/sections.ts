// Types partagés par les sections, tirés de la requête de page, et tons des fonds.
import { stegaClean } from '@sanity/client/stega';
import type { PAGE_VIEW_QUERY_RESULT } from '../../sanity.types';
import type { Tone } from '../components/Backdrop.astro';

export type Section = NonNullable<NonNullable<PAGE_VIEW_QUERY_RESULT['page']>['sections']>[number];
export type SectionOf<T extends Section['_type']> = Extract<Section, { _type: T }>;

type Angle = NonNullable<SectionOf<'onglets'>['angles']>[number];
export type PostData = NonNullable<Angle['post']>;
export type SanityImage = NonNullable<PostData['visuals']>[number];
export type Format = NonNullable<SectionOf<'capsule'>['format']>;

/** Fonds de la frise quand ils ne sont pas choisis. */
export const FRISE_TONES: Tone[] = ['rose', 'rose', 'blanc'];

const clean = (value: string | null | undefined, fallback: Tone) => (stegaClean(value) as Tone | null) || fallback;

/** Fond du haut et du bas d'une section (le bas sert à la suivante : même fond = pas de bord granuleux). */
export function sectionTones(section: Section): { start: Tone; end: Tone } {
  switch (section._type) {
    case 'frise': {
      const tones = (section.steps ?? []).map((step, index) => clean(step.tone, FRISE_TONES[index % 3]!));
      return { start: tones[0] ?? 'rose', end: tones.at(-1) ?? 'rose' };
    }
    case 'capsule': {
      const tone = clean(section.tone, 'creme');
      return { start: tone, end: clean(section.toneEnd, tone) };
    }
    case 'onglets': {
      const tone = clean(section.tone, 'blanc');
      return { start: tone, end: tone };
    }
    case 'carrousel': {
      const tone = clean(section.tone, 'blanc');
      return { start: tone, end: tone };
    }
    case 'texte': {
      const tone = clean(section.tone, 'creme');
      return { start: tone, end: tone };
    }
    case 'planDeCom': {
      const tone = clean(section.tone, 'creme');
      return { start: tone, end: tone };
    }
    case 'coulisses': {
      const start = clean(section.tone, 'blanc');
      return { start, end: clean(section.toneEnd, start) };
    }
  }
}
