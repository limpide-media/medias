// Progression : notions lues, outils ouverts, semaines actives et badges. Tout vit dans la mémoire du navigateur.
import { memoire } from "./outillage.js";
export const semaine = (t) => { const d = new Date(t); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7)); const j = new Date(d.getFullYear(), 0, 4); return `${d.getFullYear()}-${String(1 + Math.round(((d - j) / 864e5 - 3 + ((j.getDay() + 6) % 7)) / 7)).padStart(2, "0")}`; };
export const etat = () => { const p = memoire.lire("progres", {}); return { lus: {}, outils: [], semaines: [], ...(p && typeof p === "object" ? p : {}) }; };
export function noter(modifier) { const p = etat(); modifier(p); const s = semaine(Date.now()); if (!p.semaines.includes(s)) p.semaines = [...p.semaines, s].slice(-120); return memoire.ecrire("progres", p); }
export const estFait = (code, p = etat()) => { const [t, s] = code.split(":"); return t === "n" ? s in p.lus : p.outils.includes(s); };
export const basculer = (code) => noter((p) => { const [t, s] = code.split(":"); if (t === "n") { if (s in p.lus) delete p.lus[s]; else p.lus[s] = null; } else p.outils = p.outils.includes(s) ? p.outils.filter((x) => x !== s) : [...p.outils, s]; });
// Série : semaines de suite, la semaine en cours pouvant encore être vide.
export function serie(semaines, maintenant = Date.now()) { let n = 0, t = maintenant; if (!semaines.includes(semaine(t))) t -= 7 * 864e5; while (semaines.includes(semaine(t))) { n++; t -= 7 * 864e5; } return n; }
export function badges(p, rubriques, extra = {}) {
  const lus = Object.keys(p.lus), parfaits = Object.values(p.lus).filter((s) => s === 3).length;
  return [
    ["Première notion", "Lire une notion", lus.length >= 1], ["Dix notions", "Lire dix notions", lus.length >= 10], ["Vingt-cinq notions", "Lire vingt-cinq notions", lus.length >= 25],
    ["Sans faute", "Réussir cinq quiz sans erreur", parfaits >= 5], ["Calculs faits", "Ouvrir cinq outils", p.outils.length >= 5], ["Quatre semaines", "Revenir quatre semaines de suite", serie(p.semaines) >= 4],
    ["Bilan fait", "Garder son bilan sur l'appareil", Boolean(extra.bilan)], ["Niveau 11", "Obtenir 11 sur 12 au quiz", (extra.niveau ?? 0) >= 11],
    ...rubriques.map(([nom, slugs]) => [`Rubrique ${nom}`, `Lire les ${slugs.length} notions`, slugs.every((s) => s in p.lus), slugs.filter((s) => s in p.lus).length / slugs.length]),
  ].map(([nom, regle, obtenu, part]) => ({ nom, regle, obtenu, part: part ?? (obtenu ? 1 : 0) }));
}
