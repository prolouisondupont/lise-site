import type { ClientPerspective, QueryParams } from '@sanity/client';
import { sanityClient } from 'sanity:client';
import { SANITY_API_READ_TOKEN } from 'astro:env/server';

// D'après le guide Sanity « Visual Editing with Astro ».
// - Sans cookie : contenu publié, sans stega ni token (build statique, visiteurs).
// - Avec cookie (routes /preview en SSR) : brouillons + stega + Content Source Maps.

function parsePerspective(raw: string | undefined): ClientPerspective | undefined {
  if (!raw) return undefined;
  const decoded = decodeURIComponent(raw);
  if (decoded.startsWith('[')) {
    try {
      return JSON.parse(decoded) as ClientPerspective;
    } catch {
      return undefined;
    }
  }
  return decoded as ClientPerspective;
}

export async function loadQuery<QueryResponse>({
  query,
  params,
  perspectiveCookie,
}: {
  query: string;
  params?: QueryParams;
  perspectiveCookie?: string | undefined;
}) {
  const draftMode = Boolean(perspectiveCookie);
  const token = SANITY_API_READ_TOKEN;

  if (draftMode && !token) {
    throw new Error('La variable SANITY_API_READ_TOKEN est requise pour la prévisualisation (Visual Editing).');
  }

  const perspective: ClientPerspective = draftMode ? (parsePerspective(perspectiveCookie) ?? 'drafts') : 'published';

  const { result, resultSourceMap } = await sanityClient.fetch<QueryResponse>(query, params ?? {}, {
    filterResponse: false,
    perspective,
    resultSourceMap: draftMode ? 'withKeyArraySelector' : false,
    stega: draftMode,
    ...(draftMode ? { token } : {}),
  });

  return { data: result, sourceMap: resultSourceMap, perspective, draftMode };
}
