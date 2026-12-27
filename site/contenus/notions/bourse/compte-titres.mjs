export default {
  rubrique: "bourse",
  slug: "compte-titres",
  nom: "Compte-titres",
  motCle: "compte-titres",
  motsCles: ["compte titre ordinaire","cto ou pea","fiscalité compte-titres 2026"],
  titreSeo: "Compte-titres : fonctionnement et fiscalité en 2026",
  description: "Le compte-titres ouvre l'accès aux actions du monde entier, sans plafond. Les gains supportent 31,4 % de flat tax. Règles, pertes et déclaration.",
  h1: "Compte-titres : toute la Bourse, sans plafond",
  definition: "Le compte-titres permet de détenir des actions, des obligations et des fonds du monde entier. Il n'a ni plafond ni durée. En échange, les gains supportent la flat tax de 31,4 %.",
  chiffres: [
    ["Aucun", "plafond de versement"],
    ["31,4 %", "de flat tax sur les gains en 2026"],
    ["10 ans", "pour déduire une perte des gains futurs"],
  ],
  sections: [
    ["Combien d'impôt sur les gains ?", `Tu revends avec 1 000 € de plus-value. La flat tax prend 314 € : 128 € d'impôt et 186 € de prélèvements sociaux. Il te reste 686 €.`],
    ["Que faire d'une perte ?", `Une perte à la revente s'appelle une moins-value. Elle se déduit de tes plus-values de l'année, puis des 10 années suivantes.

Tu perds 2 000 € en 2026, puis tu gagnes 3 000 € en 2027. L'impôt porte sur 1 000 €.`],
    ["Compte-titres ou PEA", `| | Compte-titres | PEA |
| --- | --- | --- |
| Titres | Monde entier | Europe et ETF éligibles |
| Plafond | Aucun | 150 000 € |
| Impôt sur les gains | 31,4 % | 18,6 % après 5 ans |`],
    ["À quoi sert-il quand on a un PEA ?", `Il prend le relais dans trois cas : les actions hors d'Europe, les obligations, et un PEA déjà plein. Beaucoup d'épargnants détiennent les deux.`],
    ["La déclaration au printemps", `1. Récupère l'imprimé fiscal unique envoyé par ta banque.
2. Compare-le aux montants préremplis.
3. Reporte les pertes des années passées.
4. Coche ou non l'option pour le barème.`],
  ],
  aSavoir: "La banque t'envoie chaque année un récapitulatif, l'imprimé fiscal unique. Il sert à vérifier ta déclaration au printemps.",
  faq: [
    ["Peut-on choisir le barème de l'impôt ?", "Oui. L'option vaut pour tous tes revenus de placement de l'année. Elle peut coûter moins cher si tu es imposé à 0 ou 11 %."],
    ["Combien de comptes-titres peut-on ouvrir ?", "Autant que tu veux, dans plusieurs établissements."],
    ["Quand l'impôt est-il payé ?", "Les dividendes subissent un acompte au versement. Les plus-values se règlent l'année suivante, après la déclaration."],
  ],
  quiz: [
    ["Le compte-titres a un plafond de versement.", false, "Aucun plafond ne s'applique, et tu peux en ouvrir plusieurs."],
    ["Une perte peut se déduire de gains futurs pendant 10 ans.", true, "Elle réduit les plus-values des dix années suivantes."],
    ["Le compte-titres est exonéré d'impôt après 5 ans.", false, "C'est la règle du PEA. Ici, la flat tax de 31,4 % s'applique."],
  ],
  liees: ["pea","flat-tax","dividendes","obligations"],
  sources: "Service-public, impots.gouv.fr",
  verifie: "octobre 2026",
};
