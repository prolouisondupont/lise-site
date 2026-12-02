import type { SchemaTypeDefinition } from 'sanity';
import { page } from './documents/page';
import { settings } from './documents/settings';
import { frise } from './objects/frise';
import { heroPage } from './objects/hero-page';
import { seo } from './objects/seo';

export const schemaTypes: SchemaTypeDefinition[] = [settings, page, heroPage, frise, seo];

/** Types dont les documents sont fixes : ni création, ni suppression, ni duplication. */
export const FIXED_DOCUMENT_TYPES = new Set(['settings', 'page']);
