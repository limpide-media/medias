// Liste des favoris, lue dans la mémoire du navigateur.
import { un, montrer, memoire, creer, adresse } from "./outillage.js";
const zone = un("[data-liste-favoris]");
if (zone) {
  const aucun = un("[data-aucun]");
  const afficher = () => {
    const l = memoire.lire("favoris", []).filter((f) => typeof f?.url === "string" && /^\/[a-z0-9/-]*$/.test(f.url));
    zone.replaceChildren(...l.map((f) => creer("div", { class: "favori" }, creer("a", { class: "t3", href: adresse(f.url) }, f.titre), creer("button", { type: "button", class: "bt li pe", "aria-label": `Retirer ${f.titre}`, onclick: () => { memoire.ecrire("favoris", memoire.lire("favoris", []).filter((x) => x.url !== f.url)); afficher(); } }, "Retirer"))));
    montrer(aucun, l.length === 0);
  };
  afficher();
}
