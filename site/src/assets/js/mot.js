// Mot du jour : la page porte celui de sa construction. Si le jour a changé, le mot du jour est relu dans mots.json.
import { un, adresse } from "./outillage.js";
const zone = un("[data-mot]");
if (zone) {
  const jour = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris" }).format(new Date());
  if (jour !== zone.dataset.mot) fetch(adresse("/mots.json")).then((r) => r.json()).then((mots) => {
    const [mot, def, url] = mots[Math.floor(Date.parse(jour) / 864e5) % mots.length];
    un("[data-mot-nom]", zone).textContent = mot; un("[data-mot-def]", zone).textContent = def; un("[data-mot-lien]", zone).href = adresse(url); zone.dataset.mot = jour;
  }).catch(() => { /* hors ligne : le mot affiché reste valable */ });
}
