export default {
  rubrique: "bourse",
  slug: "indices-boursiers",
  nom: "Indices boursiers",
  motCle: "indice boursier",
  motsCles: ["msci world composition","cac 40 définition","etf monde états-unis"],
  titreSeo: "Indice boursier : définition et composition du MSCI World",
  description: "Un indice boursier mesure un marché avec un panier d'actions. Le MSCI World compte 1 249 entreprises, dont 72,85 % de poids aux États-Unis.",
  h1: "Indice boursier : que contient ton ETF monde ?",
  definition: "Un indice boursier est un panier d'actions qui mesure un marché. Chaque entreprise y pèse selon sa taille en Bourse. Un ETF qui suit l'indice contient les mêmes actions, dans les mêmes proportions.",
  chiffres: [
    ["1 249", "entreprises dans le MSCI World"],
    ["72,85 %", "du poids aux États-Unis"],
    ["5,99 %", "pour Apple à elle seule"],
  ],
  sections: [
    ["Le MSCI World en détail", `Cet indice couvre 23 pays développés. Leur poids est très inégal :

| Pays | Poids |
| --- | --- |
| États-Unis | 72,85 % |
| Japon | 5,67 % |
| Royaume-Uni | 3,52 % |

Les dix premières lignes, toutes américaines, font 26,4 % de l'indice.`],
    ["Où va ton argent ?", `Sur 100 € placés dans un ETF qui suit cet indice, environ 73 € vont aux États-Unis. Environ 6 € vont dans Apple.`],
    ["Et le CAC 40 ?", `Le CAC 40 suit 40 grandes entreprises cotées à Paris. Il est donc concentré sur un seul pays.`],
    ["Trois familles d'indices", `- Les indices d'un pays, comme le CAC 40.
- Les indices mondiaux, comme le MSCI World.
- Les indices d'un secteur ou d'un thème, plus concentrés.

Plus l'indice est large, moins une seule entreprise pèse dans le résultat.`],
    ["Points et pourcentages", `Le niveau d'un indice se lit en points. Seule la variation en pourcentage permet de comparer deux indices, car chacun a sa propre base de départ.`],
  ],
  aSavoir: "La composition change chaque mois. Ces chiffres datent du 30 novembre 2026. La fiche mensuelle de ton ETF donne la version à jour.",
  faq: [
    ["Pourquoi les États-Unis pèsent-ils autant ?", "Parce que l'indice pondère par la taille en Bourse. Les plus grandes entreprises cotées sont américaines."],
    ["Un indice peut-il être acheté ?", "Un indice est une mesure. On le suit à travers un fonds, le plus souvent un ETF."],
    ["Le MSCI World contient-il des pays émergents ?", "Non. Il couvre 23 pays développés. D'autres indices ajoutent les pays émergents."],
  ],
  quiz: [
    ["Le MSCI World couvre les pays émergents.", false, "Il suit 23 pays développés. D'autres indices ajoutent les émergents."],
    ["Les États-Unis pèsent plus de 70 % du MSCI World.", true, "72,85 % au 30 novembre 2026."],
    ["Toutes les entreprises d'un indice mondial ont le même poids.", false, "Le poids dépend de la taille en Bourse. Apple pèse 5,99 % à elle seule."],
  ],
  liees: ["etf","pea","etf-capitalisant-ou-distribuant","diversification"],
  sources: "MSCI, AMF · calcul Limpide",
  verifie: "novembre 2026",
};
