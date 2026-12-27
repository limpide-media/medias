export default {
  rubrique: "epargne",
  slug: "interets-composes",
  nom: "Intérêts composés",
  outil: "interets-composes",
  motCle: "intérêts composés",
  motsCles: ["calcul intérêts composés","formule intérêts composés","règle de 72"],
  titreSeo: "Intérêts composés : définition, formule et exemple",
  description: "Les intérêts composés rapportent à leur tour des intérêts. À 100 € par mois, dix ans d'avance doublent le résultat à 60 ans. Formule et règle de 72.",
  h1: "Intérêts composés : quand tes intérêts travaillent",
  definition: "Les intérêts composés sont des intérêts qui produisent eux-mêmes des intérêts. Chaque année, le calcul repart d'une somme plus grande. Le temps compte alors autant que le montant versé.",
  chiffres: [
    ["81 500 €", "Léa, 100 € par mois pendant 30 ans à 5 %"],
    ["40 600 €", "Tom, 100 € par mois pendant 20 ans à 5 %"],
    ["14 ans", "pour doubler une somme à 5 %"],
  ],
  sections: [
    ["L'exemple de Léa et Tom", `Les deux versent 100 € par mois, à 5 % par an. Léa commence à 30 ans, Tom à 40 ans.

À 60 ans, Léa a versé 36 000 € et possède environ 81 500 €. Tom a versé 24 000 € et possède environ 40 600 €. Dix ans d'avance doublent le résultat.`],
    ["La formule", `Capital final = capital de départ × (1 + taux) puissance nombre d'années.

Pour 1 000 € à 5 % pendant 10 ans : 1 000 × 1,05 puissance 10 = 1 629 €.`],
    ["La règle de 72", `Divise 72 par le taux : tu obtiens à peu près le nombre d'années pour doubler. À 5 %, il faut environ 14 ans. À 1,7 %, environ 42 ans.`],
    ["Avec l'inflation, le résultat change", `Un placement rapporte 5 %, et les prix montent de 2 %. Ton pouvoir d'achat progresse seulement de 3 % environ. Le simulateur Limpide affiche les deux lignes : le montant sur ton compte et sa valeur en euros d'aujourd'hui.`],
    ["Les erreurs fréquentes", `- Attendre d'avoir « assez » pour commencer.
- Oublier les frais, qui se composent eux aussi.
- Prendre un rendement passé pour une promesse.`],
  ],
  aSavoir: "L'exemple ignore les frais, l'impôt et l'inflation. Un rendement de 5 % par an n'est jamais garanti, et un placement en Bourse peut baisser.",
  faq: [
    ["Quelle différence avec les intérêts simples ?", "Les intérêts simples se calculent toujours sur la somme de départ. Les intérêts composés s'ajoutent au capital, puis rapportent à leur tour."],
    ["Le Livret A utilise-t-il les intérêts composés ?", "Oui. Les intérêts versés le 31 décembre rapportent dès le 1er janvier suivant."],
    ["À quelle fréquence les intérêts sont-ils ajoutés ?", "Cela dépend du placement : une fois par an pour un Livret A, chaque jour ou presque pour un fonds."],
  ],
  quiz: [
    ["À 5 % par an, une somme double en 14 ans environ.", true, "La règle de 72 le confirme : 72 divisé par 5 donne un peu plus de 14."],
    ["Commencer dix ans plus tôt rapporte dix ans de versements, rien de plus.", false, "Léa verse 12 000 € de plus que Tom et termine avec 40 900 € de plus."],
    ["Un rendement de 5 % par an est garanti sur longue durée.", false, "Aucun rendement de ce niveau n'est garanti. La Bourse peut baisser."],
  ],
  liees: ["independance-financiere","livret-a","etf","inflation"],
  sources: "Calcul Limpide, hors frais et impôts",
  verifie: "octobre 2026",
};
