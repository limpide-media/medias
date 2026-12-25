// Accueil : choix de l'image et petit calcul d'épargne.
import { un, tous, montrer } from "./outillage.js";
import { interets, euros } from "./calculs.js";

const zone = un("[data-objets]");
if (zone) {
  const items = tous("li", zone), groupe = un(".choix", zone), boutons = tous("button", groupe);
  montrer(groupe);
  boutons.forEach((b, i) => b.addEventListener("click", () => { items.forEach((x, j) => montrer(x, i === j)); boutons.forEach((x, j) => x.setAttribute("aria-pressed", i === j)); }));
}
const mv = un("#mv");
if (mv) mv.addEventListener("input", () => {
  const v = Number(mv.value), r = interets({ cap: 0, ver: v, tx: 5, an: 20, inf: 0 });
  un("[data-mv]").textContent = euros(v);
  un("[data-total]").textContent = euros(r.total);
  un("[data-detail]").textContent = `Tu as versé ${euros(r.verse)}. Les intérêts ajoutent ${euros(r.gain)}.`;
});
