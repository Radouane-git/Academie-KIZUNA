-- Cloison entre familles : une famille ne doit rien lire ni écrire chez l'autre (base d'essai seulement, jamais la vraie base).
-- Toute anomalie arrête le test. Usage : psql -v ON_ERROR_STOP=1 <base d'essai> -f tests/cloison_familles.sql
\set QUIET on
begin;
select public.invite('Famille 2') as code \gset
select set_config('t.code', :'code', true) \g /dev/null
-- 0. Créer un compte : refusé sans code, avec un faux code ou un code périmé ; accepté une fois, pas deux (tirets et minuscules acceptés)
do $$ declare m jsonb; ok boolean; vieux text := public.invite('Famille 2'); begin
 update public.invitations set expires_at=now()-interval '1 minute' where code_hash=public.code_hash(vieux);
 foreach m in array array[null, '{}', '{"invitation":""}', '{"invitation":"AAAA-BBBB-CCCC"}', jsonb_build_object('invitation',vieux)]::jsonb[] loop
  begin insert into auth.users(email,raw_user_meta_data) values('pirate@test',m); ok:=true; exception when raise_exception then ok:=false; end;
  if ok then raise exception 'NON BLOQUÉ : compte créé avec %', m; end if;
 end loop;
 insert into auth.users(id,email,raw_user_meta_data) values('22222222-2222-2222-2222-222222222222','famille-deux@test',jsonb_build_object('invitation',lower(replace(current_setting('t.code'),'-',' '))));
 begin insert into auth.users(email,raw_user_meta_data) values('pirate@test',jsonb_build_object('invitation',current_setting('t.code'))); ok:=true; exception when raise_exception then ok:=false; end;
 if ok then raise exception 'NON BLOQUÉ : code utilisé deux fois'; end if;
 if exists(select 1 from auth.users where email='pirate@test') then raise exception 'Compte pirate resté dans la base'; end if;
end $$;
alter table auth.users disable trigger new_account;
insert into auth.users(id,email) values ('33333333-3333-3333-3333-333333333333','sans-famille@test');
alter table auth.users enable trigger new_account;
select family_id as f2 from public.family_members where user_id='22222222-2222-2222-2222-222222222222' \gset
select id as f1 from public.families where name='Famille 1' \gset
select set_config('t.f1', :'f1', true), set_config('t.f2', :'f2', true) \g /dev/null
-- comptes de la famille 1 seule (la famille 0 a aussi ses lignes)
create temp table avant as select 'checks' t, count(*) n from checks where family_id=:'f1' union all select 'extras', count(*) from extras where family_id=:'f1' union all select 'settings', count(*) from settings where family_id=:'f1';
grant select on avant to authenticated, service_role;
-- 1. La famille 2 arrive : elle ne voit rien, dans aucune table
set local role authenticated;
set local request.jwt.claims = '{"sub":"22222222-2222-2222-2222-222222222222","role":"authenticated"}';
do $$ declare t text; n bigint; begin
 foreach t in array array['settings','plans','checks','extras','sync_log','mfa_answers','private_kv','ideas','stamps','sensei_messages','books','cancellations','teacher_notes','tips','reading','challenges'] loop
  begin execute format('select count(*) from public.%I', t) into n; exception when insufficient_privilege then n:=0; end;   -- lecture refusée : encore mieux
  if n<>0 then raise exception 'FUITE : la famille 2 voit % ligne(s) de %', n, t; end if;
 end loop;
 if (select count(*) from families)<>1 then raise exception 'FUITE : families'; end if;
end $$;
-- 2. Mêmes identifiants que la famille 1 : chacun garde les siens (écriture comme le fait l'appli, sans family_id)
insert into settings(key,value) values('famille','{"children":[]}') on conflict (family_id,key) do update set value=excluded.value;
insert into checks(id) select 'leo|2026-12-2|dev|1' on conflict (family_id,id) do update set done=true;
insert into plans(week_start,data) values('2026-12-21','{"f":2}') on conflict (family_id,week_start) do update set data=excluded.data;
insert into extras(child,due,text) values('leo','2026-12-30','famille 2');
-- 3. Modifier ou effacer sans filtre ne touche que ses lignes
update extras set text='modifié'; delete from checks; delete from books; update settings set value='{"pirate":1}';
-- 4. Écrire au nom de l'autre famille, y déplacer une ligne, ou se changer de famille : refusé
do $$ declare s text; ok boolean; begin
 foreach s in array array[
  format('insert into extras(child,due,text,family_id) values(''x'',''2026-12-30'',''x'',%L)', current_setting('t.f1')),
  format('update extras set family_id=%L', current_setting('t.f1')),
  format('insert into family_members(user_id,family_id) values(auth.uid(),%L)', current_setting('t.f1')),
  format('update family_members set family_id=%L', current_setting('t.f1')),
  'insert into families(name) values(''x'')', 'delete from families', 'select * from family_members',
  'select public.invite(''Famille 1'')', 'select * from invitations', 'select public.code_hash(''x'')'] loop
  begin execute s; ok:=true; exception when others then ok:=false; end;
  if ok then raise exception 'NON BLOQUÉ : %', s; end if;
 end loop; end $$;
-- 5. Un compte sans famille, une connexion anonyme : rien à lire, rien à écrire
do $$ declare c text; ok boolean; begin
 foreach c in array array['{"sub":"33333333-3333-3333-3333-333333333333","role":"authenticated"}','{"sub":"22222222-2222-2222-2222-222222222222","role":"authenticated","is_anonymous":true}','{"role":"authenticated"}'] loop
  perform set_config('request.jwt.claims', c, true);
  if (select count(*) from extras)+(select count(*) from settings)+(select count(*) from families)<>0 then raise exception 'FUITE : %', c; end if;
  begin insert into checks(id) values('x'); ok:=true; exception when others then ok:=false; end;
  if ok then raise exception 'NON BLOQUÉ : écriture %', c; end if;
 end loop; end $$;
-- 6. La famille 1 n'a rien perdu et ne voit pas la famille 2
set local request.jwt.claims = '{"sub":"11111111-1111-1111-1111-111111111111","role":"authenticated"}';
do $$ begin
 if exists(select 1 from avant a where a.n<>case a.t when 'checks' then (select count(*) from checks) when 'extras' then (select count(*) from extras) else (select count(*) from settings) end) then raise exception 'La famille 1 a perdu ou gagné des lignes'; end if;
 if exists(select 1 from settings where value ? 'pirate') or exists(select 1 from extras where text in('modifié','famille 2')) then raise exception 'La famille 1 a été modifiée'; end if;
end $$;
-- 7. La synchro qui oublierait la famille est refusée ; effacer une famille efface tout ce qui est à elle, et rien d'autre
reset role; set local role service_role; set local request.jwt.claims = '{"role":"service_role"}';
do $$ declare ok boolean; begin
 begin insert into plans(week_start,data) values('2027-01-04','{}'); ok:=true; exception when not_null_violation then ok:=false; end;
 if ok then raise exception 'NON BLOQUÉ : synchro sans famille'; end if;
 delete from families where id=current_setting('t.f2')::uuid;
 if (select count(*) from extras where family_id=current_setting('t.f1')::uuid)<>(select n from avant where t='extras') then raise exception 'Effacement d''une famille : l''autre est touchée'; end if;
end $$;
reset role;
-- 8. Aucune table sans cloison ni famille (une table ajoutée plus tard et oubliée fait échouer ce test)
do $$ declare t text; begin
 select string_agg(c.relname, ', ') into t from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname='public' and c.relkind='r' and c.relname not in('families','family_members','invitations')
  and not (c.relrowsecurity and exists(select 1 from pg_policy p where p.polrelid=c.oid and not p.polpermissive) and exists(select 1 from pg_constraint k where k.conrelid=c.oid and k.contype='f' and k.confrelid='public.families'::regclass));
 if t is not null then raise exception 'Table(s) sans cloison : %', t; end if;
 if exists(select 1 from pg_publication where pubname='supabase_realtime' and pubdelete) then raise exception 'Les effacements sont encore diffusés en direct'; end if;
end $$;
\echo CLOISON OK
rollback;
