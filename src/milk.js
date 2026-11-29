// Calculs de production laitière selon les règles de l'ICAR (International Committee for Animal Recording).
// - Lait du jour de contrôle : traite du matin + traite du soir (méthode A4). Une seule traite pesée : x 2 (méthode AT, estimation).
// - Lactation : méthode des intervalles (Test Interval Method, Fleischmann), méthode de référence de l'ICAR :
//     Lait = I0·M1 + I1·(M1+M2)/2 + … + In·Mn
//   I0 = jours entre vêlage et 1er contrôle, In = jours entre dernier contrôle et tarissement (ou jour 305).
//   Même calcul pour la matière grasse et les protéines (en kg).
// - Lait 305 jours : lactation arrêtée au 305e jour. Lactation en cours : cumul au dernier contrôle,
//   et projection à 305 j avec la courbe de lactation de Wilmink (y = a + b·e^(-0,05 t) + c·t), dès 3 contrôles :
//   courbe de la vache si elle décroît, sinon courbe de référence, recalée sur le dernier contrôle.
// - Lait corrigé énergie (ECM, formule de Sjaunja retenue par l'ICAR) : ECM = lait × (383·MG% + 242·MP% + 783,2) / 3140.
// - Cellules somatiques : seuil de 200 000 cellules/ml (mammite subclinique probable) ; score linéaire SCS = log2(CCS/100 000) + 3.

export const DIM_MIN = 5;          // contrôles des 4 premiers jours (colostrum) non retenus
export const MAX_GAP = 75;         // intervalle maximal admis entre deux contrôles mensuels (jours)
export const SCC_HIGH = 200;       // en milliers de cellules par ml
export const KG_PER_L = 1.03;      // densité du lait : 1 litre = 1,03 kg

const num = v => (v === '' || v == null || isNaN(+v)) ? null : +v;

// Lait du jour de contrôle (kg), à partir des pesées du matin et du soir.
export function dayYield(t) {
  const am = num(t.am), pm = num(t.pm), tot = num(t.kg);
  let kg = null, method = null;
  if (am != null && pm != null) { kg = am + pm; method = 'A4'; }
  else if (tot != null) { kg = tot; method = 'A4'; }
  else if (am != null || pm != null) { kg = 2 * (am ?? pm); method = 'AT'; }
  const fat = num(t.fat), prot = num(t.prot), scc = num(t.scc);
  return { kg, method, fat, prot, scc, fatKg: kg != null && fat != null ? kg * fat / 100 : null, protKg: kg != null && prot != null ? kg * prot / 100 : null,
    ecm: kg != null && fat != null && prot != null ? ecm(kg, fat, prot) : null };
}
export const ecm = (kg, fat, prot) => kg * (383 * fat + 242 * prot + 783.2) / 3140;
export const scs = scc => scc > 0 ? Math.log2(scc / 100) + 3 : null;

// Intégrale de la courbe « en escalier puis linéaire » de la méthode des intervalles, du jour 0 au jour E.
// pts : [{dim, v}] triés, v = valeur du jour (kg de lait, de matière grasse…)
export function timIntegral(pts, E) {
  if (!pts.length || E <= 0) return 0;
  let s = 0;
  const d1 = pts[0].dim;
  s += Math.min(d1, E) * pts[0].v;                             // I0 · M1
  for (let i = 0; i + 1 < pts.length; i++) {
    const a = pts[i], b = pts[i + 1];
    if (a.dim >= E) break;
    const hi = Math.min(b.dim, E), vb = a.v + (b.v - a.v) * (hi - a.dim) / (b.dim - a.dim);
    s += (hi - a.dim) * (a.v + vb) / 2;                          // Ii · (Mi + Mi+1) / 2
  }
  const last = pts[pts.length - 1];
  if (E > last.dim) s += (E - last.dim) * last.v;               // In · Mn
  return s;
}
// Valeur de la courbe au jour d (même convention)
function timAt(pts, d) {
  if (d <= pts[0].dim) return pts[0].v;
  for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1]; if (d <= b.dim) return a.v + (b.v - a.v) * (d - a.dim) / (b.dim - a.dim); }
  return pts[pts.length - 1].v;
}
// Production entre les jours de lactation d1 et d2 (pour la production estimée d'un mois)
export function timBetween(pts, d1, d2) { return timIntegral(pts, d2) - timIntegral(pts, d1); }

// Courbe de Wilmink ajustée par moindres carrés (k = 0,05), au moins 3 contrôles
export function wilmink(pts) {
  if (pts.length < 3) return null;
  const f = t => [1, Math.exp(-0.05 * t), t];
  const M = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], y = [0, 0, 0];
  for (const p of pts) { const x = f(p.dim); for (let i = 0; i < 3; i++) { y[i] += x[i] * p.v; for (let j = 0; j < 3; j++) M[i][j] += x[i] * x[j]; } }
  const s = solve3(M, y); if (!s) return null;
  const [a, b, c] = s, fn = t => Math.max(0, a + b * Math.exp(-0.05 * t) + c * t);
  if (!(fn(150) > 0)) return null;
  return { a, b, c, fn, integral: (t1, t2) => { let s = 0; for (let t = t1; t < t2; t++) s += (fn(t) + fn(t + 1)) / 2; return s; } };
}
function solve3(M, y) {
  const A = M.map((r, i) => r.concat(y[i]));
  for (let i = 0; i < 3; i++) {
    let p = i; for (let r = i + 1; r < 3; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r;
    if (Math.abs(A[p][i]) < 1e-9) return null;
    [A[i], A[p]] = [A[p], A[i]];
    for (let r = 0; r < 3; r++) if (r !== i) { const k = A[r][i] / A[i][i]; for (let c = i; c < 4; c++) A[r][c] -= k * A[i][c]; }
  }
  return [A[0][3] / A[0][0], A[1][3] / A[1][1], A[2][3] / A[2][2]];
}

// Courbe de référence (forme moyenne d'une lactation de vache laitière, Wilmink : a = 30, b = -14, c = -0,055)
const REF = (() => { const fn = t => Math.max(0, 30 - 14 * Math.exp(-0.05 * t) - 0.055 * t); return { fn, integral: (t1, t2) => { let s = 0; for (let t = t1; t < t2; t++) s += (fn(t) + fn(t + 1)) / 2; return s; } }; })();

// Remplit les taux manquants (MG, MP) par le contrôle le plus proche qui en a
function fillRate(tests, key) {
  const have = tests.filter(t => t[key] != null);
  if (!have.length) return null;
  return tests.map(t => t[key] != null ? t[key] : have.reduce((b, h) => Math.abs(h.dim - t.dim) < Math.abs(b.dim - t.dim) ? h : b)[key]);
}

// Résultat d'une lactation.
// calv : date du vêlage (jour), end : date de fin (tarissement, sortie ou vêlage suivant) ou null si en cours,
// tests : [{date, am, pm, kg, fat, prot, scc}], today : jour courant
export function lactation(calv, end, tests, today) {
  const T = tests.map(t => ({ ...t, ...dayYield(t), dim: t.date - calv }))
    .filter(t => t.kg != null && t.dim >= DIM_MIN && (end == null || t.date <= end)).sort((a, b) => a.dim - b.dim);
  const stop = end != null ? end - calv : null;                  // durée réelle si la lactation est finie
  const dimNow = (end != null ? end : today) - calv;
  const flags = [];
  if (T.length && T[0].dim > MAX_GAP) flags.push('late1');
  for (let i = 1; i < T.length; i++) if (T[i].dim - T[i - 1].dim > MAX_GAP) { flags.push('gap'); break; }
  if (T.some(t => t.method === 'AT')) flags.push('at');
  const r = { calv, end, tests: T, n: T.length, dimNow, flags, done: end != null || dimNow >= 305 };
  if (!T.length) return r;
  const milk = T.map(t => ({ dim: t.dim, v: t.kg }));
  const fatP = fillRate(T, 'fat'), protP = fillRate(T, 'prot');
  const fat = fatP && T.map((t, i) => ({ dim: t.dim, v: t.kg * fatP[i] / 100 }));
  const prot = protP && T.map((t, i) => ({ dim: t.dim, v: t.kg * protP[i] / 100 }));
  const last = T[T.length - 1];
  // Lactation finie : jusqu'au tarissement (In · Mn) ; en cours : jusqu'au dernier contrôle
  const E = stop != null ? stop : last.dim;
  const totE = pts => pts ? timIntegral(pts, E) : null;
  r.total = { milk: totE(milk), fat: totE(fat), prot: totE(prot), days: E };
  // Lait 305 j : réel si la lactation a duré au moins 305 j ou si elle est finie
  const E305 = Math.min(305, stop != null ? stop : Math.max(last.dim, Math.min(dimNow, 305)));
  const reach = stop != null || last.dim >= 305 || dimNow >= 305;
  if (reach) {
    const e3 = stop != null ? Math.min(305, stop) : 305;
    r.m305 = { milk: timIntegral(milk, e3), fat: fat && timIntegral(fat, e3), prot: prot && timIntegral(prot, e3), days: e3, kind: 'real' };
  } else {
    // projection : cumul au dernier contrôle + courbe de Wilmink recalée sur le dernier contrôle
    // Courbe propre à la vache si elle baisse après le dernier contrôle ; sinon courbe de référence (forme moyenne de Wilmink)
    const w = wilmink(milk);
    if (w) {
      const own = w.c < 0 && w.fn(305) < w.fn(last.dim);
      const shape = own ? w : REF;
      const k = last.kg / Math.max(0.1, shape.fn(last.dim));
      const add = Math.min(shape.integral(last.dim, 305) * k, last.kg * (305 - last.dim));
      const base = timIntegral(milk, last.dim), ratio = (base + add) / base;
      r.m305 = { milk: base + add, fat: fat && timIntegral(fat, last.dim) * ratio, prot: prot && timIntegral(prot, last.dim) * ratio, days: 305, kind: 'proj' };
      r.curve = w; r.projFn = d => d <= last.dim ? w.fn(d) : Math.min(last.kg, shape.fn(d) * k);
    }
  }
  if (!r.curve) r.curve = wilmink(milk);
  if (r.curve && !r.projFn) r.projFn = r.curve.fn;
  if (r.m305) { const m = r.m305; m.fatP = m.fat != null ? m.fat / m.milk * 100 : null; m.protP = m.prot != null ? m.prot / m.milk * 100 : null;
    m.ecm = m.fat != null && m.prot != null ? m.milk * (383 * m.fatP + 242 * m.protP + 783.2) / 3140 : null; }
  const pk = T.reduce((b, t) => t.kg > b.kg ? t : b, T[0]);
  r.peak = { kg: pk.kg, dim: pk.dim };
  r.last = last;
  r.avgDay = r.total.milk / Math.max(1, r.total.days);
  r.at = d => timAt(milk, d);
  const lim = stop != null ? stop : Math.max(last.dim, dimNow);
  r.between = (d1, d2) => { const lo = Math.max(0, d1), hi = Math.min(d2, lim); return hi > lo ? timBetween(milk, lo, hi) : 0; };
  r.e305 = E305;
  return r;
}

// Répartit des livraisons (période du … au …, litres) sur les jours [from, to]
export function deliveredBetween(dels, from, to) {
  let s = 0;
  for (const d of dels) {
    const lo = Math.max(d.from, from), hi = Math.min(d.to, to);
    if (hi < lo) continue;
    s += d.litres * (hi - lo + 1) / (d.to - d.from + 1);
  }
  return s;
}
