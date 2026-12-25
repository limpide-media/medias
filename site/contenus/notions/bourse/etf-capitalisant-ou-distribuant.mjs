export default {
  rubrique: "bourse",
  slug: "etf-capitalisant-ou-distribuant",
  nom: "ETF capitalisant ou distribuant",
  motCle: "etf capitalisant ou distribuant",
  motsCles: ["etf capitalisant","etf distribuant","différence etf capitalisant distribuant"],
  titreSeo: "ETF capitalisant ou distribuant : la différence",
  description: "Même indice, deux façons de traiter les dividendes. Sur 20 ans et 10 000 €, l'écart après impôt atteint environ 1 300 € sur un compte-titres.",
  h1: "ETF capitalisant ou distribuant : que deviennent les dividendes ?",
  definition: "Un ETF capitalisant réinvestit les dividendes dans le fonds. Un ETF distribuant te les verse. L'indice suivi est le même : la différence vient de l'impôt payé chaque année sur un compte-titres.",
  chiffres: [
    ["29 700 €", "après impôt avec la version capitalisante"],
    ["28 400 €", "après impôt avec la version distribuante"],
    ["0 €", "d'écart dans un PEA"],
  ],
  sections: [
    ["L'exemple de Léa et Tom", `Les deux placent 10 000 € pendant 20 ans, à 7 % par an dont 2 % de dividendes.

Léa choisit la version capitalisante : ses dividendes restent investis. Tom choisit la distribuante : la flat tax prend 31,4 % de chaque versement avant qu'il réinvestisse. À l'arrivée, Léa a environ 1 300 € de plus.`],
    ["Et dans un PEA ?", `L'écart disparaît. Aucun impôt n'est dû tant que l'argent reste dans le plan. Les deux versions donnent environ 33 400 € après prélèvements sociaux.`],
    ["À quoi sert un ETF distribuant ?", `Il verse un revenu, une ou plusieurs fois par an. Il convient à qui veut toucher cet argent au fil de l'eau.`],
    ["Comment choisir selon ton objectif", `| Ton objectif | Version adaptée |
| --- | --- |
| Faire grossir une somme sur un compte-titres | Capitalisante |
| Recevoir un revenu régulier | Distribuante |
| Investir dans un PEA | Les deux se valent |`],
    ["Une seconde différence : la simplicité", `Avec un distribuant, tu dois réinvestir toi-même chaque versement. Cela demande un ordre de Bourse, donc parfois des frais. Le capitalisant le fait tout seul.`],
  ],
  aSavoir: "Le calcul suppose 7 % par an, des frais identiques et une flat tax inchangée. Les performances passées ne préjugent pas des performances futures.",
  faq: [
    ["Comment reconnaître la version ?", "Regarde le nom et la fiche de l'ETF. « Acc » signale souvent un capitalisant, « Dist » un distribuant."],
    ["Un ETF capitalisant touche-t-il des dividendes ?", "Oui. Il les reçoit, puis les réinvestit dans le fonds à ta place."],
    ["Peut-on changer de version ?", "Il faut céder l'une et prendre l'autre. Sur un compte-titres, cela déclenche l'impôt sur la plus-value."],
  ],
  quiz: [
    ["Un ETF capitalisant ne touche aucun dividende.", false, "Il les reçoit, puis les réinvestit dans le fonds."],
    ["Dans un PEA, l'écart d'impôt entre les deux versions est nul.", true, "Les dividendes y restent sans impôt tant que l'argent reste dans le plan."],
    ["Le mot « Dist » signale souvent une version qui verse ses dividendes.", true, "« Acc » signale souvent la version capitalisante."],
  ],
  liees: ["etf","dividendes","flat-tax"],
  sources: "AMF, La finance pour tous · calcul Limpide",
  verifie: "décembre 2026",
};
