export default {
  rubrique: "bourse",
  slug: "investissement-programme",
  nom: "Investissement programmé",
  outil: "interets-composes",
  motCle: "investissement programmé",
  motsCles: ["dca définition","investir 100 euros par mois","versement programmé"],
  titreSeo: "Investissement programmé (DCA) : méthode et limites",
  description: "Placer 100 € par mois ou tout d'un coup ? Le principe du versement régulier, son effet sur le prix moyen et ce qu'en disent les études.",
  h1: "Investissement programmé : lisser ton prix d'entrée",
  definition: "L'investissement programmé consiste à placer la même somme à date fixe, quel que soit le marché. Quand le prix baisse, ta somme donne plus de parts. Tu évites ainsi de devoir deviner le bon moment.",
  chiffres: [
    ["7,70 €", "prix moyen payé par Léa dans l'exemple"],
    ["8,00 €", "moyenne des prix sur l'année"],
    ["2 fois sur 3", "tout placer d'un coup a fait mieux"],
  ],
  sections: [
    ["Le principe, avec Léa et Tom", `Léa place 100 € par mois. Tom place 1 200 € en janvier. Le prix d'une part passe de 10 € à 6 €, puis revient à 10 €.

| | Léa | Tom |
| --- | --- | --- |
| Parts obtenues | 155,8 | 120 |
| Valeur en décembre | 1 558 € | 1 200 € |`],
    ["Versement régulier ou somme unique", `Si le prix monte toute l'année, de 10 € à 12 €, le résultat s'inverse. Tom arrive à 1 440 €, Léa à 1 313 €.

Sur les marchés passés étudiés, placer tout d'un coup a fait mieux environ deux fois sur trois. Le versement régulier réduit surtout le risque d'entrer juste avant une chute.`],
    ["Pourquoi il aide quand même", `- Il convient à qui épargne sur son salaire, mois après mois.
- Il transforme une décision difficile en habitude.
- Il évite d'attendre un « bon moment » qui ne vient pas.`],
    ["Mettre en place un versement", `1. Constitue d'abord ton épargne de précaution.
2. Choisis un montant tenable toute l'année.
3. Fixe une date, juste après la paie.
4. Regarde les frais de chaque ordre.
5. Fais le point une fois par an.`],
    ["Le piège des frais fixes", `Un ordre à 1 € de frais sur 25 € placés coûte 4 %. Sur 100 €, il coûte 1 %. Si les frais sont fixes, un versement tous les trois mois peut revenir moins cher.`],
  ],
  aSavoir: "Lisser le prix ne supprime pas le risque. Si le marché baisse longtemps, ton placement baisse aussi.",
  faq: [
    ["Que veut dire DCA ?", "« Dollar-cost averaging » : l'expression anglaise pour l'investissement à montant fixe et à date régulière."],
    ["Peut-on arrêter quand on veut ?", "Oui, dans la plupart des cas. Vérifie les conditions de ton contrat ou de ton courtier."],
    ["Quel jour du mois choisir ?", "Aucun jour n'a d'avantage démontré ici. La régularité compte plus que la date."],
  ],
  quiz: [
    ["Investir la même somme chaque mois donne plus de parts quand le prix baisse.", true, "C'est l'effet de lissage : 7,70 € payés en moyenne, pour 8,00 € de prix moyen."],
    ["Lisser ses versements a fait mieux que tout placer d'un coup dans la plupart des cas.", false, "Tout placer d'un coup a fait mieux 2 fois sur 3 dans l'étude citée."],
    ["Lisser les prix supprime le risque de perte.", false, "Si le marché baisse longtemps, le placement baisse aussi."],
  ],
  liees: ["etf","pea","diversification","epargne-de-precaution"],
  sources: "Vanguard (2012), PWL Capital (2020) · calcul Limpide",
  verifie: "novembre 2026",
};
