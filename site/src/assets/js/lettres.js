// Lettres types : le texte se remplit dans la page. Rien n'est envoyé ni gardé.
import { un, tous, montrer, copier } from "./outillage.js";
const zone = un("[data-lettre]");
if (zone) {
  const form = un("form", zone), papier = un("[data-papier]", zone), champs = tous("[data-champ]", form);
  const date = un('[data-champ="date"]', form); date.value = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(new Date()).replace(/^1 /, "1er ");
  const maj = () => champs.forEach((c) => tous(`[data-v="${c.dataset.champ}"]`, papier).forEach((v) => { const t = c.value.trim(); v.textContent = t || v.dataset.exemple; v.classList.toggle("rempli", t !== ""); }));
  form.addEventListener("input", maj); form.addEventListener("submit", (e) => e.preventDefault()); maj();
  montrer(un("[data-boutons-lettre]", zone));
  const bCopier = un("[data-copier-lettre]", zone);
  bCopier.addEventListener("click", async () => { const texte = tous("p", papier).map((p) => p.innerText.trim()).join("\n\n"); bCopier.textContent = (await copier(texte)) ? "Lettre copiée" : "Copie impossible"; setTimeout(() => (bCopier.textContent = "Copier la lettre"), 2400); });
  un("[data-imprimer-lettre]", zone).addEventListener("click", () => window.print());
  un("[data-effacer]", zone).addEventListener("click", () => { form.reset(); champs.forEach((c) => (c.value = "")); maj(); champs[0].focus(); });
}
