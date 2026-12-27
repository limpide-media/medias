// Calculs des outils de Limpide. Ce module sert deux fois : à la construction, pour écrire le résultat
// de départ dans la page, et dans le navigateur, pour le recalculer. Rien n'est envoyé ni enregistré.
const FINE = "\u202f", INSEC = "\u00a0";
const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

export const entier = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, FINE);
export const euros = (n) => `${n < 0 ? "−" : ""}${entier(Math.abs(n))}${INSEC}€`;
export const pourcent = (n, d = 2) => `${String(Number(n.toFixed(d))).replace(".", ",")}${INSEC}%`;
export const ans = (n) => `${n}${INSEC}${n > 1 ? "ans" : "an"}`;
// Petits montants, au centime près
export const centimes = (n) => (n >= 100 ? euros(n) : `${n.toFixed(2).replace(".", ",")}${INSEC}€`);
export const duree = (m) => { const a = Math.floor(m / 12), r = m % 12; return [a ? ans(a) : "", r ? `${r}${INSEC}mois` : ""].filter(Boolean).join(" et ") || `0${INSEC}mois`; };
const borne = (v, min, max) => Math.min(max, Math.max(min, v));

// ---------- Graphiques (SVG sans style en ligne, dessinés par la page et par le serveur)
export function histogramme(annees) {
  const max = Math.max(1, ...annees.map((a) => a.total)), n = annees.length, l = 1000 / n, e = Math.min(6, l * 0.18);
  const barres = annees.map((a, i) => {
    const hv = (a.verse / max) * 294, hi = (Math.max(0, a.total - a.verse) / max) * 294, x = (i * l + e / 2).toFixed(1), w = (l - e).toFixed(1);
    return `<rect class="g-v" x="${x}" y="${(300 - hv).toFixed(1)}" width="${w}" height="${hv.toFixed(1)}" rx="2"/><rect class="g-i" x="${x}" y="${(298 - hv - hi).toFixed(1)}" width="${w}" height="${hi.toFixed(1)}" rx="3"/>`;
  }).join("");
  return `<svg class="graphe" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true" focusable="false">${barres}</svg>`;
}
export function courbes(a, b) {
  const tout = [...a, ...b], max = Math.max(1, ...tout), min = Math.min(0, ...tout), n = a.length - 1;
  const p = (s) => s.map((v, i) => `${((i / n) * 1000).toFixed(1)},${(296 - ((v - min) / (max - min)) * 290).toFixed(1)}`).join(" ");
  const zero = (296 - ((0 - min) / (max - min)) * 290).toFixed(1);
  return `<svg class="graphe" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true" focusable="false"><line class="g-0" x1="0" x2="1000" y1="${zero}" y2="${zero}"/><polyline class="g-b" points="${p(b)}"/><polyline class="g-a" points="${p(a)}"/></svg>`;
}
export function repartition(parts) {
  const total = parts.reduce((s, x) => s + x, 0) || 1; let x = 0;
  const r = parts.map((v, i) => { const l = (v / total) * 1000, d = `<rect class="g-${i}" x="${x.toFixed(1)}" y="0" width="${Math.max(0, l - 4).toFixed(1)}" height="28" rx="6"/>`; x += l; return v > 0 ? d : ""; }).join("");
  return `<svg class="ruban" viewBox="0 0 1000 28" preserveAspectRatio="none" aria-hidden="true" focusable="false">${r}</svg>`;
}

// Deux barres horizontales comparées, chacune avec son nom et son montant
export function comparaison(lignes) {
  const max = Math.max(1, ...lignes.map(([, n]) => n));
  return lignes.map(([nom, n], i) => `<div class="paire-barre"><span>${nom}</span><svg class="ruban" viewBox="0 0 1000 28" preserveAspectRatio="none" aria-hidden="true" focusable="false"><rect class="g-${i + 1}" x="0" y="0" width="${Math.max(4, (n / max) * 1000).toFixed(1)}" height="28" rx="6"/></svg><span>${euros(n)}</span></div>`).join("");
}

// ---------- Intérêts composés : versements en fin de mois, taux annuel converti en taux mensuel équivalent
export function interets({ cap, ver, tx, an, inf }) {
  const r = Math.pow(1 + tx / 100, 1 / 12) - 1;
  const apres = (m) => cap * Math.pow(1 + r, m) + (r ? (ver * (Math.pow(1 + r, m) - 1)) / r : ver * m);
  const annees = Array.from({ length: an }, (_, i) => ({ verse: cap + ver * 12 * (i + 1), total: apres(12 * (i + 1)) }));
  const total = apres(12 * an), verse = cap + ver * 12 * an;
  return { total, verse, gain: Math.max(0, total - verse), reel: total / Math.pow(1 + inf / 100, an), annees };
}

// ---------- Crédit
export const mensualiteHors = (montant, taux, mois) => { const t = taux / 1200; return t ? (montant * t) / (1 - Math.pow(1 + t, -mois)) : montant / mois; };
export function mensualite({ montant, taux, duree, assurance }) {
  const m = duree * 12, hors = mensualiteHors(montant, taux, m), assu = (montant * assurance) / 1200;
  return { hors, assurance: assu, avec: hors + assu, interets: hors * m - montant, coutAssurance: assu * m, plus: mensualiteHors(montant, taux + 0.25, m) - hors, moins: hors - mensualiteHors(montant, Math.max(0, taux - 0.25), m) };
}
export function emprunt({ revenus, encours, duree, taux, assurance }) {
  const max = revenus * 0.35 - encours, m = duree * 12;
  if (max <= 0) return { max: 0, capital: 0, interets: 0, atteint: true };
  const facteur = mensualiteHors(1, taux, m), capital = max / (facteur + assurance / 1200);
  return { max, capital, interets: capital * facteur * m - capital, atteint: false };
}

// ---------- Frais de notaire. Émoluments : barème national 2026. Droits : taux voté par chaque département.
export const TRANCHES_NOTAIRE = [[6500, 3.87], [17000, 1.596], [60000, 1.064], [Infinity, 0.799]];
export function emoluments(prix) {
  let bas = 0, total = 0;
  for (const [haut, taux] of TRANCHES_NOTAIRE) { if (prix > bas) total += ((Math.min(prix, haut) - bas) * taux) / 100; bas = haut; }
  return total * 1.2; // TVA comprise
}
export const tauxDroits = (departement) => departement + 1.2 + departement * 0.0237;
export function notaire({ prix, neuf, departement, primo }) {
  const base = neuf ? prix / 1.2 : prix;
  const taux = neuf ? 0.715 : tauxDroits(primo ? Math.min(departement, 4.5) : departement);
  const droits = (base * taux) / 100, honoraires = emoluments(prix), securite = Math.max(15, base * 0.001), debours = 1200;
  const total = droits + honoraires + securite + debours;
  return { taux, droits, honoraires, securite, debours, total, part: (total / prix) * 100 };
}

// ---------- Impôt sur le revenu : barème 2026, revenus de 2025
export const BAREME = [[11600, 0], [29579, 11], [84577, 30], [181917, 41], [Infinity, 45]];
const DEMI_PART = 1807, PARENT_ISOLE = 4262;
export const parPart = (q) => { let bas = 0, t = 0; for (const [haut, taux] of BAREME) { if (q > bas) t += ((Math.min(q, haut) - bas) * taux) / 100; bas = haut; } return t; };
export const tranche = (q) => BAREME.find(([haut]) => q <= haut)[1];
export function impot({ revenu, couple, enfants, isole }) {
  const base = couple ? 2 : 1, seulAvecEnfant = !couple && isole && enfants > 0;
  const parts = base + Math.min(enfants, 2) * 0.5 + Math.max(0, enfants - 2) + (seulAvecEnfant ? 0.5 : 0);
  const sans = parPart(revenu / base) * base, avec = parPart(revenu / parts) * parts;
  const demi = (parts - base) * 2;
  const plafond = seulAvecEnfant ? PARENT_ISOLE + Math.max(0, demi - 2) * DEMI_PART : demi * DEMI_PART;
  const plafonne = sans - avec > plafond, brut = plafonne ? sans - plafond : avec;
  const [seuil, max] = couple ? [3277, 1483] : [1982, 897];
  const decote = brut > 0 && brut < seuil ? Math.min(brut, Math.max(0, max - brut * 0.4525)) : 0;
  const net = Math.round(brut - decote), quotient = revenu / (plafonne ? base : parts);
  let bas = 0; const marches = BAREME.map(([haut, taux]) => { const m = Math.max(0, Math.min(revenu / parts, haut) - bas); bas = haut; return { taux, montant: m * parts, impot: (m * parts * taux) / 100 }; }).filter((x) => x.montant > 0);
  return { parts, brut, decote, net, plafonne, avantage: sans - brut, moyen: revenu > 0 ? (net / revenu) * 100 : 0, tmi: tranche(quotient), marches };
}

// ---------- Budget 50/30/20
export function budget({ revenu, besoins, envies }) {
  const cible = { besoins: revenu * 0.5, envies: revenu * 0.3, epargne: revenu * 0.2 };
  return { cible, reste: revenu - besoins - envies, reel: { besoins, envies } };
}

// ---------- Âge légal et trimestres, régime général, retraites à partir du 1er septembre 2026
export const GENERATIONS = [
  ["1963 à mars 1965", [62, 9], 170], ["Avril à décembre 1965", [63, 0], 171], ["1966", [63, 3], 172],
  ["1967", [63, 6], 172], ["1968", [63, 9], 172], ["1969 et après", [64, 0], 172],
];
export function retraite({ mois, annee }) {
  const i = annee < 1965 || (annee === 1965 && mois <= 3) ? 0 : annee === 1965 ? 1 : annee >= 1969 ? 5 : annee - 1964;
  const [, [a, m], trimestres] = GENERATIONS[i];
  const atteint = (x, y) => { const t = (annee + x) * 12 + (mois - 1) + y; return `${MOIS[t % 12]} ${Math.floor(t / 12)}`; };
  return { a, m, trimestres, date: atteint(a, m), plein: atteint(67, 0) };
}

// ---------- Acheter ou louer : patrimoine de chacun, année après année
export function acheterLouer({ prix, apport, taux, duree, loyer, frais, charges, evoPrix, evoLoyer, rendement }) {
  const emprunte = Math.max(0, prix * (1 + frais / 100) - apport), mens = mensualiteHors(emprunte, taux, duree * 12);
  const t = taux / 1200, r = Math.pow(1 + rendement / 100, 1 / 12) - 1, horizon = 30;
  let du = emprunte, placeA = Math.max(0, apport - prix * (1 + frais / 100)), placeL = apport, l = loyer;
  const achat = [prix + placeA - emprunte], location = [apport];
  let croise = null;
  for (let a = 1; a <= horizon; a++) {
    const chargesMois = (prix * Math.pow(1 + evoPrix / 100, a - 1) * charges) / 1200;
    for (let m = 1; m <= 12; m++) {
      const paye = (a - 1) * 12 + m <= duree * 12 ? mens : 0;
      if (paye) du = Math.max(0, du * (1 + t) - paye);
      const ecart = paye + chargesMois - l; // ce que l'un dépense en moins, il le place
      placeL = placeL * (1 + r) + Math.max(0, ecart);
      placeA = placeA * (1 + r) + Math.max(0, -ecart);
    }
    achat.push(prix * Math.pow(1 + evoPrix / 100, a) - du + placeA);
    location.push(placeL);
    if (croise === null && achat[a] >= location[a]) croise = a;
    l *= 1 + evoLoyer / 100;
  }
  return { emprunte, mens, charges: (prix * charges) / 1200, achat, location, croise };
}

// ---------- Objectif d'épargne : versement mensuel nécessaire pour atteindre une somme à une date
export function objectif({ but, deja, mois, taux }) {
  const r = Math.pow(1 + taux / 100, 1 / 12) - 1, f = Math.pow(1 + r, mois);
  const manque = but - deja * f, versement = manque <= 0 ? 0 : r ? (manque * r) / (f - 1) : manque / mois;
  const verse = versement * mois;
  return { versement, verse, interets: Math.max(0, (manque <= 0 ? deja * f : but) - deja - verse), atteint: manque <= 0, final: manque <= 0 ? deja * f : but };
}

// ---------- Réserve de précaution : de 2 à 6 mois de revenus, selon la situation
export function reserve({ revenu, variable, enfants, proprietaire, voiture, deja, versement }) {
  const mois = Math.min(6, 2 + (variable ? 2 : 0) + (enfants > 0 ? 1 : 0) + (proprietaire ? 1 : 0) + (voiture ? 1 : 0));
  const cible = revenu * mois, manque = Math.max(0, cible - deja);
  return { mois, cible, manque, delai: manque === 0 ? 0 : versement > 0 ? Math.ceil(manque / versement) : null };
}

// ---------- Découvert et crédit renouvelable
export function decouvert({ montant, jours, taux, operations, tauxCredit, mois }) {
  const agios = (montant * taux * jours) / 36500, commissions = Math.min(80, operations * 8);
  const mens = mensualiteHors(montant, tauxCredit, mois);
  return { agios, commissions, total: agios + commissions, mens, credit: mens * mois - montant };
}

// ---------- Remboursement anticipé d'un crédit à taux fixe. Indemnité : six mois d'intérêts, 3 % du capital restant au plus.
export function anticipe({ restant, taux, mois, somme, reduire, indemnite }) {
  const t = taux / 1200, paye = Math.min(somme, restant), mens = mensualiteHors(restant, taux, mois);
  const ira = indemnite ? Math.min((paye * t) * 6, restant * 0.03) : 0;
  const avant = mens * mois - restant, reste = restant - paye;
  let apres = 0, moisApres = mois, mensApres = mens;
  if (reste <= 0) { moisApres = 0; mensApres = 0; }
  else if (reduire === "duree") {
    const n = t ? -Math.log(1 - (reste * t) / mens) / Math.log(1 + t) : reste / mens;
    moisApres = Math.ceil(n - 1e-9); apres = mens * n - reste;
  } else { mensApres = mensualiteHors(reste, taux, mois); apres = mensApres * mois - reste; }
  return { paye, mens, mensApres, moisApres, gagnes: mois - moisApres, ira, economie: avant - apres, net: avant - apres - ira };
}

// ---------- Droits de donation et de succession (article 777 du Code général des impôts)
const LIGNE_DIRECTE = [[8072, 5], [12109, 10], [15932, 15], [552324, 20], [902838, 30], [1805677, 40], [Infinity, 45]];
const EPOUX = [[8072, 5], [15932, 10], [31865, 15], [552324, 20], [902838, 30], [1805677, 40], [Infinity, 45]];
// Lien : [abattement donation, abattement succession, barème, don d'argent familial possible]
export const LIENS = {
  1: ["Enfant", 100000, 100000, LIGNE_DIRECTE, true],
  2: ["Petit-enfant", 31865, 1594, LIGNE_DIRECTE, true],
  3: ["Arrière-petit-enfant", 5310, 1594, LIGNE_DIRECTE, true],
  4: ["Père ou mère", 100000, 100000, LIGNE_DIRECTE, false],
  5: ["Époux, épouse ou partenaire de PACS", 80724, Infinity, EPOUX, false],
  6: ["Frère ou sœur", 15932, 15932, [[24430, 35], [Infinity, 45]], false],
  7: ["Neveu ou nièce", 7967, 7967, [[Infinity, 55]], false],
  8: ["Autre personne, concubin compris", 0, 1594, [[Infinity, 60]], false],
};
export const droitsPar = (base, bareme) => { let bas = 0, t = 0; for (const [haut, taux] of bareme) { if (base > bas) t += ((Math.min(base, haut) - bas) * taux) / 100; bas = haut; } return t; };
export function transmission({ mode, lien, montant, deja, argent, handicap }) {
  const [, don, deces, bareme, argentPossible] = LIENS[lien], succession = mode === "succession";
  if (succession && deces === Infinity) return { exonere: true, abattement: montant, imposable: 0, droits: 0, net: montant, marches: [] };
  const plein = (succession ? deces : don) + (handicap ? 159325 : 0), familial = !succession && argent && argentPossible ? Math.min(montant, 31865) : 0;
  const reste = Math.max(0, plein - deja), dejaTaxe = Math.max(0, deja - plein), part = montant - familial;
  const abattement = Math.min(part, reste) + familial, imposable = Math.max(0, montant - abattement);
  const droits = Math.round(droitsPar(dejaTaxe + imposable, bareme) - droitsPar(dejaTaxe, bareme));
  let bas = 0; const marches = bareme.map(([haut, taux]) => { const m = Math.max(0, Math.min(dejaTaxe + imposable, haut) - Math.max(bas, dejaTaxe)); bas = haut; return { taux, montant: m, impot: (m * taux) / 100 }; }).filter((x) => x.montant > 0);
  return { exonere: false, abattement, imposable, droits, net: montant - droits, marches };
}

// ---------- Flat tax ou barème, sur les revenus de placement d'une année
export function placements({ dividendes, interets: i, plusvalues, tmi }) {
  const total = dividendes + i + plusvalues, sociaux = total * 0.186;
  const forfait = total * 0.128 + sociaux, bareme = ((dividendes * 0.6 + i + plusvalues) * tmi) / 100 + sociaux;
  return { total, forfait, bareme, csg: (total * 0.068 * tmi) / 100, ecart: forfait - bareme };
}

// ---------- Versement sur un PER : impôt en moins à l'entrée, impôt à la sortie en capital
export function versementPer({ versement, revenu, tmi, tmiRetraite, an, rendement }) {
  const plafond = Math.min(37680, Math.max(4710, revenu * 0.1)), deduit = Math.min(versement, plafond), non = versement - deduit;
  const final = versement * Math.pow(1 + rendement / 100, an), gains = final - versement, surGains = gains * 0.314;
  const economie = (deduit * tmi) / 100, sortie = (deduit * tmiRetraite) / 100;
  return { plafond, deduit, non, economie, effort: versement - economie, final, gains, impotSortie: sortie + surGains, net: final - sortie - surGains, sansDeduction: final - surGains, avantage: economie - sortie };
}

// ---------- Patrimoine net
export function patrimoine({ comptes, assurance, bourse, logement, biens, creditLogement, autresCredits }) {
  const placementsLongs = assurance + bourse, reel = logement + biens, brut = comptes + placementsLongs + reel, dettes = creditLogement + autresCredits;
  return { brut, dettes, net: brut - dettes, parts: [comptes, placementsLongs, reel], mobilisable: brut > 0 ? (comptes / brut) * 100 : 0 };
}

// ---------- Deux offres d'épargne : l'effet des frais, à rendement identique
export function offre({ cap, ver, an, rendement, entree, gestion, fixe }) {
  const r = Math.pow((1 + rendement / 100) * (1 - gestion / 100), 1 / 12) - 1, serie = [cap * (1 - entree / 100)];
  let c = serie[0];
  for (let m = 1; m <= an * 12; m++) { c = c * (1 + r) + ver * (1 - entree / 100); if (m % 12 === 0) { c = Math.max(0, c - fixe); serie.push(c); } }
  return { total: c, serie };
}

// ---------- Ce que chaque outil affiche. `html` : graphiques ; tout le reste est du texte.
const v = (x, min, max, defaut) => (Number.isFinite(x) ? borne(x, min, max) : defaut);
export const outils = {
  "interets-composes": (x) => {
    const p = { cap: v(x.cap, 0, 1e7, 0), ver: v(x.ver, 0, 1e5, 100), tx: v(x.tx, 0, 15, 5), an: Math.round(v(x.an, 1, 50, 30)), inf: v(x.inf, 0, 10, 2) }, r = interets(p);
    return { texte: { apres: `Après ${ans(p.an)}`, total: euros(r.total), reel: `Soit ${euros(r.reel)} en euros d’aujourd’hui, avec ${pourcent(p.inf)} d’inflation par an.`, verse: `Versé : ${euros(r.verse)}`, gain: `Intérêts : ${euros(r.gain)}` }, html: { graphe: histogramme(r.annees) } };
  },
  mensualite: (x) => {
    const p = { montant: v(x.montant, 0, 1e7, 200000), taux: v(x.taux, 0, 15, 3.37), duree: Math.round(v(x.duree, 1, 30, 20)), assurance: v(x.assurance, 0, 2, 0) }, r = mensualite(p);
    return { texte: { mens: euros(r.hors), avec: p.assurance ? `Avec l’assurance : ${euros(r.avec)} par mois.` : "Hors assurance.", interets: euros(r.interets), total: euros(p.montant + r.interets + r.coutAssurance), coutAssurance: euros(r.coutAssurance), plus: `+${euros(r.plus)} par mois`, moins: `−${euros(r.moins)} par mois` }, html: { graphe: repartition([p.montant, r.interets, r.coutAssurance]) } };
  },
  "capacite-emprunt": (x) => {
    const p = { revenus: v(x.revenus, 0, 1e6, 3000), encours: v(x.encours, 0, 1e6, 0), duree: Math.round(v(x.duree, 5, 25, 25)), taux: v(x.taux, 0, 15, 3.57), assurance: v(x.assurance, 0, 2, 0) }, r = emprunt(p);
    return { texte: { capital: euros(r.capital), max: euros(r.max), interets: euros(r.interets), note: r.atteint ? "Avec ces crédits en cours, la règle des 35 % est déjà atteinte." : `Sur ${ans(p.duree)}, à ${pourcent(p.taux)}${p.assurance ? `, avec ${pourcent(p.assurance)} d’assurance` : ", hors assurance"}.` } };
  },
  "frais-de-notaire": (x) => {
    const p = { prix: v(x.prix, 0, 1e8, 250000), neuf: x.type === "neuf", departement: v(x.departement, 1, 5, 5), primo: Boolean(x.primo) }, r = p.prix ? notaire(p) : { total: 0, part: 0, droits: 0, honoraires: 0, securite: 0, debours: 0, taux: 0 };
    return { texte: { total: euros(r.total), part: `Environ ${pourcent(r.part, 1)} du prix.`, droits: euros(r.droits), taux: `Droits de mutation : ${pourcent(r.taux, 3)}`, honoraires: euros(r.honoraires), autres: euros(r.securite + r.debours) }, html: { graphe: repartition([r.droits, r.honoraires, r.securite + r.debours]) } };
  },
  "impot-revenu": (x) => {
    const p = { revenu: v(x.revenu, 0, 1e7, 30000), couple: x.foyer === "couple", isole: x.foyer === "isole", enfants: Math.round(v(x.enfants, 0, 10, 0)) }, r = impot(p);
    const lignes = r.marches.map((m) => `<li><span>${pourcent(m.taux)}</span><span>${euros(m.montant)}</span><span>${euros(m.impot)}</span></li>`).join("");
    return { texte: { net: euros(r.net), moyen: pourcent(r.moyen, 1), tmi: pourcent(r.tmi), parts: `${String(r.parts).replace(".", ",")}${INSEC}${r.parts >= 2 ? "parts" : "part"}`, note: [r.decote > 0 ? `Décote de ${euros(r.decote)} déduite.` : "", r.plafonne ? "L’avantage lié aux enfants atteint son plafond." : r.parts > (p.couple ? 2 : 1) && r.avantage > 0 ? `Les parts en plus réduisent l’impôt de ${euros(r.avantage)}.` : ""].filter(Boolean).join(" ") }, html: { marches: lignes } };
  },
  "budget-50-30-20": (x) => {
    const p = { revenu: v(x.revenu, 0, 1e6, 2000), besoins: v(x.besoins, 0, 1e6, 0), envies: v(x.envies, 0, 1e6, 0) }, r = budget(p), saisi = p.besoins + p.envies > 0;
    const ecart = (reel, cible) => (Math.abs(reel - cible) < 1 ? "au niveau du repère" : reel > cible ? `${euros(reel - cible)} au-dessus du repère` : `${euros(cible - reel)} sous le repère`);
    return { texte: { besoins: euros(r.cible.besoins), envies: euros(r.cible.envies), epargne: euros(r.cible.epargne), an: `Soit ${euros(r.cible.epargne * 12)} d’épargne en un an.`, bilan: !saisi ? "Ajoute tes dépenses pour comparer." : r.reste < 0 ? `Tes dépenses dépassent ton revenu de ${euros(-r.reste)}.` : `Besoins : ${ecart(p.besoins, r.cible.besoins)}. Envies : ${ecart(p.envies, r.cible.envies)}. Il reste ${euros(r.reste)}.` }, html: { graphe: repartition([50, 30, 20]) } };
  },
  "age-depart-retraite": (x) => {
    const max = new Date().getFullYear() - 14, annee = Math.round(v(x.annee, 1900, 2100, 1985)), mois = Math.round(v(x.mois, 1, 12, 6));
    if (annee < 1963 || annee > max) return { texte: { age: "—", date: annee < 1963 ? "Avant 1963, les règles de ta génération figurent sur service-public.fr." : `Indique une année entre 1963 et ${max}.`, trimestres: "—", plein: "" } };
    const r = retraite({ mois, annee });
    return { texte: { age: `${r.a}${INSEC}ans${r.m ? ` et ${r.m}${INSEC}mois` : ""}`, date: `Âge atteint en ${r.date}.`, trimestres: String(r.trimestres), plein: `Taux plein automatique à 67 ans, en ${r.plein}.` } };
  },
  "acheter-ou-louer": (x) => {
    const p = { prix: v(x.prix, 1000, 1e8, 220000), apport: v(x.apport, 0, 1e8, 30000), taux: v(x.taux, 0, 15, 3.7), duree: Math.round(v(x.duree, 5, 25, 20)), loyer: v(x.loyer, 0, 1e5, 850), frais: v(x.frais, 0, 15, 8), charges: v(x.charges, 0, 10, 1.5), evoPrix: v(x.evoPrix, -5, 10, 1), evoLoyer: v(x.evoLoyer, -5, 10, 1.5), rendement: v(x.rendement, 0, 10, 2) }, r = acheterLouer(p);
    const i = 10;
    return { texte: { croise: r.croise ? ans(r.croise) : "Plus de 30 ans", phrase: r.croise ? "Avec tes hypothèses, l’achat rejoint la location au bout de cette durée." : "Avec tes hypothèses, la location reste devant pendant 30 ans.", mens: `${euros(r.mens)} de crédit et ${euros(r.charges)} de charges par mois`, achat10: euros(r.achat[i]), location10: euros(r.location[i]) }, html: { graphe: courbes(r.achat, r.location) } };
  },
  "objectif-epargne": (x) => {
    const p = { but: v(x.but, 0, 1e7, 5000), deja: v(x.deja, 0, 1e7, 500), mois: Math.round(v(x.mois, 1, 120, 24)), taux: v(x.taux, 0, 10, 1.7) }, r = objectif(p);
    return { texte: { versement: euros(Math.ceil(r.versement - 1e-6)), phrase: r.atteint ? "Ta somme de départ suffit déjà." : `Chaque mois pendant ${p.mois}${INSEC}mois.`, semaine: euros((r.versement * 12) / 52), deja: euros(p.deja), verse: euros(r.verse), interets: euros(r.interets), final: euros(r.final) }, html: { graphe: repartition([p.deja, r.verse, r.interets]) } };
  },
  "epargne-de-precaution": (x) => {
    const p = { revenu: v(x.revenu, 0, 1e6, 2000), variable: x.emploi === "variable", enfants: Math.round(v(x.enfants, 0, 10, 0)), proprietaire: x.logement === "proprietaire", voiture: Boolean(x.voiture), deja: v(x.deja, 0, 1e7, 0), versement: v(x.versement, 0, 1e6, 100) }, r = reserve(p);
    return { texte: { cible: euros(r.cible), mois: `Soit ${r.mois}${INSEC}mois de revenus.`, bas: euros(p.revenu * 2), haut: euros(p.revenu * 6), manque: euros(r.manque), delai: r.delai === 0 ? "Objectif déjà atteint" : r.delai === null ? "Ajoute un versement" : r.delai > 600 ? "Plus de 50 ans" : duree(r.delai) } };
  },
  "cout-decouvert": (x) => {
    const p = { montant: v(x.montant, 0, 1e6, 300), jours: Math.round(v(x.jours, 1, 90, 15)), taux: v(x.taux, 0, 30, 16), operations: Math.round(v(x.operations, 0, 20, 2)), tauxCredit: v(x.tauxCredit, 0, 30, 21), mois: Math.round(v(x.mois, 1, 36, 6)) }, r = decouvert(p);
    return { texte: { total: centimes(r.total), phrase: `Pour ${euros(p.montant)} pendant ${p.jours}${INSEC}${p.jours > 1 ? "jours" : "jour"}.`, agios: centimes(r.agios), commissions: euros(r.commissions), credit: centimes(r.credit), creditDetail: `Crédit renouvelable remboursé en ${p.mois}${INSEC}mois, à ${pourcent(p.tauxCredit)}` }, html: { graphe: repartition([r.agios, r.commissions]) } };
  },
  "remboursement-anticipe": (x) => {
    const p = { restant: v(x.restant, 1, 1e7, 150000), taux: v(x.taux, 0, 15, 3.5), mois: Math.round(v(x.an, 1, 30, 18)) * 12, somme: v(x.somme, 0, 1e7, 20000), reduire: x.reduire === "mensualite" ? "mensualite" : "duree", indemnite: x.indemnite === undefined ? true : Boolean(x.indemnite) }, livret = v(x.livret, 0, 10, 1.7), r = anticipe(p);
    const place = r.paye * (Math.pow(1 + livret / 100, p.mois / 12) - 1);
    return { texte: { net: euros(r.net), phrase: r.moisApres === 0 ? "Le crédit est soldé." : p.reduire === "duree" ? `Le crédit se termine ${duree(r.gagnes)} plus tôt.` : `La mensualité passe de ${euros(r.mens)} à ${euros(r.mensApres)}.`, economie: euros(r.economie), ira: euros(r.ira), mens: euros(r.mens), place: euros(place), placeDetail: `Intérêts si la somme reste placée à ${pourcent(livret)}` } };
  },
  "donation-succession": (x) => {
    const p = { mode: x.mode === "succession" ? "succession" : "donation", lien: LIENS[x.lien] ? x.lien : 1, montant: v(x.montant, 0, 1e9, 150000), deja: v(x.deja, 0, 1e9, 0), argent: Boolean(x.argent), handicap: Boolean(x.handicap) }, r = transmission(p);
    const lignes = r.marches.map((m) => `<li><span>${pourcent(m.taux)}</span><span>${euros(m.montant)}</span><span>${euros(m.impot)}</span></li>`).join("") || `<li><span>0${INSEC}%</span><span>${euros(p.montant)}</span><span>${euros(0)}</span></li>`;
    return { texte: { droits: euros(r.droits), phrase: r.exonere ? "L’époux ou le partenaire de PACS ne paie aucun droit de succession." : r.droits === 0 ? "Le montant reste sous l’abattement." : `Soit ${pourcent((r.droits / p.montant) * 100, 1)} du total.`, abattement: euros(r.abattement), imposable: euros(r.imposable), net: euros(r.net) }, html: { marches: lignes } };
  },
  "flat-tax-ou-bareme": (x) => {
    const p = { dividendes: v(x.dividendes, 0, 1e8, 1000), interets: v(x.interets, 0, 1e8, 0), plusvalues: v(x.plusvalues, 0, 1e8, 0), tmi: v(x.tmi, 0, 45, 11) }, r = placements(p), e = Math.round(r.ecart);
    return { texte: { choix: e > 0 ? "Barème" : e < 0 ? "Flat tax" : "Égalité", phrase: e === 0 ? "Les deux calculs donnent le même montant." : `${euros(Math.abs(e))} d’écart sur l’année.`, forfait: euros(r.forfait), bareme: euros(r.bareme), csg: euros(r.csg) }, html: { graphe: comparaison([["Flat tax", r.forfait], ["Barème", r.bareme]]) } };
  },
  "versement-per": (x) => {
    const p = { versement: v(x.versement, 0, 1e7, 2000), revenu: v(x.revenu, 0, 1e8, 35000), tmi: v(x.tmi, 0, 45, 30), tmiRetraite: v(x.tmiRetraite, 0, 45, 11), an: Math.round(v(x.an, 1, 50, 20)), rendement: v(x.rendement, 0, 10, 3) }, r = versementPer(p);
    return { texte: { economie: euros(r.economie), effort: `Ton effort réel cette année : ${euros(r.effort)}.`, plafond: euros(r.plafond), deduit: r.non > 0 ? `${euros(r.deduit)} déduits, ${euros(r.non)} au-dessus du plafond` : `${euros(r.deduit)} déduits`, final: euros(r.final), impotSortie: euros(r.impotSortie), net: euros(r.net), sans: euros(r.sansDeduction), avantage: r.avantage >= 0 ? `+${euros(r.avantage)}` : euros(r.avantage) } };
  },
  "patrimoine-net": (x) => {
    const n = (cle, d) => v(x[cle], 0, 1e9, d), p = { comptes: n("comptes", 8000), assurance: n("assurance", 5000), bourse: n("bourse", 2000), logement: n("logement", 0), biens: n("biens", 6000), creditLogement: n("creditLogement", 0), autresCredits: n("autresCredits", 3000) }, r = patrimoine(p);
    return { texte: { net: euros(r.net), phrase: r.net < 0 ? "Tes dettes dépassent ce que tu possèdes. C’est fréquent en début de crédit." : `Après ${euros(r.dettes)} de dettes.`, brut: euros(r.brut), disponible: euros(r.parts[0]), places: euros(r.parts[1]), reel: euros(r.parts[2]), part: pourcent(r.mobilisable, 0) }, html: { graphe: repartition(r.parts) } };
  },
  "comparer-deux-offres": (x) => {
    const p = { cap: v(x.cap, 0, 1e8, 5000), ver: v(x.ver, 0, 1e6, 100), an: Math.round(v(x.an, 1, 40, 15)), rendement: v(x.rendement, 0, 10, 4) };
    const a = offre({ ...p, entree: v(x.entreeA, 0, 10, 3), gestion: v(x.gestionA, 0, 5, 1), fixe: v(x.fixeA, 0, 1000, 0) }), b = offre({ ...p, entree: v(x.entreeB, 0, 10, 0), gestion: v(x.gestionB, 0, 5, 0.6), fixe: v(x.fixeB, 0, 1000, 0) }), sans = offre({ ...p, entree: 0, gestion: 0, fixe: 0 }).total;
    const e = Math.round(b.total - a.total);
    return { texte: { ecart: euros(Math.abs(e)), phrase: e === 0 ? "Les deux offres arrivent au même montant." : `C’est ce que l’offre ${e > 0 ? "B" : "A"} laisse en plus, après ${ans(p.an)}.`, totalA: euros(a.total), totalB: euros(b.total), fraisA: euros(sans - a.total), fraisB: euros(sans - b.total) }, html: { graphe: courbes(b.serie, a.serie) } };
  },
};
