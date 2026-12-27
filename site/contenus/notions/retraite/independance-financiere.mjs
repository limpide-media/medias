export default {
  rubrique: "retraite",
  slug: "independance-financiere",
  nom: "Indépendance financière",
  outil: "interets-composes",
  motCle: "indépendance financière",
  motsCles: ["règle des 4 %","combien pour vivre sans travailler","fire france"],
  titreSeo: "Indépendance financière : le calcul ×25 et ses limites",
  description: "Multiplie tes dépenses annuelles par 25 : c'est le repère de la règle des 4 %. Pour 1 500 € par mois, 450 000 €. Calcul, hypothèses et limites.",
  h1: "Indépendance financière : combien faut-il ?",
  definition: "L'indépendance financière est le moment où tes placements couvrent tes dépenses. Le repère courant : 25 fois tes dépenses annuelles. Il vient de la règle des 4 %, calculée sur des données américaines.",
  chiffres: [
    ["× 25", "tes dépenses annuelles"],
    ["450 000 €", "pour 1 500 € de dépenses par mois"],
    ["4 %", "retirés la première année"],
  ],
  sections: [
    ["Le calcul", `Tu dépenses 1 500 € par mois, soit 18 000 € par an. 18 000 × 25 = 450 000 €. Retirer 4 % de cette somme donne 18 000 € la première année.`],
    ["Ce qui accélère le plus", `Le taux d'épargne compte double : tu places plus et tu as besoin de moins. En France, les ménages épargnent en moyenne 17,2 % de leur revenu.`],
    ["Les limites de la règle", `- Elle repose sur l'historique des marchés américains.
- Elle vise une durée d'environ 30 ans.
- Elle ignore l'impôt et les frais, qui réduisent ce que tu touches.`],
    ["Combien de temps faut-il ?", `À 5 % par an, 500 € placés chaque mois donnent environ 408 000 € en 30 ans. À 1 000 € par mois, il faut environ 21 ans pour atteindre 450 000 €. Ces calculs ignorent les frais, l'impôt et l'inflation.`],
    ["Par où commencer", `1. Mesure tes dépenses sur trois mois.
2. Multiplie le total annuel par 25.
3. Compare avec ton épargne actuelle.
4. Teste plusieurs versements dans le simulateur.`],
  ],
  aSavoir: "Ce repère donne un ordre de grandeur. Une baisse des marchés au début des retraits peut vider le capital plus vite.",
  faq: [
    ["Peut-on y arriver avec un salaire moyen ?", "Le résultat dépend surtout du taux d'épargne et du temps. Le simulateur d'intérêts composés permet de tester plusieurs durées."],
    ["Que veut dire FIRE ?", "C'est le sigle anglais du mouvement qui vise l'indépendance financière et un départ anticipé."],
    ["Faut-il arrêter de travailler ?", "Chacun choisit. Beaucoup visent une marge de liberté : temps partiel, pause, changement de métier."],
  ],
  quiz: [
    ["Le repère courant est de 25 fois ses dépenses annuelles.", true, "Soit 450 000 € pour 1 500 € de dépenses par mois."],
    ["Ce capital garantit un revenu à vie.", false, "Une baisse des marchés au début des retraits peut le vider plus vite."],
    ["Le taux d'épargne compte autant que le salaire.", true, "Il fixe à la fois ce que tu places et ce que tu dépenses."],
  ],
  liees: ["interets-composes","regle-50-30-20","etf"],
  sources: "Insee, calcul Limpide",
  verifie: "novembre 2026",
};
