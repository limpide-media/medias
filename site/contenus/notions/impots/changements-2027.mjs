export default {
  rubrique: "impots",
  slug: "changements-2027",
  nom: "Ce qui change en 2027",
  motCle: "budget 2027 ce qui change",
  motsCles: ["impôt 2027 barème","retraite janvier 2027","csg chômage 2027","pel 2027"],
  titreSeo: "Budget 2027 : ce qui change pour ton argent",
  description: "Barème de l'impôt, retraites, aides, PEL, chômage, dons : ce qui change en 2027. Chaque mesure indique si elle est publiée ou en attente.",
  h1: "Budget 2027 : ce qui change, et ce qui attend",
  definition: "Le Parlement a adopté les deux budgets de 2027 le 18 décembre 2026. Au 25 décembre, le Conseil constitutionnel les examine et rien n'est publié. Cette page sépare ce qui change déjà de ce qui reste à confirmer.",
  chiffres: [
    ["+2,2 %", "sur les tranches de l'impôt, à confirmer"],
    ["2,5 %", "taux des PEL ouverts en 2027, publié"],
    ["+1,8 %", "sur les retraites de base, à confirmer"],
  ],
  sections: [
    ["Déjà officiel", `| Sujet | Ce qui change | Depuis ou à partir de |
| --- | --- | --- |
| SMIC | 12,51 € brut de l'heure | 1er décembre 2026 |
| PEL | 2,5 % pour un nouveau plan | 1er janvier 2027 |
| Taux d'usure | Nouveaux plafonds | 1er janvier 2027 |
| Livret A | Nouveau taux, à annoncer mi-janvier | 1er février 2027 |`],
    ["Ton impôt : à confirmer", `- Les tranches du barème montent de 2,2 %. Celle à 30 % débuterait à 30 231 € par part.
- L'avantage par demi-part passerait de 1 807 € à 1 847 €.

Si ton revenu augmente de 2,2 %, ton impôt resterait stable en proportion.`],
    ["Retraites et aides : à confirmer", `- Retraites de base : hausse d'environ 1,8 % en janvier.
- Prime d'activité : aucune hausse en 2027.
- Aides au logement : aucune hausse en 2027.`],
    ["Chômage et dons : à confirmer", `- La CSG au taux normal sur les allocations passerait de 6,2 % à 9,2 %. Les allocations exonérées ou au taux réduit ne bougent pas.
- Le don d'argent sans impôt à un enfant monterait à 70 000 € en 2027.`],
    ["Trois gestes pour janvier", `1. Compare ton premier versement de l'année à celui de décembre.
2. Vérifie ton taux de prélèvement sur impots.gouv.fr.
3. Note le 1er février pour le taux de tes livrets.`],
  ],
  aSavoir: "Une mesure adoptée peut encore être censurée. Limpide met cette page à jour après la publication au Journal officiel, avec la date.",
  faq: [
    ["Le budget 2027 est-il en vigueur ?", "Pas au 25 décembre 2026. Il attend la décision du Conseil constitutionnel, puis sa publication."],
    ["Quels revenus suivent le nouveau barème ?", "Ceux de 2026, que tu déclares au printemps 2027."],
    ["Le Livret A va-t-il changer ?", "Oui, le 1er février 2027. Le taux sera proposé par la Banque de France vers la mi-janvier."],
  ],
  quiz: [
    ["Au 25 décembre 2026, le budget 2027 est en vigueur.", false, "Il attend la décision du Conseil constitutionnel, puis sa publication."],
    ["Le taux du Livret A peut changer le 1er février 2027.", true, "La Banque de France propose un taux vers la mi-janvier."],
    ["Un PEL ouvert en 2027 rapporte 2,5 % brut.", true, "Ce taux est publié. Il s'applique aux nouveaux plans."],
  ],
  liees: ["tranche-marginale","donation","pel","livret-a"],
  sources: "Conseil constitutionnel, Journal officiel du 24 décembre 2026, ministère du Travail",
  verifie: "décembre 2026",
};
