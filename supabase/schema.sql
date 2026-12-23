-- Planning famille : schéma Supabase
-- À coller dans Supabase > SQL Editor > New query, puis « Run ».
-- Toutes les tables sont protégées : seul un utilisateur connecté (le compte famille)
-- peut lire ou écrire. Le programme de synchronisation utilise la clé « service_role »,
-- qui contourne ces règles et ne doit JAMAIS être mise dans le site.

create extension if not exists pgcrypto;

-- Réglages de la famille (enfants, activités, tâches récurrentes, corvées)
create table if not exists settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- Une ligne par semaine de planning (l'historique est conservé)
create table if not exists plans (
  week_start date primary key,
  data jsonb not null,
  source text not null default 'auto',      -- 'auto' (régénérée) ou 'claude' / 'manuel' (verrouillée)
  updated_at timestamptz not null default now()
);

-- Cases cochées (partagées entre tous les appareils)
create table if not exists checks (
  id text primary key,
  done boolean not null default true,
  updated_at timestamptz not null default now()
);

-- Devoirs ajoutés à la main depuis la page (hors EcoleDirecte)
create table if not exists extras (
  id uuid primary key default gen_random_uuid(),
  child text not null,
  due date not null,
  subject text,
  text text not null,
  kind text not null default 'dev',          -- dev | app | rev | lec
  created_at timestamptz not null default now()
);

-- Journal des synchronisations (affiché dans la page)
create table if not exists sync_log (
  id bigint generated always as identity primary key,
  ran_at timestamptz not null default now(),
  status text not null,                       -- ok | mfa | error
  message text,
  details jsonb
);

-- Réponses à la question de sécurité EcoleDirecte, saisies depuis la page
create table if not exists mfa_answers (
  question text primary key,
  answer text not null,
  created_at timestamptz not null default now()
);

-- Stockage réservé au programme de synchro (jeton d'appareil EcoleDirecte…)
-- Aucune règle d'accès : invisible pour le site.
create table if not exists private_kv (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- « famille » = utilisateur connecté avec e-mail + mot de passe (jamais une connexion anonyme)
create or replace function public.is_family() returns boolean
language sql stable as $$
  select auth.role() = 'authenticated'
     and coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) = false
$$;

alter table settings    enable row level security;
alter table plans       enable row level security;
alter table checks      enable row level security;
alter table extras      enable row level security;
alter table sync_log    enable row level security;
alter table mfa_answers enable row level security;
alter table private_kv  enable row level security;

drop policy if exists "famille lit settings" on settings;
create policy "famille lit settings" on settings for select to authenticated using (public.is_family());
drop policy if exists "famille modifie settings" on settings;
create policy "famille modifie settings" on settings for all to authenticated using (public.is_family()) with check (public.is_family());

drop policy if exists "famille plans" on plans;
create policy "famille plans" on plans for all to authenticated using (public.is_family()) with check (public.is_family());

drop policy if exists "famille checks" on checks;
create policy "famille checks" on checks for all to authenticated using (public.is_family()) with check (public.is_family());

drop policy if exists "famille extras" on extras;
create policy "famille extras" on extras for all to authenticated using (public.is_family()) with check (public.is_family());

drop policy if exists "famille lit sync_log" on sync_log;
create policy "famille lit sync_log" on sync_log for select to authenticated using (public.is_family());

drop policy if exists "famille mfa" on mfa_answers;
create policy "famille mfa" on mfa_answers for all to authenticated using (public.is_family()) with check (public.is_family());

-- Les coches apparaissent en direct sur les autres appareils
do $$ begin
  alter publication supabase_realtime add table checks;
exception when duplicate_object then null; end $$;

-- Droits d'accès aux tables (les nouveaux projets Supabase ne les donnent plus automatiquement).
-- Les règles RLS ci-dessus continuent de filtrer : seul le compte famille passe.
grant usage on schema public to authenticated, service_role;
grant select, insert, update, delete on settings, plans, checks, extras, mfa_answers to authenticated;
grant select on sync_log to authenticated;
grant all on all tables in schema public to service_role;
grant usage, select on all sequences in schema public to service_role;

-- v0.2.0 : idées de loisirs et de sorties (proposées par les parents)
create table if not exists ideas (
  id uuid primary key default gen_random_uuid(),
  child text not null,                 -- identifiant de l'enfant ou « tous »
  kind text not null default 'autre',  -- lecture | sortie | defi | echecs | sport | autre
  title text not null,
  detail text,
  link text,
  date date,
  time text,
  created_at timestamptz not null default now()
);
alter table ideas enable row level security;
drop policy if exists "famille ideas" on ideas;
create policy "famille ideas" on ideas for all to authenticated using (public.is_family()) with check (public.is_family());
grant select, insert, update, delete on ideas to authenticated;
grant all on ideas to service_role;

-- ============================================================ v0.3.0 : tampons de l'Académie et mot du sensei
create table if not exists public.stamps (
  id uuid primary key default gen_random_uuid(),
  child text not null,
  title text not null,
  note text,
  message text,
  date date default current_date,
  created_at timestamptz default now()
);
create table if not exists public.sensei_messages (
  id uuid primary key default gen_random_uuid(),
  child text not null,
  text text not null,
  created_at timestamptz default now()
);
alter table public.stamps enable row level security;
alter table public.sensei_messages enable row level security;
drop policy if exists "famille stamps" on public.stamps;
create policy "famille stamps" on public.stamps for all to authenticated using (public.is_family()) with check (public.is_family());
drop policy if exists "famille sensei" on public.sensei_messages;
create policy "famille sensei" on public.sensei_messages for all to authenticated using (public.is_family()) with check (public.is_family());
grant select, insert, update, delete on public.stamps, public.sensei_messages to authenticated;

-- ============================================================ v0.3.0 (suite) : bibliothèque des livres lus
create table if not exists public.books (
  id uuid primary key default gen_random_uuid(),
  child text not null,
  title text not null,
  author text,
  pages integer check (pages is null or pages between 1 and 5000),
  finished date default current_date,
  created_at timestamptz default now()
);
alter table public.books enable row level security;
drop policy if exists "famille books" on public.books;
create policy "famille books" on public.books for all to authenticated using (public.is_family()) with check (public.is_family());
grant select, insert, update, delete on public.books to authenticated;

-- ============================================================ v0.4.0 : cours annulés (prof absent)
create table if not exists public.cancellations (
  id uuid primary key default gen_random_uuid(),
  child text not null,
  date date not null,
  subject text not null,
  start text,
  reason text,
  created_at timestamptz default now()
);
alter table public.cancellations enable row level security;
drop policy if exists "famille cancellations" on public.cancellations;
create policy "famille cancellations" on public.cancellations for all to authenticated using (public.is_family()) with check (public.is_family());
grant select, insert, update, delete on public.cancellations to authenticated;

-- ============================================================ v0.9.0 : difficulté ressentie (1 à 5) sur les missions cochées
alter table public.checks add column if not exists difficulty smallint check (difficulty is null or difficulty between 1 and 5);

-- ============================================================ v0.10.0 : retours des professeurs
create table if not exists public.teacher_notes (
  id uuid primary key default gen_random_uuid(),
  child text not null,
  date date default current_date,
  source text,
  subject text,
  teacher text,
  tone text,
  original text,
  kid_strengths text,
  kid_expect text,
  kid_next text,
  goal text,
  goal_active boolean default true,
  shared boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
alter table public.teacher_notes enable row level security;
drop policy if exists "famille teacher_notes" on public.teacher_notes;
create policy "famille teacher_notes" on public.teacher_notes for all to authenticated using (public.is_family()) with check (public.is_family());
grant select, insert, update, delete on public.teacher_notes to authenticated;

-- ============================================================ v0.11.0 : idées proposées par les enfants + méthode de travail
alter table public.ideas add column if not exists status text default 'ok';
alter table public.ideas add column if not exists proposed_by text;
alter table public.checks add column if not exists method text;
alter table public.checks add column if not exists minutes smallint;

-- ============================================================ v0.12.0 : conseils de la famille (professeurs, livres)
create table if not exists public.tips (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  source_type text default 'famille',
  source text,
  subject text,
  moments text default 'general',
  child text default 'tous',
  active boolean default true,
  created_at timestamptz default now()
);
alter table public.tips enable row level security;
drop policy if exists "famille tips" on public.tips;
create policy "famille tips" on public.tips for all to authenticated using (public.is_family()) with check (public.is_family());
grant select, insert, update, delete on public.tips to authenticated;

-- ============================================================ v0.18.0 : carnet et fiche de lecture
create table if not exists public.reading (
  id uuid primary key default gen_random_uuid(),
  child text not null,
  title text not null,
  author text,
  pages integer check (pages is null or pages between 1 and 5000),
  started date default current_date,
  notes jsonb default '{}'::jsonb,
  sheet jsonb default '{}'::jsonb,
  status text default 'en_cours',
  book_id uuid,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
alter table public.reading enable row level security;
drop policy if exists "famille reading" on public.reading;
create policy "famille reading" on public.reading for all to authenticated using (public.is_family()) with check (public.is_family());
grant select, insert, update, delete on public.reading to authenticated;

-- ============================================================ v0.23.0 : défis d'équipe
-- Chaque enfant coche sa part dans la table checks (identifiant « chal|<id du défi>|<enfant> »).
create table if not exists public.challenges (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  detail text,
  due date,
  reward text,
  status text default 'en_cours',
  created_at timestamptz default now()
);
alter table public.challenges enable row level security;
drop policy if exists "famille challenges" on public.challenges;
create policy "famille challenges" on public.challenges for all to authenticated using (public.is_family()) with check (public.is_family());
grant select, insert, update, delete on public.challenges to authenticated;

-- ============================================================ v0.28.0 : contre-proposition du mentor sur une idée d'enfant
-- original : l'idée telle que l'enfant l'a proposée ({title, detail, date}), gardée quand un parent la modifie avant de la valider.
-- mentor_note : petit mot facultatif du parent qui accompagne sa version.
-- Les alertes « À vérifier » traitées n'ont pas besoin de bloc : elles sont retenues dans la table checks (« alerte|… »).
alter table public.ideas add column if not exists original jsonb;
alter table public.ideas add column if not exists mentor_note text;

-- ============================================================ v0.37.0 : une base commune, cloisonnée par famille
-- Modèle :  families (1) ──< family_members >── (1) auth.users        une famille, un ou plusieurs comptes ; un compte = une seule famille
--           families (1) ──< toutes les tables de données (family_id, clé étrangère, obligatoire)
-- Ce bloc peut être relancé sans risque. Il n'efface et ne réécrit aucune donnée : il ajoute « à quelle famille » à chaque ligne.
-- Au premier lancement, tout ce qui existe déjà est rattaché à la première famille.
begin;

create table if not exists public.families (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) > 0),   -- repère interne (« Famille 1 »), jamais affiché à une autre famille
  demo boolean not null default false,                 -- famille fictive : la synchro la remplit toute seule
  created_at timestamptz not null default now()
);
create unique index if not exists families_name_idx on public.families (lower(name));
create table if not exists public.family_members (
  user_id uuid primary key references auth.users (id) on delete cascade,          -- clé primaire : un compte n'a qu'une famille
  family_id uuid not null references public.families (id) on delete cascade,
  created_at timestamptz not null default now()
);
create index if not exists family_members_family_idx on public.family_members (family_id);

-- La famille du compte connecté (vide pour une connexion anonyme, un compte sans famille ou la clé de la synchro)
create or replace function public.current_family() returns uuid
language sql stable security definer set search_path = '' as $$
  select m.family_id from public.family_members m
  where m.user_id = auth.uid()
    and coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) = false
$$;
revoke all on function public.current_family() from public, anon;
grant execute on function public.current_family() to authenticated, service_role;

-- Première fois seulement : la famille qui existe déjà devient la première, avec ses comptes
do $$
declare f uuid;
begin
  if not exists (select 1 from public.families) and exists (select 1 from public.settings) then
    insert into public.families (name) values ('Famille 1') returning id into f;
    insert into public.family_members (user_id, family_id)
      select u.id, f from auth.users u where coalesce(u.is_anonymous, false) = false;
  end if;
end $$;
-- Famille 0 : la famille de démonstration (données fictives), pour les essais et les présentations
insert into public.families (name, demo) select 'Famille 0', true where not exists (select 1 from public.families where demo);

-- Chaque table : colonne, rattachement de l'existant, clé étrangère, obligation, cloison
do $$
declare t text; f uuid; n bigint;
begin
  select id into f from public.families where not demo order by created_at, id limit 1;
  foreach t in array array['settings','plans','checks','extras','sync_log','mfa_answers','private_kv','ideas','stamps','sensei_messages',
                           'books','cancellations','teacher_notes','tips','reading','challenges'] loop
    if not exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = t and column_name = 'family_id') then
      execute format('alter table public.%I add column family_id uuid', t);
      execute format('update public.%I set family_id = $1', t) using f;
      execute format('select count(*) from public.%I where family_id is null', t) into n;
      if n > 0 then raise exception 'Table % : % ligne(s) sans famille, rien n''est changé', t, n; end if;
      execute format('alter table public.%I alter column family_id set not null, alter column family_id set default public.current_family(),
                      add constraint %I foreign key (family_id) references public.families (id) on delete cascade', t, t || '_family_fk');
    end if;
    -- « restrictive » : s'ajoute à toutes les autres règles. Même si une ancienne règle plus large revenait, la cloison tient.
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "cloison famille" on public.%I', t);
    execute format('create policy "cloison famille" on public.%I as restrictive for all to authenticated
                    using (family_id = (select public.current_family())) with check (family_id = (select public.current_family()))', t);
  end loop;
end $$;

-- Tables dont l'identifiant est un mot ou une date : deux familles peuvent avoir le même, la famille entre donc dans la clé
do $$
declare r record;
begin
  for r in select * from (values ('settings','key'),('plans','week_start'),('checks','id'),('mfa_answers','question'),('private_kv','key')) v(t, k) loop
    if (select array_length(conkey, 1) from pg_constraint where conrelid = ('public.' || r.t)::regclass and contype = 'p') = 1 then
      execute format('alter table public.%I drop constraint %I, add primary key (family_id, %I)', r.t, r.t || '_pkey', r.k);
    end if;
  end loop;
end $$;

-- Les autres gardent leur identifiant unique ; un index par famille évite de relire toute la base
create index if not exists extras_family_idx          on public.extras (family_id, due);
create index if not exists sync_log_family_idx        on public.sync_log (family_id, ran_at desc);
create index if not exists ideas_family_idx           on public.ideas (family_id, created_at);
create index if not exists stamps_family_idx          on public.stamps (family_id, created_at);
create index if not exists sensei_messages_family_idx on public.sensei_messages (family_id, created_at);
create index if not exists books_family_idx           on public.books (family_id, finished desc);
create index if not exists cancellations_family_idx   on public.cancellations (family_id, date);
create index if not exists teacher_notes_family_idx   on public.teacher_notes (family_id, date desc);
create index if not exists tips_family_idx            on public.tips (family_id, created_at desc);
create index if not exists reading_family_idx         on public.reading (family_id, created_at desc);
create index if not exists challenges_family_idx      on public.challenges (family_id, created_at desc);

-- Une famille voit sa propre fiche, rien d'autre ; personne ne peut changer de famille depuis le site
alter table public.families enable row level security;
alter table public.family_members enable row level security;
drop policy if exists "sa famille" on public.families;
create policy "sa famille" on public.families for select to authenticated using (id = (select public.current_family()));
revoke all on public.families, public.family_members from anon, authenticated;
grant select on public.families to authenticated;
grant all on public.families, public.family_members to service_role;

-- Direct : les effacements ne passent pas par les règles d'accès, ils seraient envoyés à toutes les familles.
-- On ne diffuse donc que les ajouts ; une mission décochée arrive sur les autres appareils en une minute au plus.
alter publication supabase_realtime set (publish = 'insert, update');

-- ---- Créer un compte : seulement avec un code d'invitation, valable 14 jours et une seule fois ----
-- La personne choisit elle-même son identifiant et son mot de passe ; le code dit dans quelle famille elle entre.
-- La base ne garde que l'empreinte du code. Vérifié ici, dans la création du compte : impossible à contourner depuis le site.
create table if not exists public.invitations (
  code_hash text primary key,
  family_id uuid not null references public.families (id) on delete cascade,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '14 days',
  used_at timestamptz,
  used_by uuid references auth.users (id) on delete set null
);
create index if not exists invitations_family_idx on public.invitations (family_id);
alter table public.invitations enable row level security;
revoke all on public.invitations from anon, authenticated;

create or replace function public.code_hash(p_code text) returns text
language sql immutable set search_path = '' as $$
  select encode(sha256(convert_to(upper(regexp_replace(coalesce(p_code, ''), '[^0-9A-Za-z]', '', 'g')), 'UTF8')), 'hex')
$$;

-- Inviter (SQL Editor seulement) :  select public.invite('Famille 2');   crée la famille si elle n'existe pas, et rend le code à lui donner
create or replace function public.invite(p_name text) returns text
language plpgsql security definer set search_path = '' as $$
declare f uuid; c text := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 12));
begin
  select id into f from public.families where lower(name) = lower(trim(p_name));
  if f is null then insert into public.families (name) values (trim(p_name)) returning id into f; end if;
  insert into public.invitations (code_hash, family_id) values (public.code_hash(c), f);
  return substr(c, 1, 4) || '-' || substr(c, 5, 4) || '-' || substr(c, 9, 4);
end $$;

create or replace function public.new_account() returns trigger
language plpgsql security definer set search_path = '' as $$
declare f uuid;
begin
  update public.invitations set used_at = now(), used_by = new.id
    where code_hash = public.code_hash(new.raw_user_meta_data ->> 'invitation') and used_at is null and expires_at > now()
    returning family_id into f;
  if f is null then raise exception 'Code d''invitation absent, faux, expiré ou déjà utilisé.'; end if;
  insert into public.family_members (user_id, family_id) values (new.id, f);
  return new;
end $$;
drop trigger if exists new_account on auth.users;
create trigger new_account after insert on auth.users for each row execute function public.new_account();
revoke all on function public.code_hash(text), public.invite(text), public.new_account() from public, anon, authenticated, service_role;

notify pgrst, 'reload schema';
commit;

-- ============================================================ v0.37.1 : la synchro a accès à toutes les tables
-- Les nouveaux projets Supabase ne donnent aucun droit d'office : la clé de la synchro ne pouvait pas lire ni écrire
-- les tables ajoutées après la v0.2.0 (d'où « Synchro en échec » pour la famille 0). Rien ne change pour les familles.
grant all on all tables in schema public to service_role;
alter default privileges in schema public grant all on tables to service_role;
-- Famille 0 : on retire ce que l'essai interrompu avait commencé à écrire (données fictives), la synchro refera tout
delete from public.extras x using public.families f where f.id = x.family_id and f.demo
  and not exists (select 1 from public.settings s where s.family_id = f.id and s.key = 'famille');
delete from public.ideas x using public.families f where f.id = x.family_id and f.demo
  and not exists (select 1 from public.settings s where s.family_id = f.id and s.key = 'famille');
