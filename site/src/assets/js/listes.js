// Listes à cocher : les coches restent sur l'appareil.
import { un, tous, montrer, memoire } from "./outillage.js";
for (const zone of tous("[data-cocher]")) {
  const cle = zone.dataset.cocher, cases = tous("input[type=checkbox]", zone), etat = un("[data-cochees]", zone);
  const maj = () => { const n = cases.filter((c) => c.checked).length; etat.textContent = n === cases.length ? "Tout est coché" : `${n} sur ${cases.length}`; };
  const garder = () => { const l = memoire.lire("listes", {}); l[cle] = cases.flatMap((c, i) => (c.checked ? [i] : [])); if (!l[cle].length) delete l[cle]; memoire.ecrire("listes", l); };
  const connues = memoire.lire("listes", {})[cle]; if (Array.isArray(connues)) connues.forEach((i) => { if (cases[i]) cases[i].checked = true; });
  cases.forEach((c) => c.addEventListener("change", () => { garder(); maj(); }));
  montrer(un("[data-boutons-liste]", zone)); maj();
  un("[data-decocher]", zone).addEventListener("click", () => { cases.forEach((c) => (c.checked = false)); garder(); maj(); cases[0].focus(); });
  un("[data-imprimer-liste]", zone).addEventListener("click", () => window.print());
}
