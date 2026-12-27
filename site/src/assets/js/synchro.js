// Synchronisation de l'espace personnel avec le compte. Chargé seulement sur un appareil connecté.
import { memoire } from "./outillage.js";
import { nettoyer, fusionner, empreinte, CHOIX, PARTIES } from "./espace.js";
import { appel } from "./compte-api.js";
const VIDE = { favoris: [], progres: {}, niveau: null, listes: {}, etapes: [], bilan: null };
export const connecte = () => memoire.lire("compte", false) === true;
export const lireLocal = (choix = CHOIX) => nettoyer(Object.fromEntries(Object.entries(VIDE).map(([k, v]) => [k, memoire.lire(k, v)])), choix);
const oublierCle = (k) => { try { localStorage.removeItem(`limpide-${k}`); } catch { /* stockage indisponible */ } };
const ecrireLocal = (d) => { for (const [k, v] of Object.entries(d)) v === null ? oublierCle(k) : memoire.ecrire(k, v); document.dispatchEvent(new CustomEvent("limpide:espace")); };
const retenir = (version, choix, donnees) => memoire.ecrire("synchro", { version, choix, empreinte: empreinte(donnees), le: Date.now() });
// Fin de session : l'appareil garde ou oublie ce que le compte conserve déjà.
export function couper({ oublier = false } = {}) {
  const { choix = CHOIX } = memoire.lire("synchro", {});
  oublierCle("compte"); oublierCle("synchro");
  if (oublier) { for (const [partie, cles] of Object.entries(PARTIES)) if (choix[partie]) cles.forEach(oublierCle); document.dispatchEvent(new CustomEvent("limpide:espace")); }
}
const suite = (r) => { if (r.statut === 401) couper(); return r; };

async function echanger(forcer, garder) {
  const s = memoire.lire("synchro", {}); let choix = s.choix ?? CHOIX, version = s.version ?? 0, local = lireLocal(choix);
  if (empreinte(local) !== s.empreinte) {
    for (let essai = 0; essai < 3; essai++) {
      const r = await appel("donnees", { methode: "PUT", corps: { version, donnees: local }, garder });
      if (r.ok) { retenir(r.corps.version, r.corps.choix, nettoyer(local, r.corps.choix)); return r; }
      if (r.statut !== 409 || !r.corps?.choix) return suite(r);
      // Un autre appareil a écrit entre-temps : les deux versions se réunissent, puis repartent.
      ({ version, choix } = r.corps); local = fusionner(lireLocal(choix), nettoyer(r.corps.donnees, choix)); ecrireLocal(local);
    }
    return { ok: false, statut: 409, corps: null };
  }
  if (!forcer && Date.now() - (s.le ?? 0) < 60000) return { ok: true, statut: 204, corps: null };
  const r = await appel(`donnees?version=${version}`); if (!r.ok) return suite(r);
  if (r.statut === 204) { memoire.ecrire("synchro", { ...s, le: Date.now() }); return r; }
  const recu = nettoyer(r.corps.donnees, r.corps.choix);
  // Rien n'a bougé ici pendant l'attente : la version du compte remplace celle de l'appareil. Sinon, réunion et nouvel envoi.
  if (empreinte(lireLocal(choix)) === s.empreinte) { ecrireLocal(recu); retenir(r.corps.version, r.corps.choix, lireLocal(r.corps.choix)); return r; }
  ecrireLocal(fusionner(lireLocal(r.corps.choix), recu)); memoire.ecrire("synchro", { version: r.corps.version, choix: r.corps.choix, empreinte: "", le: 0 });
  return echanger(false, garder);
}
let enCours;
export const synchroniser = ({ forcer = false, garder = false } = {}) => (enCours ??= echanger(forcer, garder).finally(() => { enCours = undefined; }));
let suivi = false;
export function demarrer() {
  if (!connecte()) return;
  synchroniser();
  if (suivi) return; suivi = true;
  document.addEventListener("visibilitychange", () => { if (connecte()) synchroniser({ garder: document.visibilityState === "hidden" }); });
}
