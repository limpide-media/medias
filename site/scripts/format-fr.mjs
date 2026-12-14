// Typographie française partagée par le site et les scripts.
const MOIS_COURTS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const NBSP = " "; // espace insécable
const FINE = " "; // espace fine insécable

// Lit "AAAA-MM-JJ" ou une date ISO complète, en heure de Paris.
function partiesDate(valeur) {
  if (!valeur) return null;
  const d = new Date(/^\d{4}-\d{2}-\d{2}$/.test(valeur) ? `${valeur}T12:00:00Z` : valeur);
  if (Number.isNaN(d.getTime())) return null;
  const f = new Intl.DateTimeFormat("fr-FR", {
    timeZone: "Europe/Paris", year: "numeric", month: "numeric", day: "numeric",
  }).formatToParts(d);
  const v = Object.fromEntries(f.map((p) => [p.type, p.value]));
  return { an: Number(v.year), mois: Number(v.month), jour: Number(v.day) };
}

// « 7 oct. 2026 », ou « 7 oct. » si avecAnnee vaut false
export function dateCourte(valeur, avecAnnee = true) {
  const p = partiesDate(valeur);
  if (!p) return "";
  const base = `${p.jour === 1 ? "1er" : p.jour}${NBSP}${MOIS_COURTS[p.mois - 1]}`;
  return avecAnnee ? `${base}${NBSP}${p.an}` : base;
}

// « décembre 2026 »
export function moisAnnee(valeur) {
  const p = partiesDate(valeur);
  return p ? `${MOIS[p.mois - 1]}${NBSP}${p.an}` : "";
}

// « 1 200 »
export function nombre(n) {
  return new Intl.NumberFormat("fr-FR").format(n).replace(/\s/g, FINE);
}

// Espaces insécables : avant ; : ! ? %, entre un nombre et son unité, dans les milliers.
export function typo(texte) {
  if (typeof texte !== "string") return texte;
  return texte
    .replace(/(\d) (?=\d{3}\b)/g, `$1${FINE}`)
    .replace(/(\d) ?(€|%|ans?\b|mois\b|jours?\b|h\b)/g, `$1${NBSP}$2`)
    .replace(/ ([;!?%])/g, `${FINE}$1`)
    .replace(/ :/g, `${NBSP}:`)
    .replace(/« /g, `«${NBSP}`)
    .replace(/ »/g, `${NBSP}»`)
    .replace(/'/g, "’");
}
