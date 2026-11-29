-- Repro Troupeaux : production laitière (livraisons de chaque élevage et contrôle laitier mensuel)
-- À exécuter une fois, après 0001_init.sql (Supabase > SQL Editor > coller > Run).

-- ---------- Contrôle laitier : un événement « controle » par vache et par jour de contrôle ----------
-- data : am, pm (kg traite du matin / du soir) ou kg (total du jour), fat (TB %), prot (TP %), scc (cellules, milliers/ml)
-- Les résultats du laboratoire peuvent arriver plus tard : nouvelle saisie à la même date, l'application regroupe les deux.
alter type event_type add value if not exists 'controle';

-- l'éleveur peut aussi saisir le contrôle laitier
-- (comparaison en texte : la nouvelle valeur ne peut pas être utilisée telle quelle dans la même transaction)
drop policy if exists e_insert on events;
create policy e_insert on events for insert with check (
  can_see_farm(farm_id) and (
    is_admin()
    or (my_role() = 'tech' and (type::text not in ('ia','diag') or tech_id = my_tech()))
    or (my_role() = 'farm' and type::text in ('velage','chaleur','avort','tarissement','achat','vente','mort','reforme','controle'))
  ));

-- ---------- Livraisons de lait (centre de collecte, coopérative) ----------
create table if not exists milk_deliveries (
  id          uuid primary key default gen_random_uuid(),     -- créé sur le téléphone (saisie hors réseau sans doublon)
  farm_id     bigint not null references farms(id),
  date_from   date not null,                                  -- livraison du jour : date_from = date_to
  date_to     date not null,                                  -- relevé d'une période (bon de la coopérative)
  litres      numeric(10,1) not null check (litres > 0),
  note        text,
  created_by  uuid default auth.uid(),
  created_at  timestamptz not null default now(),
  deleted_at  timestamptz,
  check (date_to >= date_from and date_to <= current_date + 1)
);
create index if not exists milk_deliveries_farm on milk_deliveries (farm_id, date_from);

alter table milk_deliveries enable row level security;
drop policy if exists md_read on milk_deliveries;
drop policy if exists md_insert on milk_deliveries;
drop policy if exists md_update on milk_deliveries;
create policy md_read   on milk_deliveries for select using (can_see_farm(farm_id));
create policy md_insert on milk_deliveries for insert with check (can_see_farm(farm_id) and created_by = auth.uid());
create policy md_update on milk_deliveries for update using (is_admin() or created_by = auth.uid()) with check (can_see_farm(farm_id));
grant select, insert, update on milk_deliveries to authenticated;
