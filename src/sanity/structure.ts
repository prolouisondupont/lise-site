import type { StructureResolver } from 'sanity/structure';
import { CogIcon } from '@sanity/icons/Cog';
import { DocumentIcon } from '@sanity/icons/Document';
import { ClipboardIcon } from '@sanity/icons/Clipboard';
import { ImagesIcon } from '@sanity/icons/Images';
import { DocumentsIcon } from '@sanity/icons/Documents';
import { EarthGlobeIcon } from '@sanity/icons/EarthGlobe';
import { PAGES } from '../lib/routes';

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Contenu')
    .items([
      S.listItem()
        .title('Pages')
        .id('pages')
        .icon(DocumentsIcon)
        .child(
          S.list()
            .title('Pages')
            .items(
              PAGES.map((page) =>
                S.listItem()
                  .title(page.title)
                  .id(page.id)
                  .icon(DocumentIcon)
                  .child(S.document().schemaType('page').documentId(page.id).title(page.title)),
              ),
            ),
        ),
      S.documentTypeListItem('piece').title('Spectacle mis en avant'),
      S.documentTypeListItem('post').title('Publications').icon(ImagesIcon),
      S.documentTypeListItem('format').title('Fiches format').icon(ClipboardIcon),
      S.divider(),
      S.documentTypeListItem('version').title('Offres (sous-domaines)').icon(EarthGlobeIcon),
      S.listItem()
        .title('Réglages du site')
        .id('settings')
        .icon(CogIcon)
        .child(S.document().schemaType('settings').documentId('settings').title('Réglages du site')),
    ]);
