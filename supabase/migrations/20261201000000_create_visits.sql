-- Suivi des consultations par version du site (cf. CLAUDE.md §7).
-- Aucune donnée personnelle : pas d'IP, pas de cookie, user agent haché (SHA-256),
-- referrer réduit au nom de domaine.

create table if not exists public.visits (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  version_slug text not null default 'default'
    check (version_slug ~ '^[a-z0-9-]{1,64}$'),
  page text not null
    check (page in ('accueil', 'danser', 'regarder', 'raconter')),
  referrer text
    check (referrer is null or char_length(referrer) <= 255),
  user_agent_hash text
    check (user_agent_hash is null or user_agent_hash ~ '^[0-9a-f]{64}$')
);

comment on table public.visits is
  'Consultations du site par version. Écriture uniquement côté serveur (clé service role / secret key).';

create index if not exists visits_version_slug_created_at_idx
  on public.visits (version_slug, created_at desc);

-- RLS activé sans aucune policy : ni lecture ni écriture pour anon / authenticated.
-- Seule la clé serveur (qui contourne la RLS) peut insérer, depuis l'endpoint Astro.
alter table public.visits enable row level security;

revoke all on table public.visits from anon, authenticated;
