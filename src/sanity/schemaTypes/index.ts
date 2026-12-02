import type { SchemaTypeDefinition } from 'sanity';
import { format } from './documents/format';
import { page } from './documents/page';
import { settings } from './documents/settings';
import { capsule } from './objects/capsule';
import { frise } from './objects/frise';
import { heroPage } from './objects/hero-page';
import { onglets } from './objects/onglets';
import { seo } from './objects/seo';

export const schemaTypes: SchemaTypeDefinition[] = [settings, page, format, heroPage, frise, capsule, onglets, seo];

/** Types dont les documents sont fixes : ni création, ni suppression, ni duplication. */
export const FIXED_DOCUMENT_TYPES = new Set(['settings', 'page']);
