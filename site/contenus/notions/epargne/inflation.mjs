export default {
  rubrique: "epargne",
  slug: "inflation",
  nom: "Inflation",
  outil: "interets-composes",
  motCle: "inflation définition",
  motsCles: ["inflation france 2026","calcul inflation","inflation et épargne","pouvoir d'achat"],
  titreSeo: "Inflation : définition simple et effet sur ton épargne",
  description: "L'inflation mesure la hausse des prix : 2,8 % sur un an en novembre 2026. Comment elle se calcule et ce qu'elle retire à ton livret, en euros.",
  h1: "Inflation : définition, et course contre ton livret",
  definition: "L'inflation est la hausse générale des prix. En France, elle atteint 2,8 % sur un an en novembre 2026, selon l'Insee. Quand elle dépasse le taux de ton livret, ton argent permet d'acheter moins de choses.",
  chiffres: [
    ["2,8 %", "hausse des prix sur un an, novembre 2026"],
    ["1,7 %", "taux du Livret A depuis août 2026"],
    ["−1,1 %", "de pouvoir d'achat sur un an au même rythme"],
  ],
  sections: [
    ["Comment se mesure l'inflation", `Chaque mois, l'Insee suit les prix d'un grand panier : alimentation, énergie, loyers, transports, services. Chaque produit pèse selon sa place dans les dépenses des ménages.

Le résultat est une moyenne. Ta propre hausse peut être plus forte si tu roules beaucoup ou si tu te chauffes au gaz.`],
    ["Ton livret contre les prix", `Tu places 10 000 € sur un Livret A à 1,7 %. Un an après, tu as 10 170 €. Le même panier de courses est passé de 10 000 € à 10 280 €.

Il te manque 110 €. En pouvoir d'achat, tu perds environ 1,1 %.`],
    ["La formule à retenir", `Rendement réel = rendement affiché moins inflation.

| Placement à | Prix à +2,8 % | Résultat réel, environ |
| --- | --- | --- |
| 1,7 % | 2,8 % | −1,1 % |
| 2,5 % | 2,8 % | −0,3 % |
| 5 % | 2,8 % | +2,2 % |`],
    ["Salaire, loyer, retraite : ce qui suit les prix", `- **SMIC** : la loi prévoit qu'il suive les prix.
- **Loyer** : le propriétaire peut l'augmenter une fois par an, dans la limite d'un indice officiel.
- **Retraite de base** : revalorisée en janvier.
- **Salaire** : aucune hausse automatique au-dessus du SMIC.`],
    ["Les erreurs fréquentes", `- Croire que des prix qui montent moins vite baissent : ils montent encore.
- Comparer un taux brut à l'inflation, sans retirer l'impôt.
- Laisser une grosse somme sur un compte courant à 0 %.`],
  ],
  aSavoir: "À 2,8 % par an, les prix doublent en 25 ans environ. À 2 %, l'objectif de la BCE, il faut 35 ans. Une épargne de long terme se juge donc après inflation.",
  faq: [
    ["Quel est le taux d'inflation en France ?", "2,8 % sur un an en novembre 2026, après 3,4 % en octobre, selon les résultats définitifs de l'Insee."],
    ["Qui fait baisser l'inflation ?", "La BCE agit avec ses taux directeurs. Des taux plus hauts freinent le crédit, la demande, puis les prix."],
    ["Le Livret A protège-t-il de l'inflation ?", "En partie. Sa formule tient compte des prix hors tabac, avec un décalage de plusieurs mois."],
  ],
  quiz: [
    ["En novembre 2026, les prix ont monté plus vite que le taux du Livret A.", true, "2,8 % de hausse sur un an, contre 1,7 % pour le livret."],
    ["À 2 % d'inflation par an, les prix doublent en 10 ans.", false, "Il faut environ 35 ans à ce rythme."],
    ["Une inflation en baisse veut dire que les prix baissent.", false, "Les prix montent encore, mais plus lentement."],
  ],
  liees: ["livret-a","taux-directeurs","interets-composes","epargne-de-precaution"],
  sources: "Insee, Service-public · calcul Limpide",
  verifie: "décembre 2026",
};
