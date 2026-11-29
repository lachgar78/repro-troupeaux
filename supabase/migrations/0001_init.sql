-- Repro Troupeaux V1: schéma de la base et règles d'accès (Supabase / PostgreSQL)
-- Règles d'accès, appliquées par le serveur :
--   admin (centre)  : tout
--   technicien      : ses élevages + les élevages autorisés par l'admin (actifs, non expirés)
--   éleveur         : uniquement son élevage

create extension if not exists pgcrypto;

-- ---------- Référentiels ----------
create table technicians (
  id          bigint generated always as identity primary key,
  name        text not null,
  phone       text,
  zone        text,
  base_town   text,
  base_lat    double precision,
  base_lng    double precision,
  active      boolean not null default true,
  created_at  timestamptz not null default now()
);

create table farms (
  id          bigint generated always as identity primary key,
  name        text not null,
  breeder     text not null,
  phone       text,
  commune     text,
  zone        text,
  lat         double precision,
  lng         double precision,
  tech_id     bigint not null references technicians(id),   -- technicien principal
  created_at  timestamptz not null default now()
);

-- Un profil par utilisateur connecté (auth.users vient de Supabase Auth)
create type user_role as enum ('admin','tech','farm');
create table profiles (
  user_id     uuid primary key references auth.users(id) on delete cascade,
  role        user_role not null,
  tech_id     bigint references technicians(id),
  farm_id     bigint references farms(id),
  display_name text,
  check ((role='tech' and tech_id is not null) or (role='farm' and farm_id is not null) or role='admin')
);

-- ---------- Animaux et événements ----------
create table animals (
  id           bigint generated always as identity primary key,
  farm_id      bigint not null references farms(id),          -- élevage actuel (mis à jour par les transferts)
  base_farm_id bigint not null references farms(id),          -- élevage où l'animal a été enregistré
  tag          text not null unique,                          -- boucle officielle, ex. MA 169546
  breed        text,
  birth_date   date,
  heifer       boolean not null default false,                -- génisse (jamais vêlé) à l'enregistrement
  lact0        int not null default 0 check (lact0 between 0 and 15), -- lactations avant l'historique saisi
  bought_on    date,
  status       text not null default 'present' check (status in ('present','sold','dead','culled','transferred_out')),
  created_by   uuid default auth.uid(),
  created_at   timestamptz not null default now()
);

-- mêmes codes que l'application
create type event_type as enum ('ia','diag','velage','chaleur','avort','tarissement','achat','vente','mort','reforme','transfert');

create table events (
  id          uuid primary key default gen_random_uuid(),     -- créé sur le téléphone : la synchro hors réseau ne crée pas de doublon
  animal_id   bigint not null references animals(id),
  farm_id     bigint not null references farms(id),           -- élevage au moment de l'événement
  type        event_type not null,
  date        date not null check (date <= current_date + 1),
  tech_id     bigint references technicians(id),              -- technicien de l'IA ou du diagnostic
  data        jsonb not null default '{}',                    -- détails : taureau, résultat, sexe du veau, destination...
  created_by  uuid default auth.uid(),
  created_at  timestamptz not null default now(),
  deleted_at  timestamptz
);
create index on events (animal_id, date);
create index on events (farm_id, date);
create index on events (tech_id, date) where type = 'ia';

-- ---------- Accès accordés par l'admin ----------
create type grant_status as enum ('pending','active','refused','revoked');
create table access_grants (
  id           bigint generated always as identity primary key,
  tech_id      bigint not null references technicians(id),
  farm_id      bigint not null references farms(id),
  status       grant_status not null default 'pending',
  reason       text,                                          -- rempl, renfort, suivi
  valid_from   date,
  valid_until  date,                                          -- null = sans limite
  requested_at timestamptz not null default now(),
  decided_by   uuid,
  decided_at   timestamptz
);

-- ---------- Journal des alertes (WhatsApp / SMS) ----------
create table alert_log (
  id          bigint generated always as identity primary key,
  channel     text not null check (channel in ('whatsapp','sms')),
  phone       text not null,
  body        text not null,
  sent_at     timestamptz not null default now(),
  provider_id text,
  status      text
);

-- ---------- Fonctions utilisées par les règles ----------
create or replace function my_role() returns user_role language sql stable security definer set search_path = public as
$$ select role from profiles where user_id = auth.uid() $$;
create or replace function my_tech() returns bigint language sql stable security definer set search_path = public as
$$ select tech_id from profiles where user_id = auth.uid() $$;
create or replace function is_admin() returns boolean language sql stable security definer set search_path = public as
$$ select coalesce(my_role() = 'admin', false) $$;

create or replace function can_see_farm(f bigint) returns boolean language sql stable security definer set search_path = public as
$$
  select exists (
    select 1 from profiles p where p.user_id = auth.uid() and (
      p.role = 'admin'
      or (p.role = 'farm' and p.farm_id = f)
      or (p.role = 'tech' and (
            exists (select 1 from farms x where x.id = f and x.tech_id = p.tech_id)
         or exists (select 1 from access_grants g where g.farm_id = f and g.tech_id = p.tech_id
                    and g.status = 'active' and (g.valid_until is null or g.valid_until >= current_date))))
    ))
$$;

create or replace function can_see_animal(a bigint) returns boolean language sql stable security definer set search_path = public as
$$ select exists (select 1 from animals x where x.id = a and (can_see_farm(x.farm_id) or can_see_farm(x.base_farm_id))) $$;

-- Annuaire des élevages (nom, zone, technicien) : permet à un technicien de demander l'accès à un élevage qu'il ne voit pas
create or replace function farm_directory() returns table (id bigint, name text, zone text, tech_id bigint)
language sql stable security definer set search_path = public as
$$ select id, name, zone, tech_id from farms where auth.uid() is not null order by name $$;

-- Mon profil
create or replace function my_profile() returns table (role user_role, tech_id bigint, farm_id bigint, display_name text)
language sql stable security definer set search_path = public as
$$ select role, tech_id, farm_id, display_name from profiles where user_id = auth.uid() $$;

-- Effets des mouvements sur la fiche animal (transfert, sortie)
create or replace function apply_movement() returns trigger language plpgsql security definer set search_path = public as
$$
begin
  if new.deleted_at is not null then return new; end if;
  if new.type = 'transfert' then
    if coalesce((new.data->>'ext')::boolean, false) then
      update animals set status = 'transferred_out' where id = new.animal_id;
    elsif new.data ? 'to' then
      update animals set farm_id = (new.data->>'to')::bigint where id = new.animal_id;
    end if;
  elsif new.type = 'vente' then update animals set status = 'sold' where id = new.animal_id;
  elsif new.type = 'mort' then update animals set status = 'dead' where id = new.animal_id;
  elsif new.type = 'reforme' then update animals set status = 'culled' where id = new.animal_id;
  end if;
  return new;
end $$;
create trigger events_movement after insert on events for each row execute function apply_movement();

-- ---------- Sécurité par ligne ----------
alter table technicians   enable row level security;
alter table farms         enable row level security;
alter table profiles      enable row level security;
alter table animals       enable row level security;
alter table events        enable row level security;
alter table access_grants enable row level security;
alter table alert_log     enable row level security;

create policy p_self   on profiles for select using (user_id = auth.uid() or is_admin());
create policy p_admin  on profiles for all    using (is_admin()) with check (is_admin());

create policy t_read   on technicians for select using (auth.uid() is not null);
create policy t_admin  on technicians for all    using (is_admin()) with check (is_admin());

create policy f_read   on farms for select using (can_see_farm(id));
create policy f_admin  on farms for all    using (is_admin()) with check (is_admin());

create policy a_read   on animals for select using (can_see_farm(farm_id) or can_see_farm(base_farm_id));
create policy a_insert on animals for insert with check (can_see_farm(farm_id) and base_farm_id = farm_id);
create policy a_update on animals for update using (is_admin()) with check (is_admin());

create policy e_read   on events for select using (can_see_farm(farm_id) or can_see_animal(animal_id));
create policy e_insert on events for insert with check (
  can_see_farm(farm_id) and (
    is_admin()
    or (my_role() = 'tech' and (type not in ('ia','diag') or tech_id = my_tech()))
    or (my_role() = 'farm' and type in ('velage','chaleur','avort','tarissement','achat','vente','mort','reforme'))
  ));
create policy e_update on events for update using (is_admin() or created_by = auth.uid()) with check (can_see_farm(farm_id));

create policy g_read   on access_grants for select using (is_admin() or tech_id = my_tech());
create policy g_req    on access_grants for insert with check (is_admin() or (tech_id = my_tech() and status = 'pending'));
create policy g_admin  on access_grants for update using (is_admin()) with check (is_admin());

create policy l_admin  on alert_log for all using (is_admin()) with check (is_admin());

-- droits des rôles Supabase
grant usage on schema public to anon, authenticated;
grant select, insert, update on all tables in schema public to authenticated;
grant execute on all functions in schema public to authenticated;
