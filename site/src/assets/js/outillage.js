// Petites fonctions partagées par les scripts du site.
export const racine = document.documentElement;
export const prefixe = racine.dataset.prefixe || "/";
export const adresse = (u) => prefixe + u.replace(/^\//, "");
export const un = (s, r = document) => r.querySelector(s);
export const tous = (s, r = document) => [...r.querySelectorAll(s)];
export const montrer = (e, oui = true) => { if (e) e.hidden = !oui; };
export const net = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[’']/g, " ").replace(/[^a-z0-9%€/+-]+/g, " ").trim();

// Mémoire de l'appareil : tout reste dans le navigateur, et l'absence de stockage ne bloque rien.
export const memoire = {
  lire(cle, defaut) { try { return JSON.parse(localStorage.getItem(`limpide-${cle}`)) ?? defaut; } catch { return defaut; } },
  ecrire(cle, valeur) { try { localStorage.setItem(`limpide-${cle}`, JSON.stringify(valeur)); return true; } catch { return false; } },
};

export async function copier(texte) {
  try { await navigator.clipboard.writeText(texte); return true; }
  catch {
    const z = document.createElement("textarea");
    z.value = texte; z.className = "vh"; document.body.append(z); z.select();
    let ok = false; try { ok = document.execCommand("copy"); } catch { /* copie refusée */ }
    z.remove(); return ok;
  }
}
// Crée un élément avec du texte simple : aucune chaîne n'est lue comme du HTML.
export function creer(nom, props = {}, ...enfants) {
  const e = document.createElement(nom);
  for (const [k, v] of Object.entries(props)) k === "class" ? (e.className = v) : k in e ? (e[k] = v) : e.setAttribute(k, v);
  e.append(...enfants.filter((x) => x !== null && x !== undefined));
  return e;
}
// Distance de frappe entre deux mots, arrêtée dès qu'elle dépasse `max` (inversion de deux lettres comptée une fois).
export function distance(a, b, max = 2) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let avant = [], ligne = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const suivante = [i]; let mini = i;
    for (let j = 1; j <= b.length; j++) { let v = Math.min(ligne[j] + 1, suivante[j - 1] + 1, ligne[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, avant[j - 2] + 1); suivante[j] = v; mini = Math.min(mini, v); }
    if (mini > max) return max + 1;
    avant = ligne; ligne = suivante;
  }
  return ligne[b.length];
}
// Mot connu le plus proche : une faute acceptée dès quatre lettres, deux à partir de huit. La première lettre doit être
// juste : sans cette règle, « tarte » devient « carte » et une question hors sujet reçoit une réponse.
export function corriger(mot, vocabulaire) {
  if (mot.length < 4 || /\d/.test(mot) || vocabulaire.has(mot)) return mot;
  const max = mot.length >= 8 ? 2 : 1; let mieux = mot, d = max + 1;
  for (const v of vocabulaire) { if (v.length < 3 || v.startsWith(mot)) { if (v.startsWith(mot)) return mot; continue; } if (v[0] !== mot[0]) continue; const x = distance(mot, v, max); if (x < d) { d = x; mieux = v; } }
  return d <= max ? mieux : mot;
}

let index;
export const chargerIndex = () => (index ??= fetch(adresse("/recherche.json")).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch((e) => { index = undefined; throw e; }));
