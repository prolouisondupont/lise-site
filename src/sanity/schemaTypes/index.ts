import type { SchemaTypeDefinition } from 'sanity';
import { format } from './documents/format';
import { page } from './documents/page';
import { piece } from './documents/piece';
import { post } from './documents/post';
import { settings } from './documents/settings';
import { version } from './documents/version';
import { capsule } from './objects/capsule';
import { carrousel } from './objects/carrousel';
import { coulisses } from './objects/coulisses';
import { frise } from './objects/frise';
import { heroPage } from './objects/hero-page';
import { onglets } from './objects/onglets';
import { planDeCom } from './objects/plan-de-com';
import { texte } from './objects/texte';
import { seo } from './objects/seo';

export const schemaTypes: SchemaTypeDefinition[] = [settings, page, format, post, piece, version, heroPage, frise, capsule, onglets, coulisses, carrousel, planDeCom, texte, seo];

/** Types dont les documents sont fixes : ni création, ni suppression, ni duplication. */
export const FIXED_DOCUMENT_TYPES = new Set(['settings', 'page']);
