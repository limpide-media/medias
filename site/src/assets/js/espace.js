// Données de l'espace personnel : tri, fusion et empreinte. Ce fichier est lu par le navigateur et par le service du compte.
const CLE = /^[a-z0-9-]{1,80}$/, PAGE = /^\/[a-z0-9/-]{0,150}$/, SEMAINE = /^\d{4}-\d{2}$/;
const objet = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v : {}), liste = (v) => (Array.isArray(v) ? v : []);
const texte = (v, n) => (typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f<>]/g, " ").trim().slice(0, n) : "");
const date = (v) => (Number.isSafeInteger(v) && v > 0 && v < 1e14 ? v : 0), entier = (v, max) => Number.isInteger(v) && v >= 0 && v <= max;
const tries = (l) => [...new Set(l)].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0)), parCle = (l) => Object.fromEntries(l.sort(([a], [b]) => (a < b ? -1 : 1)));
const rangs = (l) => [...new Set(liste(l).filter((i) => entier(i, 199)))].sort((a, b) => a - b);

// Ce que le compte peut garder. Le bilan demande un accord à part : il parle d'argent.
export const PARTIES = { favoris: ["favoris"], progres: ["progres", "niveau"], listes: ["listes", "etapes"], bilan: ["bilan"] };
export const CHOIX = { favoris: true, progres: true, listes: true, bilan: false };
export const trierChoix = (c) => Object.fromEntries(Object.keys(PARTIES).map((k) => [k, typeof objet(c)[k] === "boolean" ? c[k] : CHOIX[k]]));

const TRI = {
  favoris: (v) => { const vus = new Set(); return liste(v).filter((f) => typeof f?.url === "string" && PAGE.test(f.url) && !vus.has(f.url) && vus.add(f.url)).slice(0, 200).map((f) => ({ url: f.url, titre: texte(f.titre, 160) || f.url, le: date(f.le) })); },
  progres: (v) => { const p = objet(v); return { lus: parCle(Object.entries(objet(p.lus)).filter(([k, s]) => CLE.test(k) && (s === null || entier(s, 3))).slice(0, 300)), outils: tries(liste(p.outils).filter((x) => typeof x === "string" && CLE.test(x))).slice(0, 100), semaines: tries(liste(p.semaines).filter((x) => typeof x === "string" && SEMAINE.test(x))).slice(-120) }; },
  niveau: (v) => (entier(objet(v).score, 100) ? { score: v.score, le: date(v.le) } : null),
  listes: (v) => parCle(Object.entries(objet(v)).filter(([k, l]) => CLE.test(k) && rangs(l).length).slice(0, 100).map(([k, l]) => [k, rangs(l)])),
  etapes: rangs,
  bilan: (v) => { const b = objet(v), r = Object.entries(objet(b.r)).filter(([k, x]) => CLE.test(k) && /^[0-2]$/.test(String(x))).slice(0, 30); return entier(b.total, 100) && r.length ? { le: date(b.le), total: b.total, r: parCle(r.map(([k, x]) => [k, String(x)])) } : null; },
};
// Ne garde que les éléments attendus, dans un ordre stable. Une partie refusée ou absente ne figure pas dans le résultat.
export function nettoyer(donnees, choix = CHOIX) {
  const d = objet(donnees), sortie = {};
  for (const [partie, cles] of Object.entries(PARTIES)) if (choix[partie]) for (const k of cles) if (k in d) sortie[k] = TRI[k](d[k]);
  return sortie;
}

const plusRecent = (a, b) => (!a ? b : !b ? a : b.le > a.le ? b : a);
const REUNION = {
  favoris: (a, b) => TRI.favoris([...a, ...b].sort((x, y) => y.le - x.le)),
  progres: (a, b) => { const lus = { ...a.lus }; for (const [k, s] of Object.entries(b.lus)) lus[k] = s === null ? lus[k] ?? null : Math.max(s, lus[k] ?? 0); return TRI.progres({ lus, outils: [...a.outils, ...b.outils], semaines: [...a.semaines, ...b.semaines] }); },
  niveau: (a, b) => (!a || !b ? a ?? b : b.score > a.score ? b : a),
  listes: (a, b) => TRI.listes(Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map((k) => [k, [...(a[k] ?? []), ...(b[k] ?? [])]]))),
  etapes: (a, b) => rangs([...a, ...b]),
  bilan: plusRecent,
};
// Deux appareils ont changé en même temps : rien ne se perd, les deux versions se réunissent.
export function fusionner(a, b) {
  const sortie = {};
  for (const k of Object.values(PARTIES).flat()) if (k in a || k in b) sortie[k] = k in a && k in b ? REUNION[k](a[k], b[k]) : a[k] ?? b[k];
  return sortie;
}
// Empreinte courte d'un état : elle dit si quelque chose a changé depuis le dernier échange.
export function empreinte(d) { const t = JSON.stringify(d); let h = 2166136261; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619); return `${t.length}-${(h >>> 0).toString(36)}`; }
export const prenomPropre = (v) => texte(v, 40).replace(/[^\p{L}\p{M} '’-]/gu, "").replace(/\s+/g, " ").trim();
