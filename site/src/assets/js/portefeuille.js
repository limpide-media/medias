// Portefeuille fictif : dix années tirées au sort, sur quatre supports inventés. Aucune donnée de marché réelle.
import { un, creer, montrer } from "./outillage.js";
import { euros, courbes, pourcent } from "./calculs.js";
// Nom, description, rendement moyen, dispersion, risque de faillite par an
export const SUPPORTS = [["Livret Rivage", "Une somme disponible, un intérêt modeste et stable.", 2, 0.4, 0], ["Obligations Horizon", "Des prêts à des États inventés. Petites variations.", 3.2, 5, 0], ["Indice Archipel", "Mille entreprises inventées, de vingt pays inventés.", 6.5, 16, 0], ["Boulangeries Tournesol", "Une seule entreprise. Elle peut doubler, ou fermer.", 7, 34, 0.03]];
const EVENEMENTS = [[-99, "Année noire : les marchés chutent, les gros titres s'affolent."], [-12, "Année difficile : beaucoup de baisses, quelques rares hausses."], [-3, "Année hésitante : les marchés reculent un peu."], [4, "Année calme : peu de mouvements."], [12, "Bonne année : les marchés montent."], [24, "Année euphorique : tout semble facile. L'est-ce vraiment ?"]];
const normale = (h) => Math.sqrt(-2 * Math.log(1 - h())) * Math.cos(2 * Math.PI * h());
// Une année : un choc commun aux marchés, puis une part propre à chaque support.
export function annee(hasard = Math.random) {
  const marche = normale(hasard);
  return SUPPORTS.map(([, , m, s, f], i) => { if (f && hasard() < f) return -100; const lien = [0, -0.1, 0.95, 0.45][i], r = m + s * (lien * marche + Math.sqrt(1 - lien * lien) * normale(hasard)); return Math.max(i === 0 ? 0.5 : -90, Math.min(140, r)); });
}
const zone = typeof document === "undefined" ? null : un("[data-portefeuille]");
if (zone) {
  const DUREE = 10, DEPART = 10000, FRAIS = 0.005; let etat;
  const nouveau = () => { etat = { an: 0, poids: [40, 20, 30, 10], valeurs: null, serie: [DEPART], livret: [DEPART], frais: 0, pire: 0, ferme: false }; dessiner(); };
  const total = () => etat.serie.at(-1);
  const dessiner = () => {
    const somme = creer("p", { class: "fort", role: "status" }), avancer = creer("button", { type: "button", class: "bt or debut" }, etat.an === 0 ? "Lancer la première année" : `Passer à l'année ${etat.an + 1}`);
    const maj = () => { const s = etat.poids.reduce((a, b) => a + b, 0); somme.textContent = s === 100 ? "Répartition complète : 100 %" : `Total : ${s} %. Il doit faire 100 %.`; avancer.disabled = s !== 100; };
    const curseurs = SUPPORTS.map(([nom, desc], i) => { const sortie = creer("output", { class: "t4 uni" }, `${etat.poids[i]} %`), c = creer("input", { type: "range", class: "curseur", min: 0, max: 100, step: 5, value: etat.poids[i] }); c.setAttribute("aria-label", nom); c.addEventListener("input", () => { etat.poids[i] = Number(c.value); sortie.textContent = `${c.value} %`; maj(); }); return creer("div", { class: "pile g4" }, creer("div", { class: "entre serree" }, creer("span", { class: "demi" }, nom), sortie), creer("span", { class: "pt" }, desc), c); });
    const tableau = creer("div", { class: "pile g16", role: "status" }); tableau.setAttribute("aria-live", "polite");
    const graphe = creer("div", {}); graphe.innerHTML = etat.serie.length > 1 ? courbes(etat.serie, etat.livret) : ""; // SVG produit par calculs.js, à partir de nombres
    tableau.append(creer("p", { class: "txt" }, etat.an ? `Après ${etat.an} ${etat.an > 1 ? "ans" : "an"}` : "Au départ"), creer("p", { class: "geant resultat" }, euros(total())), creer("p", { class: "chapo" }, etat.texte ?? "Choisis une répartition, puis lance la première année."));
    if (etat.detail) tableau.append(creer("dl", { class: "lignes" }, ...etat.detail.map((r, i) => creer("div", {}, creer("dt", {}, SUPPORTS[i][0]), creer("dd", {}, r <= -100 ? "Faillite" : `${r >= 0 ? "+" : "−"}${pourcent(Math.abs(r), 1)}`)))));
    tableau.append(graphe); if (etat.an) tableau.append(creer("div", { class: "legendes" }, creer("span", { class: "li2" }, "Ta répartition"), creer("span", { class: "lv" }, "Tout sur le livret")));
    avancer.addEventListener("click", () => { jouer(); });
    const fini = etat.an === DUREE;
    zone.replaceChildren(creer("div", { class: "boite duo13 debut-grille" }, fini ? conclusion() : creer("div", { class: "pile g24" }, creer("h2", { class: "t3" }, etat.an ? "Garde ou change ta répartition" : "Ta répartition"), ...curseurs, somme, avancer, creer("p", { class: "pt" }, "Chaque changement coûte 0,5 % des sommes déplacées.")), tableau));
    if (!fini) maj();
  };
  function jouer() {
    const avant = total(), cibles = etat.poids.map((p) => (avant * p) / 100), deplace = etat.valeurs ? cibles.reduce((s, c, i) => s + Math.max(0, c - etat.valeurs[i]), 0) : 0;
    const change = etat.ancien && etat.ancien.some((p, i) => p !== etat.poids[i]), frais = change ? deplace * FRAIS : 0, r = annee();
    etat.valeurs = cibles.map((c, i) => c * (1 - frais / avant) * (1 + r[i] / 100)); etat.ancien = [...etat.poids]; etat.frais += frais; etat.an++;
    const apres = etat.valeurs.reduce((a, b) => a + b, 0), v = (apres / avant - 1) * 100; etat.serie.push(apres); etat.livret.push(etat.livret.at(-1) * (1 + r[0] / 100)); etat.pire = Math.min(etat.pire, v); etat.detail = r;
    etat.texte = `${EVENEMENTS.filter(([min]) => r[2] >= min).at(-1)[1]} Ton total ${v >= 0 ? "gagne" : "perd"} ${pourcent(Math.abs(v), 1)}.${r[3] <= -100 ? " Boulangeries Tournesol a fermé." : ""}`;
    dessiner(); (un("button.or", zone) ?? un("h2", zone)).focus?.({ preventScroll: true });
  }
  const conclusion = () => {
    const f = total(), reel = f / Math.pow(1.02, DUREE), l = etat.livret.at(-1);
    return creer("div", { class: "pile g16" }, creer("h2", { class: "t2", tabIndex: -1 }, "Dix ans plus tard"), creer("dl", { class: "lignes" }, ...[["Ta répartition", euros(f)], ["En euros du départ, avec 2 % d'inflation", euros(reel)], ["Tout sur le livret", euros(l)], ["Ta pire année", `−${pourcent(Math.abs(etat.pire), 1)}`], ["Frais payés", euros(etat.frais)]].map(([a, b]) => creer("div", {}, creer("dt", {}, a), creer("dd", {}, b)))), creer("p", { class: "txt" }, f > l ? "Cette fois, le risque a payé. Avec un autre tirage, il aurait pu coûter." : "Cette fois, le livret passe devant. Avec un autre tirage, l'ordre pourrait changer."), creer("button", { type: "button", class: "bt or debut", onclick: nouveau }, "Rejouer dix ans"));
  };
  nouveau(); montrer(zone);
}
