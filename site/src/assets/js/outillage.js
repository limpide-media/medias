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
let index;
export const chargerIndex = () => (index ??= fetch(adresse("/recherche.json")).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch((e) => { index = undefined; throw e; }));
