// Portefeuille fictif : dix vraies années, tirées dans le désordre. L'année se révèle après le choix. Aucun argent réel.
import { un, creer, montrer } from "./outillage.js";
import { euros, courbes, pourcent } from "./calculs.js";
export const melanger = (n, hasard = Math.random) => { const l = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(hasard() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
// Une année : les frais portent sur les sommes déplacées, puis chaque support varie.
export function avancer(valeurs, poids, variations, change, taux = 0.005) {
  const avant = valeurs.reduce((a, b) => a + b, 0), cibles = poids.map((p) => (avant * p) / 100);
  const frais = change ? cibles.reduce((s, c, i) => s + Math.max(0, c - valeurs[i]), 0) * taux : 0;
  return { frais, valeurs: cibles.map((c, i) => c * (1 - frais / avant) * (1 + variations[i] / 100)) };
}
const signe = (v) => `${v >= 0 ? "+" : "−"}${pourcent(Math.abs(v), 1)}`;
const zone = typeof document === "undefined" ? null : un("[data-portefeuille]");
if (zone) {
  const { annees, supports, inflation, evenements } = JSON.parse(zone.dataset.portefeuille), DUREE = annees.length, DEPART = 10000; let etat;
  const nouveau = () => { etat = { an: 0, ordre: melanger(DUREE), poids: supports.map((s) => s[3]), ancien: null, valeurs: supports.map((s) => (DEPART * s[3]) / 100), serie: [DEPART], livret: [DEPART], cac: DEPART, prix: 1, frais: 0, pire: 0 }; dessiner(); };
  const total = () => etat.serie.at(-1);
  const lignes = (l) => creer("dl", { class: "lignes" }, ...l.map(([a, b]) => creer("div", {}, creer("dt", {}, a), creer("dd", {}, b))));
  const dessiner = () => {
    const somme = creer("p", { class: "fort", role: "status" }), suite = creer("button", { type: "button", class: "bt or debut" }, etat.an === 0 ? "Lancer la première année" : `Passer à l'année ${etat.an + 1}`);
    const maj = () => { const s = etat.poids.reduce((a, b) => a + b, 0); somme.textContent = s === 100 ? "Répartition complète : 100 %" : `Total : ${s} %. Il doit faire 100 %.`; suite.disabled = s !== 100; };
    const curseurs = supports.map(([nom, desc], i) => { const sortie = creer("output", { class: "t4 uni" }, `${etat.poids[i]} %`), c = creer("input", { type: "range", class: "curseur", min: 0, max: 100, step: 5, value: etat.poids[i] }); c.setAttribute("aria-label", nom); c.addEventListener("input", () => { etat.poids[i] = Number(c.value); sortie.textContent = `${c.value} %`; maj(); }); return creer("div", { class: "pile g4" }, creer("div", { class: "entre serree" }, creer("span", { class: "demi" }, nom), sortie), creer("span", { class: "pt" }, desc), c); });
    const tableau = creer("div", { class: "pile g16 collant", role: "status" }); tableau.setAttribute("aria-live", "polite");
    const graphe = creer("div", {}); graphe.innerHTML = etat.serie.length > 1 ? courbes(etat.serie, etat.livret) : ""; // SVG produit par calculs.js, à partir de nombres
    tableau.append(creer("p", { class: "txt" }, etat.an ? `Après ${etat.an} ${etat.an > 1 ? "ans" : "an"}` : "Au départ"), creer("p", { class: "geant resultat" }, euros(total())), creer("p", { class: "chapo" }, etat.texte ?? "Choisis une répartition, puis lance la première année. Tu sauras laquelle ensuite."));
    if (etat.detail) tableau.append(lignes(etat.detail.map((r, i) => [supports[i][0], signe(r)])));
    tableau.append(graphe); if (etat.an) tableau.append(creer("div", { class: "legendes" }, creer("span", { class: "li2" }, "Ta répartition"), creer("span", { class: "lv" }, "Tout sur le Livret A")));
    suite.addEventListener("click", jouer);
    const fini = etat.an === DUREE;
    zone.replaceChildren(creer("div", { class: "boite duo13 debut-grille" }, fini ? conclusion() : creer("div", { class: "pile g24" }, creer("h2", { class: "t3" }, etat.an ? "Garde ou change ta répartition" : "Ta répartition"), ...curseurs, somme, suite, creer("p", { class: "pt" }, "Chaque changement coûte 0,5 % des sommes déplacées.")), tableau));
    if (!fini) maj();
  };
  function jouer() {
    const i = etat.ordre[etat.an], variations = supports.map((s) => s[2][i]), avant = total();
    const change = Boolean(etat.ancien?.some((p, k) => p !== etat.poids[k])), pas = avancer(etat.valeurs, etat.poids, variations, change);
    Object.assign(etat, { valeurs: pas.valeurs, ancien: [...etat.poids], frais: etat.frais + pas.frais, an: etat.an + 1, detail: variations, cac: etat.cac * (1 + variations[1] / 100), prix: etat.prix * (1 + inflation[i] / 100) });
    const apres = pas.valeurs.reduce((a, b) => a + b, 0), v = (apres / avant - 1) * 100; etat.serie.push(apres); etat.livret.push(etat.livret.at(-1) * (1 + variations[0] / 100)); etat.pire = Math.min(etat.pire, v);
    etat.texte = `C'était ${annees[i]}. ${evenements[annees[i]]} Ton total ${v >= 0 ? "gagne" : "perd"} ${pourcent(Math.abs(v), 1)}.`;
    dessiner(); (un("button.or", zone) ?? un("h2", zone)).focus?.({ preventScroll: true });
  }
  const conclusion = () => {
    const f = total(), l = etat.livret.at(-1);
    return creer("div", { class: "pile g16" }, creer("h2", { class: "t2", tabIndex: -1 }, "Dix ans plus tard"), lignes([["Ta répartition", euros(f)], [`En euros de ${annees[0]}, inflation déduite`, euros(f / etat.prix)], ["Tout sur le Livret A", euros(l)], ["Tout sur le CAC 40", euros(etat.cac)], ["Ta pire année", etat.pire < 0 ? signe(etat.pire) : "Aucune baisse"], ["Frais payés", euros(etat.frais)]]),
      creer("p", { class: "txt" }, f > l ? "Sur ces dix années, le risque a payé. Dix autres années auraient pu donner l'inverse." : "Sur ces dix années, le livret passe devant. Dix autres années auraient pu donner l'inverse."),
      creer("p", { class: "pt" }, "Exemple pédagogique, sans conseil en investissement. Les performances passées ne préjugent pas des performances futures."), creer("button", { type: "button", class: "bt or debut", onclick: nouveau }, "Rejouer, dans un autre ordre"));
  };
  nouveau(); montrer(zone);
}
