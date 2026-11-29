// Génère un fichier SQL de données fictives (40 élevages, 4 techniciens, contrôles laitiers et livraisons) pour essayer l'application
// sur une base Supabase de test. Usage : npm run demo-seed  -> supabase/seed_demo.sql
// À ne PAS exécuter sur la base réelle du centre.
import { generateDemo } from '../src/demo.js';

const today = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
const D = generateDemo(today);
const ymd = n => new Date(n * 864e5).toISOString().slice(0, 10);
const q = v => v == null ? 'null' : typeof v === 'number' ? String(v) : typeof v === 'boolean' ? String(v) : "'" + String(v).replace(/'/g, "''") + "'";
const out = [];
out.push('-- Données fictives générées par scripts/demo-seed.mjs le ' + ymd(today));
out.push('begin;');
for (const x of D.TECHS)
  out.push(`insert into technicians (id,name,zone,base_town,base_lat,base_lng) overriding system value values (${x.id},${q(x.name)},${q(x.zone)},${q(x.baseTown)},${x.lat},${x.lng});`);
for (const f of D.FARMS)
  out.push(`insert into farms (id,name,breeder,commune,zone,lat,lng,tech_id) overriding system value values (${f.id},${q(f.name)},${q(f.breeder)},${q(f.commune)},${q(f.zone)},${f.lat},${f.lng},${f.tech});`);
// position de chaque vache au départ, puis effets des transferts appliqués par le déclencheur
for (const c of D.COWS)
  out.push(`insert into animals (id,farm_id,base_farm_id,tag,breed,birth_date,heifer,lact0) overriding system value values (${c.id},${c.farm0},${c.farm0},${q(c.num)},${q(c.breed)},${q(ymd(c.birth))},${!!c.heifer},${c.lact0 || 0});`);
const cowFarm = new Map(D.COWS.map(c => [c.id, c.farm0]));
const evs = D.EVENTS.slice().sort((a, b) => a.date - b.date);
const rows = [];
for (const e of evs) {
  const data = {};
  for (const k in e) if (!['id', 'cow', 'type', 'date', 'tech'].includes(k)) data[k] = e[k];
  rows.push(`(${q(e.cow)},${cowFarm.get(e.cow)},${q(e.type)},${q(ymd(e.date))},${e.tech || 'null'},${q(JSON.stringify(data))})`);
}
for (let i = 0; i < rows.length; i += 500)
  out.push('insert into events (animal_id,farm_id,type,date,tech_id,data) values\n' + rows.slice(i, i + 500).join(',\n') + ';');
const mrows = D.MILK.map(m => `(${m.farm},${q(ymd(m.from))},${q(ymd(m.to))},${m.litres})`);
for (let i = 0; i < mrows.length; i += 500)
  out.push('insert into milk_deliveries (farm_id,date_from,date_to,litres) values\n' + mrows.slice(i, i + 500).join(',\n') + ';');
out.push("select setval(pg_get_serial_sequence('technicians','id'), (select max(id) from technicians));");
out.push("select setval(pg_get_serial_sequence('farms','id'), (select max(id) from farms));");
out.push("select setval(pg_get_serial_sequence('animals','id'), (select max(id) from animals));");
out.push('commit;');
process.stdout.write(out.join('\n') + '\n');
