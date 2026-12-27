// Recherche dans le glossaire.
import { un, tous, montrer, net } from "./outillage.js";
const champ = un("#g");
if (champ) {
  const lettres = tous(".lettre"), nav = un('nav[aria-label="Lettres"]'), vide = un("[data-vide]"), compte = un("[data-compte]");
  montrer(un("[data-chercher-mot]"));
  champ.addEventListener("input", () => {
    const mots = net(champ.value).split(" ").filter(Boolean); let n = 0;
    for (const l of lettres) { let k = 0; for (const d of tous("[data-cherche]", l)) { const ok = mots.every((m) => ` ${d.dataset.cherche}`.includes(m)); montrer(d, ok); if (ok) k++; } montrer(l, k > 0); n += k; }
    montrer(nav, !mots.length); montrer(vide, n === 0); compte.textContent = `${n} ${n > 1 ? "mots" : "mot"}`;
  });
}
