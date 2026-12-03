-- Repro Troupeaux : nutritionnistes et fournisseurs d'aliments (à exécuter une fois, après 0003_techniciens.sql)
-- Un nutritionniste (conseil ou fournisseur) ne voit un élevage que si le CENTRE et l'ÉLEVEUR l'ont tous deux autorisé.
-- Il voit alors : la production laitière (livraisons, contrôles laitiers, vêlages, tarissements, entrées/sorties),
-- les ingrédients de l'élevage et leurs analyses, et il propose sa propre ration par lot (aucun calcul par l'application). Il ne voit pas les inséminations ni les diagnostics.

-- ---------- Conseillers en nutrition / fournisseurs ----------
create table if not exists advisors (
  id         bigint generated always as identity primary key,
  name       text not null,
  company    text,
  kind       text not null default 'conseil' check (kind in ('conseil','fournisseur')),
  phone      text,
  active     boolean not null default true,
  created_at timestamptz not null default now()
);

alter type user_role add value if not exists 'nutri';
alter table profiles add column if not exists advisor_id bigint references advisors(id);
alter table profiles drop constraint if exists profiles_check;
alter table profiles add constraint profiles_check check (
  (role::text = 'tech' and tech_id is not null) or (role::text = 'farm' and farm_id is not null)
  or (role::text = 'nutri' and advisor_id is not null) or role::text = 'admin');

-- ---------- Autorisations (centre ET éleveur) ----------
create table if not exists nutrition_grants (
  id           bigint generated always as identity primary key,
  advisor_id   bigint not null references advisors(id),
  farm_id      bigint not null references farms(id),
  centre_ok    boolean not null default false,
  farm_ok      boolean not null default false,
  status       text not null default 'open' check (status in ('open','refused','revoked')),
  valid_until  date,
  requested_by uuid default auth.uid(),
  requested_at timestamptz not null default now(),
  decided_at   timestamptz
);
create index if not exists nutrition_grants_farm on nutrition_grants (farm_id);

-- ---------- Ingrédients disponibles chez l'éleveur (avec analyses, s'il les a) ----------
create table if not exists feed_stock (
  id            uuid primary key default gen_random_uuid(),
  farm_id       bigint not null references farms(id),
  name          text not null,
  kind          text not null default 'fourrage' check (kind in ('fourrage','concentre','mineral','autre')),
  qty_kg        numeric(12,1) check (qty_kg >= 0),                         -- quantité disponible (kg bruts), facultative
  dm_pct        numeric(5,1) check (dm_pct > 0 and dm_pct <= 100),        -- analyse : matière sèche %
  mat_pct       numeric(5,1) check (mat_pct >= 0 and mat_pct <= 100),     -- analyse : matières azotées totales, % de la MS
  cb_pct        numeric(5,1) check (cb_pct >= 0 and cb_pct <= 100),       -- analyse : cellulose brute, % de la MS
  ufl           numeric(5,2),                                              -- analyse : UFL / kg MS
  pdin          numeric(6,1),                                              -- analyse : g / kg MS
  pdie          numeric(6,1),                                              -- analyse : g / kg MS
  analysis_date date,
  lab           text,                                                      -- laboratoire ou source de l'analyse
  updated_at    timestamptz not null default now(),
  created_by    uuid default auth.uid(),
  deleted_at    timestamptz
);
-- si une première version de ce script a déjà été exécutée
alter table feed_stock alter column qty_kg drop not null;
alter table feed_stock alter column qty_kg drop default;
alter table feed_stock add column if not exists mat_pct numeric(5,1) check (mat_pct >= 0 and mat_pct <= 100);
alter table feed_stock add column if not exists cb_pct numeric(5,1) check (cb_pct >= 0 and cb_pct <= 100);
alter table feed_stock add column if not exists analysis_date date;
alter table feed_stock add column if not exists lab text;
create index if not exists feed_stock_farm on feed_stock (farm_id);

-- ---------- Rations proposées par le nutritionniste, par lot (l'application ne les calcule pas) ----------
-- Chaque enregistrement est une version ; la ration en cours d'un lot est la plus récente. removed = lot retiré.
create table if not exists rations (
  id          uuid primary key default gen_random_uuid(),
  farm_id     bigint not null references farms(id),
  advisor_id  bigint references advisors(id),
  lot         text not null,                 -- nom du lot, libre (ex. « Fraîches vêlées », « Taries »)
  heads       integer check (heads >= 0),    -- nombre d'animaux du lot, facultatif
  items       jsonb not null default '[]',   -- [{feed, kg}] : kg bruts par animal et par jour
  note        text,                          -- consignes de distribution
  removed     boolean not null default false,
  created_by  uuid default auth.uid(),
  created_at  timestamptz not null default now(),
  deleted_at  timestamptz
);
do $$ begin
  if exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'rations' and column_name = 'category') then
    alter table rations drop constraint if exists rations_category_check;
    alter table rations rename column category to lot;
  end if;
end $$;
alter table rations add column if not exists heads integer check (heads >= 0);
alter table rations add column if not exists removed boolean not null default false;
drop index if exists rations_farm;
create index rations_farm on rations (farm_id, lot, created_at);

-- ---------- Fonctions ----------
create or replace function my_advisor() returns bigint language sql stable security definer set search_path = public as
$$ select advisor_id from profiles where user_id = auth.uid() and role::text = 'nutri' $$;

create or replace function can_nutri_farm(f bigint) returns boolean language sql stable security definer set search_path = public as
$$ select exists (select 1 from nutrition_grants g join advisors a on a.id = g.advisor_id
     where g.farm_id = f and g.advisor_id = my_advisor() and a.active and g.centre_ok and g.farm_ok and g.status = 'open'
       and (g.valid_until is null or g.valid_until >= current_date)) $$;

drop function if exists my_profile();
create function my_profile() returns table (role text, tech_id bigint, farm_id bigint, advisor_id bigint, display_name text)
language sql stable security definer set search_path = public as
$$ select role::text, tech_id, farm_id, advisor_id, display_name from profiles where user_id = auth.uid() $$;
grant execute on function my_profile() to authenticated;

-- Demande d'accès par le nutritionniste
create or replace function nutri_request(farm bigint) returns bigint language plpgsql security definer set search_path = public as
$$ declare a bigint := my_advisor(); i bigint;
begin
  if a is null then raise exception 'réservé aux nutritionnistes' using errcode = '42501'; end if;
  select id into i from nutrition_grants where advisor_id = a and farm_id = farm and status = 'open';
  if i is null then insert into nutrition_grants (advisor_id, farm_id) values (a, farm) returning id into i; end if;
  return i;
end $$;

-- Le centre ou l'éleveur donne l'accès (sa propre approbation ; l'autre partie doit encore approuver)
create or replace function nutri_invite(advisor bigint, farm bigint, until date default null) returns bigint language plpgsql security definer set search_path = public as
$$ declare i bigint; r text := my_role()::text; myfarm bigint := (select farm_id from profiles where user_id = auth.uid());
begin
  if not (r = 'admin' or (r = 'farm' and myfarm = farm)) then raise exception 'non autorisé' using errcode = '42501'; end if;
  select id into i from nutrition_grants where advisor_id = advisor and farm_id = farm and status = 'open';
  if i is null then insert into nutrition_grants (advisor_id, farm_id, valid_until) values (advisor, farm, until) returning id into i; end if;
  perform nutri_decide(i, true);
  return i;
end $$;

-- Décision : le centre règle centre_ok, l'éleveur règle farm_ok. Refus ou retrait : fermé pour tous.
-- Le nutritionniste peut aussi renoncer à son accès.
create or replace function nutri_decide(grant_id bigint, approve boolean) returns void language plpgsql security definer set search_path = public as
$$ declare g nutrition_grants; r text := my_role()::text; myfarm bigint := (select farm_id from profiles where user_id = auth.uid());
begin
  select * into g from nutrition_grants where id = grant_id;
  if g.id is null or g.status <> 'open' then raise exception 'demande introuvable ou close'; end if;
  if r = 'admin' then
    if approve then update nutrition_grants set centre_ok = true, decided_at = now() where id = grant_id;
    else update nutrition_grants set status = case when centre_ok and farm_ok then 'revoked' else 'refused' end, decided_at = now() where id = grant_id; end if;
  elsif r = 'farm' and myfarm = g.farm_id then
    if approve then update nutrition_grants set farm_ok = true, decided_at = now() where id = grant_id;
    else update nutrition_grants set status = case when centre_ok and farm_ok then 'revoked' else 'refused' end, decided_at = now() where id = grant_id; end if;
  elsif r = 'nutri' and my_advisor() = g.advisor_id and not approve then
    update nutrition_grants set status = 'revoked', decided_at = now() where id = grant_id;
  else raise exception 'non autorisé' using errcode = '42501'; end if;
end $$;
revoke execute on function nutri_request(bigint), nutri_invite(bigint,bigint,date), nutri_decide(bigint,boolean) from public, anon;
grant execute on function nutri_request(bigint), nutri_invite(bigint,bigint,date), nutri_decide(bigint,boolean), my_advisor(), can_nutri_farm(bigint) to authenticated;

-- ---------- Règles d'accès ----------
alter table advisors enable row level security;
alter table nutrition_grants enable row level security;
alter table feed_stock enable row level security;
alter table rations enable row level security;

drop policy if exists ad_read on advisors;   drop policy if exists ad_admin on advisors;
create policy ad_read  on advisors for select using (auth.uid() is not null);
create policy ad_admin on advisors for all using (is_admin()) with check (is_admin());

drop policy if exists ng_read on nutrition_grants;
create policy ng_read on nutrition_grants for select using (
  is_admin() or advisor_id = my_advisor() or farm_id = (select farm_id from profiles where user_id = auth.uid() and role::text = 'farm'));

-- lecture par le nutritionniste autorisé
drop policy if exists f_nutri on farms;            create policy f_nutri on farms for select using (can_nutri_farm(id));
drop policy if exists a_nutri on animals;          create policy a_nutri on animals for select using (can_nutri_farm(farm_id));
drop policy if exists e_nutri on events;           create policy e_nutri on events for select using (
  can_nutri_farm(farm_id) and type::text in ('velage','tarissement','controle','achat','vente','mort','reforme','transfert'));
drop policy if exists md_nutri on milk_deliveries; create policy md_nutri on milk_deliveries for select using (can_nutri_farm(farm_id));

drop policy if exists fs_read on feed_stock; drop policy if exists fs_write on feed_stock; drop policy if exists fs_update on feed_stock;
create policy fs_read   on feed_stock for select using (can_see_farm(farm_id) or can_nutri_farm(farm_id));
-- les ingrédients sont fournis par l'élevage (éleveur, technicien, centre) : le nutritionniste les lit seulement
create policy fs_write  on feed_stock for insert with check (can_see_farm(farm_id));
create policy fs_update on feed_stock for update using (can_see_farm(farm_id)) with check (can_see_farm(farm_id));

drop policy if exists r_read on rations; drop policy if exists r_write on rations; drop policy if exists r_update on rations;
create policy r_read   on rations for select using (can_see_farm(farm_id) or can_nutri_farm(farm_id));
create policy r_write  on rations for insert with check (is_admin() or (can_nutri_farm(farm_id) and advisor_id = my_advisor()));
create policy r_update on rations for update using (is_admin() or created_by = auth.uid()) with check (is_admin() or (can_nutri_farm(farm_id) and advisor_id = my_advisor()));

grant select, insert, update on advisors, feed_stock, rations to authenticated;
grant select on nutrition_grants to authenticated;
