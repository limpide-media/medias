// Parcours Débuter : la progression reste sur l'appareil.
import { un, tous, montrer, memoire } from "./outillage.js";
const zone = un("[data-avancement]"), boutons = tous("[data-etape]");
if (zone && boutons.length) {
  let faits = memoire.lire("etapes", []);
  const segs = tous(".barre > span", zone), texte = un("p", zone);
  const maj = () => {
    const n = boutons.filter((_, i) => faits.includes(i)).length;
    segs.forEach((s, i) => s.classList.toggle("p", i < n));
    texte.textContent = n === 0 ? "Aucune étape cochée" : n === boutons.length ? "Les cinq étapes sont faites. Bravo !" : `${n} ${n > 1 ? "étapes" : "étape"} sur ${boutons.length}`;
    boutons.forEach((b, i) => { const oui = faits.includes(i); b.setAttribute("aria-pressed", oui); b.classList.toggle("li", !oui); b.textContent = oui ? "Compris" : "Marquer comme compris"; });
  };
  montrer(zone); boutons.forEach((b, i) => { montrer(b); b.addEventListener("click", () => { faits = faits.includes(i) ? faits.filter((x) => x !== i) : [...faits, i]; memoire.ecrire("etapes", faits); maj(); }); }); maj();
}
