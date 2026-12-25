export default {
  rubrique: "impots",
  slug: "quotient-familial",
  nom: "Quotient familial",
  outil: "impot-revenu",
  motCle: "quotient familial",
  motsCles: ["nombre de parts impôt","plafond quotient familial","demi-part enfant","parent isolé impôt"],
  titreSeo: "Quotient familial : parts, calcul et plafond",
  description: "Les parts divisent le revenu avant l'impôt. Exemple d'un écart de 3 336 € à revenu égal, et limite de l'avantage par demi-part.",
  h1: "Quotient familial : même revenu, deux impôts",
  definition: "Le quotient familial adapte l'impôt à la taille du foyer. Le revenu est divisé par un nombre de parts avant d'appliquer le barème. Plus il y a de parts, plus l'impôt baisse, dans la limite d'un plafond.",
  chiffres: [
    ["1/2 part", "pour chacun des deux premiers enfants"],
    ["3 336 €", "d'écart à revenu égal dans l'exemple"],
    ["1 807 €", "d'avantage maximum par demi-part en 2026"],
  ],
  sections: [
    ["Compter ses parts", `| Foyer | Parts |
| --- | --- |
| Personne seule | 1 |
| Couple marié ou pacsé | 2 |
| Couple avec 1 enfant | 2,5 |
| Couple avec 2 enfants | 3 |
| Couple avec 3 enfants | 4 |

Un parent qui élève seul ses enfants a droit à une demi-part de plus.`],
    ["L'exemple à revenu égal", `Deux couples ont 70 000 € de revenu imposable. Celui de Léa n'a pas d'enfant, celui de Tom en a deux.

- Léa : 2 parts, 35 000 € par part, 7 208 € d'impôt.
- Tom : 3 parts, 23 333 € par part, 3 872 € d'impôt.

Chez Tom, aucun euro n'atteint la tranche à 30 %.`],
    ["Le calcul en trois étapes", `1. Divise le revenu imposable par le nombre de parts.
2. Applique le barème à une part.
3. Multiplie le résultat par le nombre de parts.`],
    ["Le plafond de l'avantage", `Avec 120 000 € de revenu, deux enfants feraient gagner 6 896 € sans plafond. L'avantage est limité à 1 807 € par demi-part : 3 614 € au total.

Le budget 2027 porte ce plafond à 1 847 €. Le texte attend sa publication au Journal officiel.`],
    ["Les erreurs fréquentes", `- Oublier de déclarer une naissance ou un divorce.
- Compter une part entière dès le premier enfant.
- Croire que l'avantage grandit toujours avec le revenu.`],
  ],
  aSavoir: "Un enfant majeur peut être rattaché à ton foyer ou déclarer seul. Compare les deux calculs avant de choisir.",
  faq: [
    ["Combien de parts pour trois enfants ?", "Quatre parts pour un couple : deux pour les parents, puis une demi, une demi et une part entière."],
    ["Et en garde alternée ?", "Les parts de l'enfant sont en principe partagées entre les deux parents, un quart de part chacun."],
    ["Les concubins ont-ils deux parts ?", "Non. Sans mariage ni pacs, chacun fait sa propre déclaration."],
  ],
  quiz: [
    ["Le premier enfant donne une part entière à un couple.", false, "Les deux premiers donnent une demi-part chacun. Le troisième donne une part."],
    ["L'avantage lié aux enfants est plafonné.", true, "1 807 € au plus par demi-part, pour l'impôt payé en 2026."],
    ["Deux concubins font une déclaration commune.", false, "Sans mariage ni pacs, chacun déclare seul."],
  ],
  liees: ["tranche-marginale","prelevement-a-la-source","changements-2027"],
  sources: "Service-public, impots.gouv.fr · calcul Limpide",
  verifie: "décembre 2026",
};
