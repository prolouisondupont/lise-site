import type { APIRoute } from 'astro';
import { createClient } from '@supabase/supabase-js';
import { SUPABASE_SERVICE_ROLE_KEY, SUPABASE_URL, VISITS_TRACKING_ENABLED } from 'astro:env/server';
import { isPageSlug } from '../../lib/routes';

// Enregistre une consultation dans Supabase (table `visits`, cf. supabase/migrations).
// PAS ENCORE ACTIVÉ : aucun script client n'appelle cet endpoint, et il ne fait rien
// tant que VISITS_TRACKING_ENABLED n'est pas à true.
//
// Appel prévu côté client :
//   fetch('/api/visit', { method: 'POST', headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({ version: 'default', page: 'accueil', referrer: document.referrer }),
//     keepalive: true })

export const prerender = false;

const VERSION_SLUG = /^[a-z0-9-]{1,64}$/;

function noContent() {
  return new Response(null, { status: 204 });
}

function referrerHost(value: unknown, ownHost: string): string | null {
  if (typeof value !== 'string' || value === '') return null;
  try {
    const host = new URL(value).hostname;
    // On ne garde que le domaine d'origine, et rien pour la navigation interne.
    return host && host !== ownHost ? host.slice(0, 255) : null;
  } catch {
    return null;
  }
}

async function sha256Hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

export const POST: APIRoute = async ({ request, url }) => {
  if (!VISITS_TRACKING_ENABLED || !SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    return noContent();
  }

  // Requêtes du site lui-même uniquement.
  const origin = request.headers.get('origin');
  if (origin && origin !== url.origin) {
    return new Response(null, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new Response(null, { status: 400 });
  }

  const { version, page, referrer } = (body ?? {}) as Record<string, unknown>;
  const versionSlug = version === undefined ? 'default' : version;

  if (typeof versionSlug !== 'string' || !VERSION_SLUG.test(versionSlug) || !isPageSlug(page)) {
    return new Response(null, { status: 400 });
  }

  const userAgent = request.headers.get('user-agent');

  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { error } = await supabase.from('visits').insert({
    version_slug: versionSlug,
    page,
    referrer: referrerHost(referrer, url.hostname),
    user_agent_hash: userAgent ? await sha256Hex(userAgent) : null,
  });

  if (error) {
    console.error('[visits] insertion impossible :', error.message);
  }

  // Toujours 204 : le suivi ne doit jamais gêner la navigation.
  return noContent();
};
