// Vérifier une offre : chaque réponse ajoute son poids au niveau d'alerte.
import { un, tous } from "./outillage.js";
const zone = un("[data-offre]");
if (zone) {
  const questions = tous("fieldset", zone), score = un("[data-score]", zone), message = un("[data-message]", zone), verdict = un("[data-verdict]", zone);
  const maj = () => {
    let poids = 0, signaux = 0, doutes = 0, faites = 0;
    for (const f of questions) {
      const r = un("input:checked", f)?.value; if (!r) continue; faites++;
      const alerte = r === f.dataset.alerte; if (alerte) { poids += Number(f.dataset.poids); signaux++; } else if (r === "doute") { doutes++; poids += 0.5; }
      f.classList.toggle("alerte", alerte);
    }
    const grave = poids >= 4;
    score.textContent = faites < questions.length && !grave ? `${faites} / ${questions.length}` : `${signaux} ${signaux > 1 ? "signaux" : "signal"}`;
    message.textContent = grave ? "Arrête-toi ici. Ne verse rien et ne donne aucun code. Plusieurs signes d'arnaque sont réunis."
      : faites < questions.length ? (signaux ? "Un signal d'alerte est déjà là. Termine les questions avant toute décision." : "Continue : le résultat s'affine à chaque réponse.")
      : signaux ? "Un doute sérieux existe. Fais les vérifications officielles et parles-en à un proche avant de verser."
      : doutes ? "Des points restent flous. Cherche la réponse avant de verser." : "Aucun signal courant. Lis quand même les documents et vérifie l'agrément.";
    verdict.classList.toggle("orange", grave);
  };
  zone.addEventListener("change", maj); maj();
}
