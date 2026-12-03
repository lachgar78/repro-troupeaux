// Test rapide du mode démonstration (sans base) : chaque écran s'affiche sans erreur, en français et en arabe, sur téléphone.
// Lancer : npm run build (sans variables Supabase) puis npm test
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { startServer } from './fake-supabase.mjs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const here = path.dirname(fileURLToPath(import.meta.url));
const { srv } = await startServer({ port: 5481, dist: path.join(here, '..', 'dist'), pgArgs: [] });
const b = await chromium.launch(); let fails = 0;
for (const lang of ['fr', 'ar']) for (const role of ['admin', 'tech-2', 'farm-5', 'nutri-1']) {
  const p = await b.newPage({ viewport: { width: 390, height: 844 } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://127.0.0.1:5481/'); await p.waitForTimeout(600);
  await p.selectOption('#role', role); await p.waitForTimeout(200);
  if (lang === 'ar') { await p.click('#langbtn'); await p.waitForTimeout(200); }
  for (const h of ['nutri', 'nutrition', 'alimentation-5', 'aliment-5', 'ration-5', 'fiche-conseiller', 'fiche-conseiller-1', 'tableau', 'elevages', 'elevage-5', 'vache-60', 'techniciens', 'technicien-2', 'a-faire', 'saisie', 'alertes', 'inventaire', 'acces', 'carte', 'lait', 'lait-5', 'lait-6', 'controle-5', 'controle-6', 'livraison-5', 'livraison-6', 'fiche-elevage', 'fiche-elevage-5', 'fiche-technicien', 'fiche-technicien-2', 'retrait-technicien-2', 'rapport-inventaire', 'rapport-inventaire-5']) {
    await p.evaluate(h => location.hash = h, h); await p.waitForTimeout(120);
    const w = await p.evaluate(() => document.documentElement.scrollWidth);
    if (w > 390) { errs.push(h + ' largeur ' + w); }
  }
  console.log((errs.length ? 'FAIL ' : 'OK   ') + lang + ' ' + role + (errs.length ? ' ' + errs.join(' | ') : ''));
  if (errs.length) fails++; await p.close();
}
await b.close(); srv.close(); process.exit(fails ? 1 : 0);
