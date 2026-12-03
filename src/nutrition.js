// Rationnement des bovins laitiers : besoins et apports selon le système INRA (UFL, PDI), en version simplifiée.
// Les valeurs sont des repères pour le nutritionniste, qui les ajuste à chaque élevage.
//
// Besoins d'une vache laitière (par jour) :
//   entretien  UFL = 1,4 + 0,6 × PV/100          PDI (g) = 3,25 × PV^0,75
//   production UFL = 0,44 × lait à 4 % de MG       PDI (g) = 1,56 × TP (g/kg) × lait   (≈ 48 g/kg à 31 g/kg de TP)
//   lait à 4 % = lait × (0,4 + 0,15 × TB %)
//   ingestion repère (kg MS) = 0,025 × PV + 0,1 × lait
// Vache tarie en fin de gestation : entretien + 1,8 UFL et + 200 g PDI ; ingestion ≈ 1,8 % du PV.
// Génisse en croissance : UFL = 0,037 × PV^0,75 + 2,5 × GMQ ; PDI = 3,25 × PV^0,75 + 300 × GMQ ; ingestion ≈ 2,2 % du PV.
// Apports : kg bruts × MS % = kg MS ; UFL, PDIN, PDIE par kg MS ; PDI de la ration = min(PDIN, PDIE).
// Lait permis par l'énergie = (UFL apportées − entretien) / 0,44 ; par les protéines = (PDI apportées − entretien) / 48.

export const CATS_N = ['lact1', 'lact2', 'lact3', 'taries', 'genisses'];
export const LACT_CATS = ['lact1', 'lact2', 'lact3'];

// Valeurs indicatives (tables INRA, par kg de MS), à ajuster selon les analyses
export const FEED_LIB = [
  { fr: 'Ensilage de maïs', ar: 'سيلاج الذرة', kind: 'fourrage', dm: 32, ufl: 0.90, pdin: 45, pdie: 66 },
  { fr: 'Luzerne verte', ar: 'الفصة الخضراء', kind: 'fourrage', dm: 20, ufl: 0.80, pdin: 130, pdie: 95 },
  { fr: 'Foin de luzerne', ar: 'تبن الفصة', kind: 'fourrage', dm: 85, ufl: 0.65, pdin: 110, pdie: 85 },
  { fr: 'Bersim vert', ar: 'البرسيم الأخضر', kind: 'fourrage', dm: 14, ufl: 0.85, pdin: 115, pdie: 85 },
  { fr: "Foin d'avoine", ar: 'تبن الخرطال', kind: 'fourrage', dm: 85, ufl: 0.60, pdin: 50, pdie: 65 },
  { fr: 'Paille de blé', ar: 'تبن القمح', kind: 'fourrage', dm: 88, ufl: 0.42, pdin: 22, pdie: 44 },
  { fr: 'Orge grain', ar: 'حبوب الشعير', kind: 'concentre', dm: 87, ufl: 1.16, pdin: 80, pdie: 101 },
  { fr: 'Maïs grain', ar: 'حبوب الذرة', kind: 'concentre', dm: 87, ufl: 1.27, pdin: 82, pdie: 107 },
  { fr: 'Son de blé', ar: 'نخالة القمح', kind: 'concentre', dm: 87, ufl: 0.98, pdin: 115, pdie: 95 },
  { fr: 'Pulpe de betterave sèche', ar: 'لب الشمندر المجفف', kind: 'concentre', dm: 89, ufl: 1.02, pdin: 60, pdie: 100 },
  { fr: 'Tourteau de tournesol', ar: 'كسب عباد الشمس', kind: 'concentre', dm: 89, ufl: 0.80, pdin: 230, pdie: 120 },
  { fr: 'Tourteau de soja', ar: 'كسب الصوجا', kind: 'concentre', dm: 88, ufl: 1.20, pdin: 350, pdie: 260 },
  { fr: 'Aliment composé vache laitière', ar: 'علف مركب للأبقار الحلوب', kind: 'concentre', dm: 88, ufl: 1.00, pdin: 120, pdie: 110 },
  { fr: 'Minéraux et vitamines (CMV)', ar: 'معادن وفيتامينات', kind: 'mineral', dm: 95, ufl: 0, pdin: 0, pdie: 0 },
];

export function needs(cat, p) {
  const pv = +p.pv || (cat === 'genisses' ? 350 : 600), m75 = Math.pow(pv, 0.75);
  if (LACT_CATS.includes(cat)) {
    const milk = +p.milk || 0, tb = +p.tb || 4.0, tp = +p.tp || 3.2, m4 = milk * (0.4 + 0.15 * tb);
    const uflM = 1.4 + 0.6 * pv / 100, pdiM = 3.25 * m75;
    return { pv, milk, uflM, pdiM, ufl: uflM + 0.44 * m4, pdi: pdiM + 1.56 * tp * 10 * milk, dmi: 0.025 * pv + 0.1 * milk };
  }
  if (cat === 'taries') { const uflM = 1.4 + 0.6 * pv / 100, pdiM = 3.25 * m75; return { pv, uflM, pdiM, ufl: uflM + 1.8, pdi: pdiM + 200, dmi: 0.018 * pv }; }
  const gmq = +p.gmq || 0.7;
  return { pv, gmq, uflM: 0.037 * m75, pdiM: 3.25 * m75, ufl: 0.037 * m75 + 2.5 * gmq, pdi: 3.25 * m75 + 300 * gmq, dmi: 0.022 * pv };
}

export function supply(items) {
  let dm = 0, ufl = 0, pdin = 0, pdie = 0, cost = 0, conc = 0, fresh = 0;
  for (const it of items) {
    const kg = +it.kg || 0, ms = kg * (+it.dm || 0) / 100;
    fresh += kg; dm += ms; ufl += ms * (+it.ufl || 0); pdin += ms * (+it.pdin || 0); pdie += ms * (+it.pdie || 0);
    if (it.price) cost += kg * +it.price;
    if (it.kind === 'concentre') conc += ms;
  }
  return { fresh, dm, ufl, pdin, pdie, pdi: Math.min(pdin, pdie), cost, concPct: dm ? conc / dm * 100 : 0 };
}

// Bilan de la ration : couverture des besoins, lait permis, alertes
export function balance(cat, p, items) {
  const N = needs(cat, p), A = supply(items), out = { N, A, flags: [] };
  out.uflPct = N.ufl ? A.ufl / N.ufl * 100 : null;
  out.pdiPct = N.pdi ? A.pdi / N.pdi * 100 : null;
  out.dmPct = N.dmi ? A.dm / N.dmi * 100 : null;
  if (LACT_CATS.includes(cat)) {
    out.milkE = Math.max(0, (A.ufl - N.uflM) / (0.44 * (0.4 + 0.15 * (+p.tb || 4))));
    out.milkP = Math.max(0, (A.pdi - N.pdiM) / (1.56 * (+p.tp || 3.2) * 10));
  }
  if (A.dm && A.concPct > 50) out.flags.push('acid');
  if (A.dm && out.dmPct > 110) out.flags.push('dmHigh');
  if (A.dm && out.dmPct < 85) out.flags.push('dmLow');
  if (A.dm && A.pdin - A.pdie > 0.1 * A.pdie) out.flags.push('nExcess');
  if (A.dm && A.pdie - A.pdin > 0.05 * A.pdie) out.flags.push('nLack');
  if (out.uflPct != null && A.dm && out.uflPct < 95) out.flags.push('uflLow');
  if (out.pdiPct != null && A.dm && out.pdiPct < 95) out.flags.push('pdiLow');
  return out;
}

// Jours de stock : quantités / consommation journalière de toutes les catégories
export function autonomy(stock, rations, counts) {
  const use = new Map();
  for (const r of rations) { const n = counts[r.category] || 0; for (const it of r.items || []) { const k = String(it.feed || '').toLowerCase(); use.set(k, (use.get(k) || 0) + n * (+it.kg || 0)); } }
  return stock.map(s => { const d = use.get(String(s.name).toLowerCase()) || 0; return { ...s, perDay: d, days: d > 0 ? s.qty / d : null }; });
}
