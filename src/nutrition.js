// Alimentation : l'application ne calcule pas les rations. L'éleveur déclare ses ingrédients (et, s'il les a, leurs analyses) ;
// le nutritionniste propose sa propre ration pour chaque lot d'animaux (texte libre : ingrédients et kg bruts par animal et par jour).

// Stades du troupeau, donnés au nutritionniste à titre d'information pour constituer ses lots
export const STAGES = ['lact1', 'lact2', 'lact3', 'taries', 'genisses'];

// Noms d'ingrédients courants, proposés à la saisie (l'éleveur peut en écrire d'autres)
export const FEED_NAMES = [
  { fr: 'Ensilage de maïs', ar: 'سيلاج الذرة', kind: 'fourrage' },
  { fr: 'Luzerne verte', ar: 'الفصة الخضراء', kind: 'fourrage' },
  { fr: 'Foin de luzerne', ar: 'تبن الفصة', kind: 'fourrage' },
  { fr: 'Bersim vert', ar: 'البرسيم الأخضر', kind: 'fourrage' },
  { fr: "Foin d'avoine", ar: 'تبن الخرطال', kind: 'fourrage' },
  { fr: 'Paille de blé', ar: 'تبن القمح', kind: 'fourrage' },
  { fr: 'Orge grain', ar: 'حبوب الشعير', kind: 'concentre' },
  { fr: 'Maïs grain', ar: 'حبوب الذرة', kind: 'concentre' },
  { fr: 'Son de blé', ar: 'نخالة القمح', kind: 'concentre' },
  { fr: 'Pulpe de betterave sèche', ar: 'لب الشمندر المجفف', kind: 'concentre' },
  { fr: 'Tourteau de tournesol', ar: 'كسب عباد الشمس', kind: 'concentre' },
  { fr: 'Tourteau de soja', ar: 'كسب الصوجا', kind: 'concentre' },
  { fr: 'Aliment composé vache laitière', ar: 'علف مركب للأبقار الحلوب', kind: 'concentre' },
  { fr: 'Minéraux et vitamines (CMV)', ar: 'معادن وفيتامينات', kind: 'mineral' },
];

// Une analyse est renseignée si au moins une valeur est saisie
export const hasAnalysis = f => ['dm', 'mat', 'cb', 'ufl', 'pdin', 'pdie'].some(k => f[k] != null);

// Ration en cours de chaque lot : la dernière version enregistrée, lots retirés exclus
export function currentRations(rations, farm) {
  const by = new Map();
  for (const r of rations) {
    if (r.farm !== farm) continue;
    const k = String(r.lot || '').trim().toLowerCase(), cur = by.get(k);
    const at = x => x.at != null ? x.at : x.date * 864e5;
    if (!cur || at(r) > at(cur) || (at(r) === at(cur) && String(r.id) > String(cur.id))) by.set(k, r);
  }
  return [...by.values()].filter(r => !r.removed).sort((a, b) => String(a.lot).localeCompare(String(b.lot), 'fr'));
}
