// Accès aux données réelles (Supabase) : connexion, chargement, file d'attente hors réseau.
// Sans VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY, l'application tourne en mode démonstration (données fictives).
import { createClient } from '@supabase/supabase-js';

const URL = import.meta.env.VITE_SUPABASE_URL;
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const LIVE = !!(URL && KEY);
export const sb = LIVE ? createClient(URL, KEY, { auth: { persistSession: true, autoRefreshToken: true } }) : null;

const CACHE = 'rt-cache-v1', QUEUE = 'rt-queue-v1', FAILED = 'rt-failed-v1';
const dn = s => s == null ? null : Math.round(Date.parse(String(s).slice(0, 10) + 'T00:00:00Z') / 864e5);
const ymd = n => new Date(n * 864e5).toISOString().slice(0, 10);
const rd = k => { try { return JSON.parse(localStorage.getItem(k) || 'null') } catch (e) { return null } };
const wr = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true } catch (e) { return false } };

// Les éleveurs n'ont pas toujours d'e-mail : un numéro de téléphone devient un identifiant de connexion.
export const EMAIL_DOMAIN = 'tel.repro-troupeaux.local';
export function loginId(input) {
  const s = String(input || '').trim();
  if (s.includes('@')) return s.toLowerCase();
  let d = s.replace(/\D/g, '');
  if (d.startsWith('00212')) d = '0' + d.slice(5);
  else if (d.startsWith('212')) d = '0' + d.slice(3);
  return d + '@' + EMAIL_DOMAIN;
}

export async function session() { const { data } = await sb.auth.getSession(); return data.session; }
export async function signIn(id, password) {
  const { error } = await sb.auth.signInWithPassword({ email: loginId(id), password });
  if (error) throw error;
}
export async function signOut() {
  try { await sb.auth.signOut() } catch (e) { }
  [CACHE].forEach(k => { try { localStorage.removeItem(k) } catch (e) { } });
}

async function all(table, select, order = 'id', filter) {
  const out = [];
  for (let from = 0; ; from += 1000) {
    let q = sb.from(table).select(select).order(order).range(from, from + 999);
    if (filter) q = filter(q);
    const { data, error } = await q;
    if (error) throw error;
    out.push(...data);
    if (data.length < 1000) break;
  }
  return out;
}

// ---------- Conversion lignes de la base -> objets de l'application ----------
export function mapTech(r) { return { id: +r.id, active: r.active !== false, name: r.name, phone: r.phone || '', zone: r.zone || '', baseTown: r.base_town || r.zone || '', lat: r.base_lat, lng: r.base_lng }; }
export function mapFarm(r) { return { id: +r.id, name: r.name, breeder: r.breeder, phone: r.phone || '', commune: r.commune || '', zone: r.zone || '', tech: +r.tech_id, lat: r.lat, lng: r.lng }; }
export function mapCow(r, today) {
  return { id: +r.id, farm: +r.base_farm_id, farm0: +r.base_farm_id, num: r.tag, breed: r.breed || '', heifer: !!r.heifer, lact0: r.lact0 || 0,
    birth: r.birth_date ? dn(r.birth_date) : today - 900, bought: !!r.bought_on, boughtOn: dn(r.bought_on) };
}
export function mapEvent(r) {
  const e = Object.assign({}, r.data || {});
  e.id = r.id; e.cow = +r.animal_id; e.type = r.type; e.date = dn(r.date);
  if (r.tech_id != null) e.tech = +r.tech_id;
  return e;
}
export function mapMilk(r) { return { id: r.id, farm: +r.farm_id, from: dn(r.date_from), to: dn(r.date_to), litres: +r.litres, note: r.note || null }; }
function milkRow(m) { return { id: m.id, farm_id: m.farm, date_from: ymd(m.from), date_to: ymd(m.to), litres: m.litres, note: m.note || null }; }
export function mapAdvisor(r) { return { id: +r.id, name: r.name, company: r.company || '', kind: r.kind || 'conseil', phone: r.phone || '', active: r.active !== false }; }
export function mapNGrant(r) { return { id: String(r.id), advisor: +r.advisor_id, farm: +r.farm_id, centreOk: !!r.centre_ok, farmOk: !!r.farm_ok, status: r.status, until: dn(r.valid_until), asked: dn(r.requested_at) }; }
export function mapFeed(r) { const n = v => v == null ? null : +v; return { id: r.id, farm: +r.farm_id, name: r.name, kind: r.kind, qty: n(r.qty_kg), dm: n(r.dm_pct), mat: n(r.mat_pct), cb: n(r.cb_pct), ufl: n(r.ufl), pdin: n(r.pdin), pdie: n(r.pdie), adate: dn(r.analysis_date), lab: r.lab || '', updated: dn(r.updated_at) }; }
export function mapRation(r) { return { id: r.id, farm: +r.farm_id, advisor: r.advisor_id == null ? null : +r.advisor_id, lot: r.lot, heads: r.heads == null ? null : +r.heads, items: r.items || [], note: r.note || '', removed: !!r.removed, date: dn(r.created_at), at: Date.parse(r.created_at) }; }
export function mapGrant(r) {
  return { id: String(r.id), tech: +r.tech_id, farm: +r.farm_id, status: r.status, reason: r.reason || 'rempl',
    from: dn(r.valid_from), until: dn(r.valid_until), asked: dn(r.requested_at) };
}
function eventRow(e, farmId) {
  const data = {};
  for (const k in e) if (!['id', 'cow', 'type', 'date', 'tech', 'user'].includes(k) && e[k] !== undefined && e[k] !== '') data[k] = e[k];
  return { id: e.id, animal_id: e.cow, farm_id: farmId, type: e.type, date: ymd(e.date), tech_id: e.tech || null, data };
}

function build(raw, today) {
  const p = raw.profile;
  const role = p.role === 'admin' ? { type: 'admin' } : p.role === 'tech' ? { type: 'tech', id: +p.tech_id } : p.role === 'nutri' ? { type: 'nutri', id: +p.advisor_id } : { type: 'farm', id: +p.farm_id };
  const EVENTS = raw.events.map(mapEvent);
  const seen = new Set(EVENTS.map(e => e.id));
  for (const q of (rd(QUEUE) || [])) if (q.kind === 'event' && !seen.has(q.row.id)) EVENTS.push(mapEvent(q.row));
  const MILK = (raw.milk || []).map(mapMilk), seenM = new Set(MILK.map(m => m.id));
  for (const q of (rd(QUEUE) || [])) if (q.kind === 'milk' && !seenM.has(q.row.id)) MILK.push(mapMilk(q.row));
  return {
    role, name: p.display_name || '', TECHS: raw.techs.map(mapTech), FARMS: raw.farms.map(mapFarm),
    COWS: raw.animals.map(r => mapCow(r, today)), EVENTS, MILK, ADVISORS: (raw.advisors || []).map(mapAdvisor), NGRANTS: (raw.ngrants || []).map(mapNGrant),
    FEEDS: (raw.feeds || []).map(mapFeed), RATIONS: (raw.rations || []).map(mapRation), GRANTS: raw.grants.map(mapGrant),
    DIR: raw.dir.map(r => ({ id: +r.id, name: r.name, zone: r.zone || '', tech: +r.tech_id }))
  };
}

export function cached(today) {
  const c = rd(CACHE);
  if (!c || !c.raw) return null;
  try { return build(c.raw, today) } catch (e) { return null }
}

export async function load(today) {
  const { data: prof, error: pe } = await sb.rpc('my_profile');
  if (pe) throw pe;
  if (!prof || !prof.length) { const e = new Error('noprofile'); e.code = 'noprofile'; throw e; }
  // tables ajoutées par les scripts 0002 et 0004 : l'application fonctionne aussi tant qu'ils ne sont pas exécutés
  const opt = p => p.catch(e => { console.warn('table absente ?', e && e.message); return []; });
  const [techs, farms, animals, events, grants, dirRes, milk, advisors, ngrants, feeds, rations] = await Promise.all([
    all('technicians', 'id,name,phone,zone,base_town,base_lat,base_lng,active'),
    all('farms', 'id,name,breeder,phone,commune,zone,lat,lng,tech_id'),
    all('animals', 'id,farm_id,base_farm_id,tag,breed,birth_date,heifer,lact0,bought_on'),
    all('events', 'id,animal_id,farm_id,type,date,tech_id,data', 'id', q => q.is('deleted_at', null)),
    all('access_grants', 'id,tech_id,farm_id,status,reason,valid_from,valid_until,requested_at'),
    sb.rpc('farm_directory'),
    opt(all('milk_deliveries', 'id,farm_id,date_from,date_to,litres,note', 'id', q => q.is('deleted_at', null))),
    opt(all('advisors', 'id,name,company,kind,phone,active')),
    opt(all('nutrition_grants', 'id,advisor_id,farm_id,centre_ok,farm_ok,status,valid_until,requested_at')),
    opt(all('feed_stock', FEED_COLS, 'id', q => q.is('deleted_at', null))),
    opt(all('rations', RATION_COLS, 'created_at', q => q.is('deleted_at', null)))
  ]);
  if (dirRes.error) throw dirRes.error;
  const raw = { profile: prof[0], techs, farms, animals, events, grants, dir: dirRes.data || [], milk, advisors, ngrants, feeds, rations };
  wr(CACHE, { at: Date.now(), raw });
  return build(raw, today);
}

// ---------- Écritures ----------
export function pendingCount() { return (rd(QUEUE) || []).length; }
export function failedCount() { return (rd(FAILED) || []).length; }

// Un événement est d'abord gardé sur le téléphone, puis envoyé dès que possible.
export function addEvent(e, farmId) {
  const q = rd(QUEUE) || [];
  q.push({ kind: 'event', row: eventRow(e, farmId) });
  wr(QUEUE, q);
  return flush();
}

// Une livraison de lait suit le même chemin (file d'attente hors réseau)
export function addMilk(m) {
  const q = rd(QUEUE) || [];
  q.push({ kind: 'milk', row: milkRow(m) });
  wr(QUEUE, q);
  return flush();
}
const TABLE = { event: 'events', milk: 'milk_deliveries' };

let flushing = null;
export function flush() {
  if (flushing) return flushing;
  flushing = (async () => {
    let sent = 0, failed = 0;
    if (!navigator.onLine) return { sent, failed };
    for (;;) {
      const q = rd(QUEUE) || [];
      if (!q.length) break;
      const item = q[0];
      const { error } = await sb.from(TABLE[item.kind] || 'events').insert(item.row);
      if (error && error.code !== '23505') {
        // erreur réseau : on réessaiera plus tard ; refus du serveur : on met de côté pour ne pas bloquer la file
        if (!error.code || error.code === 'PGRST301' || /fetch|network/i.test(error.message || '')) break;
        const f = rd(FAILED) || []; f.push({ item, error: error.message, at: Date.now() }); wr(FAILED, f); failed++;
      } else sent++;
      const q2 = rd(QUEUE) || [];
      wr(QUEUE, q2.filter(x => x.row.id !== item.row.id));
    }
    return { sent, failed };
  })().finally(() => { flushing = null });
  return flushing;
}

// Un nouvel animal a besoin du réseau (son numéro est donné par le serveur).
export async function createAnimal(a) {
  const row = { farm_id: a.farm, base_farm_id: a.farm, tag: a.num, breed: a.breed || null, birth_date: a.birth != null ? ymd(a.birth) : null,
    heifer: !!a.heifer, lact0: a.lact0 || 0, bought_on: a.boughtOn != null ? ymd(a.boughtOn) : null };
  const { data, error } = await sb.from('animals').insert(row).select('id,farm_id,base_farm_id,tag,breed,birth_date,heifer,lact0,bought_on').single();
  if (error) throw error;
  return data;
}

// Référentiels créés par le centre (demande le réseau : le numéro est donné par le serveur)
export async function saveFarm(f) {
  const row = { name: f.name, breeder: f.breeder, phone: f.phone || null, commune: f.commune || null, zone: f.zone || null, lat: f.lat, lng: f.lng, tech_id: f.tech };
  const q = f.id ? sb.from('farms').update(row).eq('id', f.id) : sb.from('farms').insert(row);
  const { data, error } = await q.select('id,name,breeder,phone,commune,zone,lat,lng,tech_id').single();
  if (error) throw error;
  return data;
}
export async function saveTech(x) {
  const row = { name: x.name, phone: x.phone || null, zone: x.zone || null, base_town: x.baseTown || null, active: x.active !== false };
  const q = x.id ? sb.from('technicians').update(row).eq('id', x.id) : sb.from('technicians').insert(row);
  const { data, error } = await q.select('id,name,phone,zone,base_town,base_lat,base_lng,active').single();
  if (error) throw error;
  return data;
}
// Retrait : ses élevages passent à un autre technicien, ses accès temporaires sont retirés (une seule opération sur le serveur)
export async function retireTech(id, replacement) {
  const { data, error } = await sb.rpc('retire_technician', { tech: id, replacement });
  if (error) throw error;
  return data;
}
// ---------- Nutrition (demandent le réseau) ----------
const rpc = async (fn, args) => { const { data, error } = await sb.rpc(fn, args); if (error) throw error; return data; };
export const nutriRequest = farm => rpc('nutri_request', { farm });
export const nutriInvite = (advisor, farm, until) => rpc('nutri_invite', { advisor, farm, until: until != null ? ymd(until) : null });
export const nutriDecide = (grant_id, approve) => rpc('nutri_decide', { grant_id: +grant_id, approve });
export async function loadNutriGrants() { return (await all('nutrition_grants', 'id,advisor_id,farm_id,centre_ok,farm_ok,status,valid_until,requested_at')).map(mapNGrant); }
const FEED_COLS = 'id,farm_id,name,kind,qty_kg,dm_pct,mat_pct,cb_pct,ufl,pdin,pdie,analysis_date,lab,updated_at';
const RATION_COLS = 'id,farm_id,advisor_id,lot,heads,items,note,removed,created_at';
export async function saveFeed(f) {
  const row = { farm_id: f.farm, name: f.name, kind: f.kind, qty_kg: f.qty, dm_pct: f.dm, mat_pct: f.mat, cb_pct: f.cb, ufl: f.ufl, pdin: f.pdin, pdie: f.pdie,
    analysis_date: f.adate != null ? ymd(f.adate) : null, lab: f.lab || null, updated_at: new Date().toISOString() };
  if (f.del) row.deleted_at = new Date().toISOString();
  const q = f.id ? sb.from('feed_stock').update(row).eq('id', f.id) : sb.from('feed_stock').insert(row);
  const { data, error } = await q.select(FEED_COLS).single();
  if (error) throw error;
  return data;
}
export async function saveRation(r) {
  const row = { farm_id: r.farm, advisor_id: r.advisor, lot: r.lot, heads: r.heads, items: r.items, note: r.note || null, removed: !!r.removed };
  const { data, error } = await sb.from('rations').insert(row).select(RATION_COLS).single();
  if (error) throw error;
  return data;
}
export async function saveAdvisor(a) {
  const row = { name: a.name, company: a.company || null, kind: a.kind, phone: a.phone || null, active: a.active !== false };
  const q = a.id ? sb.from('advisors').update(row).eq('id', a.id) : sb.from('advisors').insert(row);
  const { data, error } = await q.select('id,name,company,kind,phone,active').single();
  if (error) throw error;
  return data;
}
export async function insertGrant(g) {
  const row = { tech_id: g.tech, farm_id: g.farm, status: g.status, reason: g.reason, valid_from: g.from != null ? ymd(g.from) : null, valid_until: g.until != null ? ymd(g.until) : null };
  const { error } = await sb.from('access_grants').insert(row);
  if (error) throw error;
}
export async function updateGrant(id, g) {
  const row = { status: g.status, valid_from: g.from != null ? ymd(g.from) : null, valid_until: g.until != null ? ymd(g.until) : null, decided_at: new Date().toISOString() };
  const { error } = await sb.from('access_grants').update(row).eq('id', +id);
  if (error) throw error;
}
export async function loadGrants() {
  return (await all('access_grants', 'id,tech_id,farm_id,status,reason,valid_from,valid_until,requested_at')).map(mapGrant);
}
