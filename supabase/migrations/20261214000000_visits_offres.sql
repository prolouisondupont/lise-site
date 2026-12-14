-- Offres sur sous-domaines (CLAUDE.md §10) : version_slug = slug de l'offre, lu dans le nom de domaine
-- (ccnt.liseoudda.com → « ccnt »), et suivi des six pages du site.

alter table public.visits drop constraint if exists visits_page_check;
alter table public.visits add constraint visits_page_check
  check (page in ('accueil', 'danser', 'regarder', 'raconter', 'plan-de-communication', 'a-propos'));

-- Plus de valeur par défaut : l'endpoint fournit toujours l'offre.
alter table public.visits alter column version_slug drop default;

comment on column public.visits.version_slug is
  'Slug de l''offre (document « Offre » dans Sanity), lu dans le sous-domaine : ccnt.liseoudda.com → ccnt.';
