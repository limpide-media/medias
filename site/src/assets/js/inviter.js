// Lien d'invitation : un code court tiré au sort, gardé sur l'appareil, placé après « # » pour ne pas passer par le serveur.
import { un, montrer, memoire, copier, adresse } from "./outillage.js";
const zone = un("[data-inviter]");
if (zone) {
  const texte = un("[data-lien-invitation]", zone), nu = location.origin + adresse("/newsletter/");
  const lien = () => { let code = memoire.lire("invitation", ""); if (!/^[a-z0-9]{8}$/.test(code)) { code = [...crypto.getRandomValues(new Uint8Array(8))].map((o) => "abcdefghjkmnpqrstuvwxyz23456789"[o % 31]).join(""); memoire.ecrire("invitation", code); } const l = `${nu}#de=${code}`; texte.textContent = l; return l; };
  montrer(un("[data-boutons-invitation]", zone)); texte.textContent = nu;
  const bC = un("[data-copier-invitation]", zone), bP = un("[data-partager-invitation]", zone);
  bC.addEventListener("click", async () => { bC.textContent = (await copier(lien())) ? "Lien copié" : "Copie impossible"; setTimeout(() => (bC.textContent = "Copier le lien"), 2400); });
  if (navigator.share) bP.addEventListener("click", () => navigator.share({ title: "La lettre de Limpide", text: "La semaine de l'argent en trois minutes, chaque dimanche.", url: lien() }).catch(() => {})); else montrer(bP, false);
}
const code = new URLSearchParams(location.hash.slice(1)).get("de"), champ = un('[name="PARRAIN"]');
if (champ && /^[a-z0-9]{8}$/.test(code ?? "")) champ.value = code;
