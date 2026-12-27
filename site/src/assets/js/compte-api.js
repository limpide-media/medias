// Échanges avec le service du compte. Le cookie de session reste invisible pour les scripts : le navigateur l'ajoute lui-même.
import { racine } from "./outillage.js";
export const SERVICE = racine.dataset.serviceCompte;
export async function appel(chemin, { methode = "GET", corps, garder = false } = {}) {
  try {
    const r = await fetch(SERVICE + chemin, { method: methode, credentials: "same-origin", cache: "no-store", redirect: "error", keepalive: garder, signal: garder ? undefined : AbortSignal.timeout(20000), ...(corps ? { headers: { "content-type": "application/json" }, body: JSON.stringify(corps) } : {}) });
    const texte = await r.text();
    return { ok: r.ok, statut: r.status, corps: texte ? JSON.parse(texte) : null };
  } catch { return { ok: false, statut: 0, corps: null }; }
}
