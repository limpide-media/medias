// Dates en français, à l'heure de Paris.
const MOIS_COURTS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
const lire = (jour) => { const [a, m, j] = jour.split("-").map(Number); return { a, m, j, s: new Date(Date.UTC(a, m - 1, j)).getUTCDay() }; };
const rang = (j) => (j === 1 ? "1er" : String(j));

export const dateCourte = (jour, annee = true) => { const d = lire(jour); return `${rang(d.j)}\u00a0${MOIS_COURTS[d.m - 1]}${annee ? `\u00a0${d.a}` : ""}`; };
export const dateLongue = (jour, semaine = false) => { const d = lire(jour); return `${semaine ? `${JOURS[d.s]} ` : ""}${rang(d.j)} ${MOIS[d.m - 1]} ${d.a}`; };
export const moisAnnee = (jour) => { const d = lire(jour); return `${MOIS[d.m - 1]} ${d.a}`; };

// Un Reel sort à 18 h 30, heure de Paris : l'épisode apparaît sur le site à la construction suivante.
const maintenant = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Paris", dateStyle: "short", timeStyle: "short" }).format(new Date());
export const estSorti = (episode) => !episode.sortie || `${episode.sortie} 18:30` <= maintenant;
