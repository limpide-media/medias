export default {
  rubrique: "bourse",
  slug: "pea",
  nom: "PEA",
  motCle: "pea",
  motsCles: ["plan d'épargne en actions","plafond pea","pea 5 ans","fiscalité pea 2026"],
  titreSeo: "PEA : plafond, règle des 5 ans et impôt en 2026",
  description: "Le PEA permet d'investir en actions européennes jusqu'à 150 000 €. Après 5 ans, les gains échappent à l'impôt sur le revenu. Règles et exemple.",
  h1: "PEA : investir en actions avec moins d'impôt",
  definition: "Le PEA est le plan d'épargne en actions. Il accueille des actions européennes et certains ETF, jusqu'à 150 000 € de versements. Après 5 ans, tes gains échappent à l'impôt sur le revenu.",
  chiffres: [
    ["150 000 €", "plafond des versements"],
    ["5 ans", "avant l'exonération d'impôt sur le revenu"],
    ["18,6 %", "de prélèvements sociaux sur les gains"],
  ],
  sections: [
    ["Avant et après 5 ans", `| Retrait | Ce que tu paies sur les gains |
| --- | --- |
| Avant 5 ans | 31,4 %, et le plan ferme en principe |
| Après 5 ans | 18,6 % de prélèvements sociaux seulement |

Le compteur démarre au premier versement. Ouvrir tôt avec une petite somme lance la durée.`],
    ["Ce que tu peux y mettre", `- Des actions d'entreprises européennes.
- Des ETF éligibles, dont certains suivent des indices mondiaux.
- Avec un PEA-PME en plus, le plafond global monte à 225 000 €.

Les gains restés dans le plan ne sont pas imposés.`],
    ["Exemple chiffré", `Ton PEA a 6 ans et 2 000 € de gains. Tu retires tout : 372 € de prélèvements sociaux, soit 1 628 € de gains pour toi. Sur un compte-titres, la flat tax prendrait 628 €.`],
    ["Ouvrir un PEA, étape par étape", `1. Compare les frais : courtage, droits de garde, transfert.
2. Ouvre le plan dans une banque ou chez un courtier.
3. Fais un premier versement : c'est lui qui lance les 5 ans.
4. Choisis tes titres, ou laisse l'argent en attente dans le plan.`],
    ["Les erreurs fréquentes", `- Retirer avant 5 ans sans connaître la conséquence.
- Placer une somme dont tu auras besoin bientôt.
- Multiplier les petits ordres, dont les frais s'accumulent.`],
  ],
  aSavoir: "Les actions montent et baissent. Tu peux perdre une partie de ton capital, même après 5 ans.",
  faq: [
    ["Peut-on avoir deux PEA ?", "Non. Un seul PEA par personne majeure, et deux au maximum par foyer fiscal pour un couple."],
    ["Peut-on retirer de l'argent après 5 ans sans fermer le plan ?", "Oui. Après 5 ans, les retraits partiels sont possibles et tu peux continuer à verser."],
    ["Peut-on transférer un PEA ?", "Oui, vers une autre banque, sans perdre l'ancienneté. Des frais de transfert, plafonnés par la loi, peuvent s'appliquer."],
  ],
  quiz: [
    ["Après 5 ans, un retrait partiel ferme le PEA.", false, "Le plan reste ouvert et tu peux continuer à verser."],
    ["Les gains d'un PEA de plus de 5 ans échappent à l'impôt sur le revenu.", true, "Les prélèvements sociaux de 18,6 % restent dus."],
    ["Les gains comptent dans le plafond de 150 000 €.", false, "Seuls les versements comptent."],
  ],
  liees: ["compte-titres","etf","flat-tax","diversification"],
  sources: "Service-public, Banque de France",
  verifie: "octobre 2026",
};
