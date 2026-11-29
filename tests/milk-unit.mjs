// Vérifie les calculs ICAR (méthode des intervalles, 305 j, ECM, projection) sur des exemples calculés à la main.
import { lactation, timIntegral, ecm, dayYield, deliveredBetween } from '../src/milk.js';
let fails = 0; const ok = (c, m) => { console.log((c ? 'OK   ' : 'FAIL ') + m); if (!c) fails++; };
const near = (a, b, e = 0.5) => Math.abs(a - b) <= e;
// Lactation finie : contrôles j20 30 kg, j50 32 kg, j80 28 kg, tarie à j100
// TIM = 20·30 + 30·(30+32)/2 + 30·(32+28)/2 + 20·28 = 600 + 930 + 900 + 560 = 2990 kg
const L1 = lactation(1000, 1100, [{ date: 1020, kg: 30, fat: 4, prot: 3.2 }, { date: 1050, kg: 32, fat: 3.6, prot: 3.0 }, { date: 1080, kg: 28, fat: 4.0, prot: 3.3 }], 2000);
ok(near(L1.total.milk, 2990), 'méthode des intervalles, lactation tarie à 100 j : ' + L1.total.milk.toFixed(1) + ' kg (attendu 2990)');
ok(L1.m305.kind === 'real' && near(L1.m305.milk, 2990), 'lait 305 j = lactation complète si tarie avant 305 j');
// MG : 20·1,2 + 30·(1,2+1,152)/2 + 30·(1,152+1,12)/2 + 20·1,12 = 24 + 35,28 + 34,08 + 22,4 = 115,76
ok(near(L1.m305.fat, 115.76, 0.05), 'matière grasse en kg par la même méthode : ' + L1.m305.fat.toFixed(2));
// 305 j tronqués : contrôles tous les 30 j jusqu'à j330, 20 kg constant, tarie à 340 => 305 × 20 = 6100
const tests = []; for (let d = 30; d <= 330; d += 30) tests.push({ date: 5000 + d, am: 10, pm: 10 });
const L2 = lactation(5000, 5340, tests, 9000);
ok(near(L2.m305.milk, 6100) && near(L2.total.milk, 6800), 'lait 305 j tronqué (6100) et total (6800) : ' + L2.m305.milk.toFixed(0) + ' / ' + L2.total.milk.toFixed(0));
ok(near(ecm(30, 4.0, 3.2), 30 * (1532 + 774.4 + 783.2) / 3140, 0.001), 'ECM formule de Sjaunja');
ok(dayYield({ am: 12 }).kg === 24 && dayYield({ am: 12 }).method === 'AT', 'une seule traite pesée : x 2 (méthode AT)');
ok(lactation(0, null, [{ date: 3, kg: 40 }, { date: 20, kg: 30 }], 30).n === 1, 'contrôle des 4 premiers jours écarté (colostrum)');
// Projection sur une courbe de Wilmink exacte : doit retrouver l'intégrale de la courbe
const W = t => 20 + (-12) * Math.exp(-0.05 * t) - 0.04 * t; const tw = []; for (let d = 15; d <= 135; d += 30) tw.push({ date: d, kg: W(d) });
const L3 = lactation(0, null, tw, 140); let exact = 0; for (let t = 0; t < 305; t++) exact += (W(t) + W(t + 1)) / 2;
ok(L3.m305.kind === 'proj' && Math.abs(L3.m305.milk - exact) / exact < 0.03, 'projection 305 j (Wilmink) à moins de 3 % : ' + L3.m305.milk.toFixed(0) + ' / ' + exact.toFixed(0));
ok(near(deliveredBetween([{ from: 0, to: 29, litres: 3000 }], 10, 19), 1000), 'livraison mensuelle répartie par jour');
process.exit(fails ? 1 : 0);
