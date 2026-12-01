import type { APIRoute } from 'astro';
import { validatePreviewUrl } from '@sanity/preview-url-secret';
import { perspectiveCookieName } from '@sanity/preview-url-secret/constants';
import { sanityClient } from 'sanity:client';
import { PUBLIC_SANITY_VISUAL_EDITING_ENABLED, SANITY_API_READ_TOKEN } from 'astro:env/server';

export const prerender = false;

// Appelé par le Presentation Tool (previewMode.enable dans sanity.config.ts).
export const GET: APIRoute = async ({ request, cookies, redirect }) => {
  if (!PUBLIC_SANITY_VISUAL_EDITING_ENABLED) {
    return new Response('Prévisualisation désactivée', { status: 404 });
  }

  if (!SANITY_API_READ_TOKEN) {
    return new Response('Serveur mal configuré : SANITY_API_READ_TOKEN manquant', { status: 500 });
  }

  const clientWithToken = sanityClient.withConfig({ token: SANITY_API_READ_TOKEN });
  const {
    isValid,
    redirectTo = '/preview',
    studioPreviewPerspective,
  } = await validatePreviewUrl(clientWithToken, request.url);

  if (!isValid) {
    return new Response('Secret invalide', { status: 401 });
  }

  // Le Studio est embarqué sur le même domaine, mais on garde l'attribut CHIPS
  // pour le cas d'un Studio servi ailleurs (iframe cross-site, Safari).
  const partitioned =
    request.headers.get('sec-fetch-dest') === 'iframe' && request.headers.get('sec-fetch-site') === 'cross-site';

  cookies.set(perspectiveCookieName, studioPreviewPerspective ?? 'drafts', {
    httpOnly: false,
    sameSite: 'none',
    secure: true,
    path: '/',
    partitioned,
  });

  return redirect(redirectTo, 307);
};
