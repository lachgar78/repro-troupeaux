// Test de bout en bout du mode réel : base PostgreSQL locale + faux Supabase + navigateur (Playwright).
// Prérequis : PostgreSQL local, psql, Playwright. Variables : PGARGS (ex. "-h /var/lib/postgresql/rt -p 5499 -U postgres -d e2e")
// La base doit contenir supabase/tests/stub_auth.sql, supabase/migrations/0001_init.sql, 0002_lait.sql, 0003_techniciens.sql, 0004_nutrition.sql et les données de démonstration.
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
// ---------- Nutrition : demande du nutritionniste, double accord, stock, ration ----------
const NUTRI = ['0677777777', '00000000-0000-0000-0000-0000000000c1'];
su(`insert into advisors (id,name,company,kind) overriding system value values (1,'Samira Haddou','Nutri Conseil Maroc','conseil') on conflict do nothing; select 1`);
USERS[NUTRI[0] + '@tel.repro-troupeaux.local'] = { id: NUTRI[1], password: 'test1234' };
su(`insert into auth.users values ('${NUTRI[1]}') on conflict do nothing; insert into profiles(user_id,role,advisor_id,display_name) values ('${NUTRI[1]}','nutri',1,'nutri') on conflict do nothing; select 1`);
await logout(); await login(NUTRI[0]);
ok((await p.evaluate(() => location.hash)) === '#nutri', 'nutritionniste : accueil « Mes élevages »');
ok(await p.locator('a.li[href^="#alimentation-"]').count() === 0, 'nutritionniste : aucun élevage avant autorisation');
await H('nutrition'); await p.selectOption('#nu-farm', '5'); await p.click('#nu-req'); await p.waitForTimeout(1500);
ok(one(`select count(*) from nutrition_grants where advisor_id=1 and farm_id=5 and status='open' and not centre_ok and not farm_ok`) === 1, 'nutritionniste : demande d’accès enregistrée');
await logout(); await login(acc.farm[0]); await H('elevage-5');
ok(await p.locator('a.milkcard[href="#nutrition"]').count() === 1, 'éleveur : bandeau de demande à valider');
await H('nutrition'); await p.click('[data-ng=ok]'); await p.waitForTimeout(1500);
ok(one(`select farm_ok and not centre_ok from nutrition_grants where advisor_id=1 and farm_id=5 and status='open'`) === true, 'éleveur : accord enregistré, centre encore en attente');
ok(one(`select count(*) from rations`) === 0 && sql(NUTRI[1], `select coalesce(json_agg(1),'[]') from animals`).data.length === 0, 'nutritionniste : toujours aucun animal visible avec un seul accord');
await H('alimentation-5'); await p.click('a[data-feed=""]'); await p.waitForTimeout(300);
await p.fill('#fd-name', 'Ensilage de maïs'); await p.fill('#fd-qty', '12000'); await p.fill('#fd-dm', '31,5'); await p.fill('#fd-mat', '7,4'); await p.fill('#fd-adate', '2026-11-10'); await p.fill('#fd-lab', 'Labo test');
await p.click('#fd button[type=submit]'); await p.waitForTimeout(1500);
ok(one(`select count(*) from feed_stock where farm_id=5 and name='Ensilage de maïs' and qty_kg=12000 and dm_pct=31.5 and mat_pct=7.4 and analysis_date='2026-11-10' and lab='Labo test'`) === 1, 'éleveur : ingrédient et son analyse enregistrés');
await p.click('a[data-feed=""]'); await p.waitForTimeout(300); await p.fill('#fd-name', 'Paille de blé'); await p.click('#fd button[type=submit]'); await p.waitForTimeout(1500);
ok(one(`select count(*) from feed_stock where farm_id=5 and name='Paille de blé' and qty_kg is null and dm_pct is null`) === 1, 'éleveur : ingrédient sans quantité ni analyse accepté');
await logout(); await login(acc.admin[0]); await H('nutrition'); await p.click('[data-ng=ok]'); await p.waitForTimeout(1500);
ok(one(`select centre_ok and farm_ok from nutrition_grants where advisor_id=1 and farm_id=5 and status='open'`) === true, 'centre : accord enregistré, accès ouvert');
await logout(); await login(NUTRI[0]);
ok(await p.locator('a.li[href="#alimentation-5"]').count() === 1, 'nutritionniste : élevage visible après les deux accords');
await H('elevage-5'); ok((await p.evaluate(() => location.hash)) === '#nutri', 'nutritionniste : fiche reproduction de l’élevage refusée');
ok(sql(NUTRI[1], `select coalesce(json_agg(1),'[]') from animals where farm_id=5`).data.length > 0 && sql(NUTRI[1], `select coalesce(json_agg(type),'[]') from events where type::text in ('ia','diag')`).data.length === 0, 'nutritionniste : ni IA ni diagnostic visibles');
await H('lait-5'); ok(await p.locator('#ml-csv').count() === 1 && await p.locator('a[href="#controle-5"]').count() === 0, 'nutritionniste : production laitière en lecture seule');
await H('alimentation-5');
ok(await p.locator('a[data-feed=""]').count() === 0, 'nutritionniste : ne modifie pas les ingrédients de l’éleveur');
await p.click('a[data-lot=""]'); await p.waitForTimeout(300);
await p.fill('#ra-lot', 'Fraîches vêlées'); await p.fill('#ra-heads', '6');
await p.locator('.nu-row input[data-f=feed]').nth(0).fill('Ensilage de maïs'); await p.locator('.nu-row input[data-f=kg]').nth(0).fill('22');
await p.locator('.nu-row input[data-f=feed]').nth(1).fill('Tourteau de soja'); await p.locator('.nu-row input[data-f=kg]').nth(1).fill('2,5');
await p.fill('#ra-note', 'Concentré en 2 repas.');
await p.click('#ra button[type=submit]'); await p.waitForTimeout(1500);
ok(one(`select count(*) from rations where farm_id=5 and advisor_id=1 and lot='Fraîches vêlées' and heads=6 and jsonb_array_length(items)=2 and (items->1->>'kg')::numeric=2.5 and note='Concentré en 2 repas.' and created_by='${NUTRI[1]}'`) === 1, 'nutritionniste : ration du lot enregistrée sur le serveur');
ok((await p.evaluate(() => location.hash)) === '#alimentation-5' && (await p.textContent('main')).includes('Tourteau de soja'), 'ration affichée sur la page Alimentation');
await p.click('a[data-lot=""]'); await p.waitForTimeout(300); await p.fill('#ra-lot', 'Taries'); await p.locator('.nu-row input[data-f=feed]').nth(0).fill('Paille de blé'); await p.locator('.nu-row input[data-f=kg]').nth(0).fill('4');
await p.click('#ra button[type=submit]'); await p.waitForTimeout(1500);
await p.click('a[data-lot="Taries"]'); await p.waitForTimeout(300); await p.click('#ra-rm'); await p.waitForTimeout(1500);
ok(one(`select count(*) from rations where farm_id=5 and lot='Taries' and removed`) === 1 && await p.locator('a[data-lot="Taries"]').count() === 0, 'nutritionniste : lot retiré');
await p.reload(); await p.waitForTimeout(2500); await H('alimentation-5');
ok(await p.locator('a[data-lot="Fraîches vêlées"]').count() === 1 && await p.locator('a[data-lot="Taries"]').count() === 0, 'après rechargement : lot en cours affiché, lot retiré absent');
await shot('nutri-alim');
await logout(); await login(acc.farm[0]); await H('alimentation-5');
ok((await p.textContent('main')).includes('Tourteau de soja'), 'éleveur : voit la ration formulée');
await H('nutrition'); await p.click('[data-ng=no]'); await p.waitForTimeout(1500);
ok(one(`select status from nutrition_grants where advisor_id=1 and farm_id=5 order by id desc limit 1`) === 'revoked', 'éleveur : accès retiré');
ok(errs.length === 0, 'aucune erreur JavaScript ' + errs.join(' | '));
await b.close(); srv.close();
console.log(fails ? `${fails} échec(s)` : 'Tous les tests passent'); process.exit(fails ? 1 : 0);
