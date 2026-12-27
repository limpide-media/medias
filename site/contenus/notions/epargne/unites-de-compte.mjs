export default {
  rubrique: "epargne",
  slug: "unites-de-compte",
  nom: "Unités de compte",
  motCle: "unité de compte assurance vie",
  motsCles: ["unités de compte définition","risque unités de compte","frais unités de compte"],
  titreSeo: "Unité de compte en assurance vie : risques et exemple",
  description: "Les unités de compte suivent les marchés, sans garantie du capital. Exemple : 10 000 € placés deviennent 13 000 € ou 8 700 € en cinq ans.",
  h1: "Unités de compte : l'assurance vie qui monte et qui baisse",
  definition: "Une unité de compte est une part de fonds logée dans une assurance vie. L'assureur garantit le nombre de parts. Leur valeur suit les marchés : tu peux gagner, et tu peux perdre une partie de ta mise.",
  chiffres: [
    ["+30 %", "fonds d'actions, de 2021 à 2025"],
    ["−13 %", "fonds immobiliers, même période"],
    ["2,5 %", "de frais par an environ, contrat et fonds"],
  ],
  sections: [
    ["Que contient une unité de compte ?", `- Des actions de France ou du monde entier.
- Des obligations d'États et d'entreprises.
- De l'immobilier, avec des SCPI par exemple.
- Des ETF, quand le contrat en propose.`],
    ["Deux scénarios sur cinq ans", `Léa et Tom placent chacun 10 000 € début 2021, dans la même assurance vie.

| | Léa | Tom |
| --- | --- | --- |
| Support | Fonds d'actions | Fonds immobiliers |
| Évolution moyenne | +30 % | −13 % |
| Valeur fin 2025 | 13 000 € | 8 700 € |

Ces moyennes sont calculées avant les frais du contrat.`],
    ["Deux étages de frais", `En 2025, le contrat prenait en moyenne 0,88 % par an. Les fonds prenaient 1,60 % de plus. Total : environ 2,5 %, soit 248 € par an pour 10 000 €.

Les ETF d'actions tombent à 0,29 % de frais en moyenne.`],
    ["Les questions à te poser avant de choisir", `1. Dans combien d'années auras-tu besoin de cet argent ?
2. Quelle baisse peux-tu supporter sans retirer ?
3. Quels frais s'ajoutent, étage par étage ?
4. Le fonds dépend-il d'un seul secteur ?`],
    ["Garantie ou non : la comparaison", `| | Fonds en euros | Unités de compte |
| --- | --- | --- |
| Capital | Garanti, hors frais | Non garanti |
| Qui porte le risque | L'assureur | Toi |
| Rendement | Modéré | Variable, positif ou négatif |`],
  ],
  aSavoir: "Le mot « assurance vie » rassure. Le niveau de risque dépend pourtant de ce que tu mets dans le contrat.",
  faq: [
    ["Peut-on revenir au fonds en euros ?", "Oui, en général. Cette opération s'appelle un arbitrage. Des frais peuvent s'appliquer selon le contrat."],
    ["Les unités de compte sont-elles fréquentes ?", "Oui. En 2025, elles ont reçu 38 % des versements en assurance vie, selon l'ACPR."],
    ["Que se passe-t-il si le marché baisse ?", "La valeur de tes parts baisse aussi. La perte devient définitive au moment du retrait."],
  ],
  quiz: [
    ["Une unité de compte garantit le capital versé.", false, "Sa valeur suit les marchés, à la hausse comme à la baisse."],
    ["On peut revenir d'une unité de compte vers le fonds en euros.", true, "L'opération s'appelle un arbitrage. Des frais peuvent s'appliquer."],
    ["Les frais du contrat et ceux du fonds s'additionnent.", true, "Dans l'exemple, ils atteignent environ 2,5 % par an."],
  ],
  liees: ["assurance-vie","fonds-en-euros","etf","scpi"],
  sources: "CCSF (rapport 2026), ACPR, ministère de l'Économie · calcul Limpide",
  verifie: "novembre 2026",
};
