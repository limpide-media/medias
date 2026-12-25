// Filtre une liste par format (page Épisodes).
import { un, tous, montrer } from "./outillage.js";
const zone = un("[data-filtre]");
if (zone) {
  const cle = zone.dataset.filtre, boutons = tous("button", zone), items = tous(`li[data-${cle}]`), compte = un("[data-compte]");
  montrer(zone);
  boutons.forEach((b) => b.addEventListener("click", () => { let n = 0; for (const x of items) { const ok = !b.dataset.v || x.dataset[cle] === b.dataset.v; montrer(x, ok); if (ok) n++; } boutons.forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); }); compte.textContent = `${n} épisodes affichés`; }));
}
