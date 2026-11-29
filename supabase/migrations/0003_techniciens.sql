-- Repro Troupeaux : retrait d'un technicien (à exécuter une fois, après 0002_lait.sql)
-- Un technicien retiré (technicians.active = false) ne voit plus aucun élevage ;
-- ses IA et diagnostics restent dans l'historique.

create or replace function can_see_farm(f bigint) returns boolean language sql stable security definer set search_path = public as
$$
  select exists (
    select 1 from profiles p where p.user_id = auth.uid() and (
      p.role = 'admin'
      or (p.role = 'farm' and p.farm_id = f)
      or (p.role = 'tech' and exists (select 1 from technicians t where t.id = p.tech_id and t.active) and (
            exists (select 1 from farms x where x.id = f and x.tech_id = p.tech_id)
         or exists (select 1 from access_grants g where g.farm_id = f and g.tech_id = p.tech_id
                    and g.status = 'active' and (g.valid_until is null or g.valid_until >= current_date))))
    ))
$$;

-- Retire un technicien : ses élevages passent au remplaçant, ses accès temporaires sont retirés.
-- Réservé au centre. Renvoie le nombre d'élevages réaffectés.
create or replace function retire_technician(tech bigint, replacement bigint default null) returns integer
language plpgsql security definer set search_path = public as
$$
declare n integer;
begin
  if not is_admin() then raise exception 'réservé au centre' using errcode = '42501'; end if;
  if replacement = tech then raise exception 'le remplaçant doit être un autre technicien'; end if;
  select count(*) into n from farms where tech_id = tech;
  if n > 0 then
    if replacement is null or not exists (select 1 from technicians where id = replacement and active) then
      raise exception 'choisissez un technicien actif pour reprendre ses élevages';
    end if;
    update farms set tech_id = replacement where tech_id = tech;
  end if;
  update access_grants set status = 'revoked', decided_by = auth.uid(), decided_at = now()
    where tech_id = tech and status in ('pending','active');
  update technicians set active = false where id = tech;
  return n;
end
$$;
revoke execute on function retire_technician(bigint, bigint) from public, anon;
grant execute on function retire_technician(bigint, bigint) to authenticated;
