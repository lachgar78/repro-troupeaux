// Test de bout en bout du mode réel : base PostgreSQL locale + faux Supabase + navigateur (Playwright).
// Prérequis : PostgreSQL local, psql, Playwright. Variables : PGARGS (ex. "-h /var/lib/postgresql/rt -p 5499 -U postgres -d e2e")
// La base doit contenir supabase/tests/stub_auth.sql, supabase/migrations/0001_init.sql, 0002_lait.sql, 0003_techniciens.sql et les données de démonstration.
// Lancer : npm run build (avec VITE_SUPABASE_URL=http://127.0.0.1:5480 VITE_SUPABASE_ANON_KEY=test) puis node tests/e2e-live.mjs
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { startServer, USERS } from './fake-supabase.mjs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const here = path.dirname(fileURLToPath(import.meta.url));
const pgArgs = (process.env.PGARGS || '-h /var/lib/postgresql/rt -p 5499 -U postgres -d e2e').split(' ');
const PORT = 5480, BASE = `http://127.0.0.1:${PORT}/`;
const { srv, sql } = await startServer({ port: PORT, dist: path.join(here, '..', 'dist'), pgArgs });
const su = q => { const r = sql(null, 'reset role;' + q); if (r.error) throw new Error(r.error.message); return r.data; };
const one = q => su(`select to_json((${q}))`);

// comptes de test
const acc = { admin: ['0600000000', '00000000-0000-0000-0000-0000000000a0', "'admin',null,null"], tech: ['0611111111', '00000000-0000-0000-0000-0000000000b2', "'tech',2,null"], farm: ['0655555555', '00000000-0000-0000-0000-0000000000f5', "'farm',null,5"] };
for (const [k, [tel, id, prof]] of Object.entries(acc)) {
  USERS[tel + '@tel.repro-troupeaux.local'] = { id, password: 'test1234' };
  su(`insert into auth.users values ('${id}') on conflict do nothing; insert into profiles(user_id,role,tech_id,farm_id,display_name) values ('${id}',${prof},'${k}') on conflict do nothing; select 1`);
}

let fails = 0;
const ok = (cond, msg) => { console.log((cond ? 'OK   ' : 'FAIL ') + msg); if (!cond) fails++; };
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'warning' || m.type() === 'error') console.log('  [page] ' + m.text()) });
const H = async h => { await p.evaluate(h => location.hash = h, h); await p.waitForTimeout(300); };
const login = async (tel, pw = 'test1234') => { await p.fill('#l-id', tel); await p.fill('#l-pw', pw); await p.click('#login button'); await p.waitForFunction(() => !document.getElementById('login') || !document.getElementById('l-err').hidden, null, { timeout: 90000 }); await p.waitForTimeout(500); };
const logout = async () => { await p.click('#outbtn'); await p.waitForTimeout(500); };
const shot = n => p.screenshot({ path: path.join(here, 'out-' + n + '.png') });

await p.goto(BASE); await p.waitForTimeout(800);
ok(await p.isVisible('#login'), 'écran de connexion affiché');
await login('0611111111', 'mauvais');
ok(await p.isVisible('#l-err'), 'mauvais mot de passe refusé');

// ---------- technicien 2 ----------
await login('06 11 11 11 11');
ok(!(await p.isVisible('#login')), 'technicien connecté');
await shot('tech-home');
await H('elevages');
const nFarms = await p.$$eval('a.li[href^="#elevage-"]', x => x.length);
ok(nFarms === 10, `technicien : 10 élevages visibles (${nFarms})`);
// saisir une IA
await H('saisie'); await p.click('label[for=ty-ia]'); await p.waitForTimeout(200);
const cowSel = await p.$eval('#f-cow', s => s.value);
await p.fill('#f-bull', 'TAUREAU TEST'); await p.click('#entry button[type=submit]'); await p.waitForTimeout(1500);
const nIa = one(`select count(*) from events where type='ia' and tech_id=2 and data->>'bull'='TAUREAU TEST' and animal_id=${+cowSel}`);
ok(nIa === 1, 'IA enregistrée sur le serveur au nom du technicien');
// hors réseau
await ctx.setOffline(true); await p.evaluate(() => window.dispatchEvent(new Event('offline')));
await H('saisie'); await p.click('label[for=ty-chaleur]'); await p.waitForTimeout(200);
await p.click('#entry button[type=submit]'); await p.waitForTimeout(800);
await H('a-faire');
ok(await p.isVisible('.syncbar'), 'bandeau hors réseau et saisie en attente');
const before = one(`select count(*) from events where type='chaleur' and created_by='${acc.tech[1]}'`);
await ctx.setOffline(false); await p.evaluate(() => window.dispatchEvent(new Event('online'))); await p.waitForTimeout(2000);
const after = one(`select count(*) from events where type='chaleur' and created_by='${acc.tech[1]}'`);
ok(before === 0 && after === 1, `saisie hors réseau envoyée au retour du réseau (${before} -> ${after})`);
// accès refusé à un élevage d'un autre technicien
await H('elevage-1'); ok(!(await p.evaluate(() => location.hash)).includes('elevage-1'), 'élevage d’un autre technicien inaccessible');
// demande d'accès
await H('elevages'); await p.selectOption('#req-farm', '1'); await p.click('#req-send'); await p.waitForTimeout(1200);
ok(one(`select count(*) from access_grants where tech_id=2 and farm_id=1 and status='pending'`) === 1, 'demande d’accès enregistrée');
await logout();

// ---------- admin ----------
ok(await p.isVisible('#login'), 'déconnexion');
await login('0600000000');
await H('tableau'); await shot('admin-home');
ok((await p.textContent('#main')).includes('40'), 'admin : tableau de bord chargé');
await H('acces'); await p.click('button[data-act=ok]'); await p.waitForTimeout(1500);
ok(one(`select count(*) from access_grants where tech_id=2 and farm_id=1 and status='active'`) === 1, 'admin accepte la demande');
// nouveau technicien puis nouvel élevage
await H('fiche-technicien'); await p.fill('#ft-name', 'Technicien Test'); await p.fill('#ft-zone', 'Souss'); await p.click('#ft button[type=submit]'); await p.waitForTimeout(1500);
ok(one(`select count(*) from technicians where name='Technicien Test' and zone='Souss'`) === 1, 'admin : technicien créé');
await H('fiche-elevage'); await p.fill('#ff-name', 'Élevage Test'); await p.fill('#ff-breeder', 'Ahmed Test'); await p.fill('#ff-commune', 'Tiznit');
const newTech = one(`select id from technicians where name='Technicien Test'`);
await p.selectOption('#ff-tech', String(newTech)); await p.fill('#ff-lat', '29,70'); await p.fill('#ff-lng', '-9,73');
await p.click('#ff button[type=submit]'); await p.waitForTimeout(1500);
const newFarm = one(`select id from farms where name='Élevage Test' and breeder='Ahmed Test' and tech_id=${newTech} and lat=29.7`);
ok(newFarm != null, 'admin : élevage créé sur le serveur');
ok((await p.evaluate(() => location.hash)) === '#elevage-' + newFarm, 'admin : fiche du nouvel élevage ouverte');
await H('fiche-elevage-' + newFarm); await p.fill('#ff-phone', '0699999999'); await p.click('#ff button[type=submit]'); await p.waitForTimeout(1500);
ok(one(`select phone from farms where id=${newFarm}`) === '0699999999', 'admin : élevage modifié');
await shot('admin-farm');
// modifier puis retirer le technicien : son élevage passe au technicien 1, puis réactivation
await H('fiche-technicien-' + newTech); await p.fill('#ft-phone', '0677777777'); await p.click('#ft button[type=submit]'); await p.waitForTimeout(1500);
ok(one(`select phone from technicians where id=${newTech}`) === '0677777777', 'admin : technicien modifié');
await H('retrait-technicien-' + newTech); await p.selectOption('#fr-to', '1'); await p.click('#fr button[type=submit]'); await p.waitForTimeout(1500);
ok(one(`select active from technicians where id=${newTech}`) === false && one(`select tech_id from farms where id=${newFarm}`) === 1, 'admin : technicien retiré, élevage réaffecté');
ok(!(await p.$$eval('#role option', o => o.map(x => x.textContent))).some(x => x.includes('Technicien Test')) && (await p.evaluate(() => location.hash)) === '#techniciens', 'technicien retiré absent des listes');
await p.click(`button[data-react="${newTech}"]`); await p.waitForTimeout(1500);
ok(one(`select active from technicians where id=${newTech}`) === true, 'admin : technicien réactivé');
await logout();

// ---------- éleveur 5 ----------
await login('0655555555'); await shot('farm-home');
ok((await p.evaluate(() => location.hash)) === '#elevage-5', 'éleveur arrive sur son élevage');
await H('elevage-6'); ok((await p.evaluate(() => location.hash)) !== '#elevage-6', 'éleveur ne voit pas un autre élevage');
await H('saisie');
ok(!(await p.$('#ty-ia')), 'éleveur : pas de saisie d’IA');
await p.click('label[for=ty-achat]'); await p.waitForTimeout(200);
await p.fill('#f-num', 'MA TEST-001'); await p.click('#entry button[type=submit]'); await p.waitForTimeout(1800);
ok(one(`select count(*) from animals where tag='MA TEST-001' and farm_id=5`) === 1, 'achat : animal créé sur le serveur');
ok(one(`select count(*) from events e join animals a on a.id=e.animal_id where a.tag='MA TEST-001' and e.type='achat'`) === 1, 'achat : événement enregistré');
ok((await p.evaluate(() => location.hash)).startsWith('#vache-'), 'achat : fiche de la nouvelle vache ouverte');
await shot('farm-cow');
// contrôle laitier (pesée) puis livraison
await H('controle-5'); await p.waitForTimeout(300);
const ctlCow = await p.$eval('.ctlrow', r => r.dataset.cow);
const R = `.ctlrow[data-cow="${ctlCow}"] `;
await p.fill(R + 'input[name=am]', '12,4'); await p.fill(R + 'input[name=pm]', '10,2'); await p.fill(R + 'input[name=fat]', '3,85'); await p.fill(R + 'input[name=scc]', '150');
await p.click('#ctl button[type=submit]'); await p.waitForTimeout(1800);
ok(one(`select count(*) from events where type='controle' and animal_id=${+ctlCow} and (data->>'am')::numeric=12.4 and (data->>'scc')::numeric=150 and created_by='${acc.farm[1]}'`) === 1, 'contrôle laitier enregistré sur le serveur');
ok((await p.evaluate(() => location.hash)) === '#lait-5', 'retour sur la production laitière de l’élevage');
await H('livraison-5'); await p.fill('#d-l', '412,5'); await p.click('#dlv button[type=submit]'); await p.waitForTimeout(1500);
ok(one(`select count(*) from milk_deliveries where farm_id=5 and litres=412.5 and created_by='${acc.farm[1]}'`) === 1, 'livraison de lait enregistrée sur le serveur');
await shot('farm-lait');
// reprise après rechargement (cache + session)
await p.reload(); await p.waitForTimeout(1500);
ok(!(await p.isVisible('#login')), 'session gardée après rechargement');
ok(await p.evaluate(() => document.documentElement.scrollWidth) <= 390, 'pas de défilement horizontal');
ok(errs.length === 0, 'aucune erreur JavaScript ' + errs.join(' | '));
await b.close(); srv.close();
console.log(fails ? `${fails} échec(s)` : 'Tous les tests passent'); process.exit(fails ? 1 : 0);
