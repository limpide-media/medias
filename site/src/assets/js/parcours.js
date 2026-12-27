// Parcours : une notion lue ou un outil ouvert coche son étape ; un bouton permet de le faire à la main.
import { un, tous, montrer } from "./outillage.js";
import { etat, estFait, basculer } from "./progres.js";
for (const c of tous("[data-carte-parcours]")) { const codes = c.dataset.codes.split(" "), p = etat(), n = codes.filter((x) => estFait(x, p)).length; if (n) un("[data-avance]", c).textContent = n === codes.length ? "Terminé" : `${n} sur ${codes.length} étapes faites`; }
const liste = un("[data-parcours]");
if (liste) {
  const etapes = tous("[data-code]", liste), zone = un("[data-avancement]"), segs = tous(".barre > span", zone), texte = un("p", zone), fin = un("[data-fin]");
  const maj = () => {
    const p = etat(), faits = etapes.map((e) => estFait(e.dataset.code, p)), n = faits.filter(Boolean).length;
    segs.forEach((s, i) => s.classList.toggle("p", faits[i])); texte.textContent = n === etapes.length ? "Parcours terminé. Bravo !" : `${n} sur ${etapes.length} étapes faites`;
    etapes.forEach((e, i) => { const b = un("[data-fait]", e); b.setAttribute("aria-pressed", faits[i]); b.textContent = faits[i] ? "Fait" : "Marquer comme fait"; }); montrer(fin, n === etapes.length);
  };
  montrer(zone); etapes.forEach((e) => { const b = un("[data-fait]", e); montrer(b); b.addEventListener("click", () => { basculer(e.dataset.code); maj(); }); }); maj();
}
