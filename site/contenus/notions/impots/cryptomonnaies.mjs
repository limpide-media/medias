export default {
  rubrique: "impots",
  slug: "cryptomonnaies",
  nom: "Impôt sur les cryptos",
  motCle: "impôt crypto",
  motsCles: ["déclarer ses cryptos","seuil 305 euros crypto","formulaire 2086","flat tax crypto 2026"],
  titreSeo: "Impôt sur les cryptomonnaies : quand et combien ?",
  description: "Quand une cession devient imposable, quel taux s'applique et quels comptes déclarer : les règles des particuliers, avec un exemple chiffré.",
  h1: "Impôt et cryptomonnaies : ce qui se déclare",
  definition: "L'impôt tombe quand tu passes d'une cryptomonnaie à des euros, ou quand tu paies un achat avec. Au-delà de 305 € de ventes dans l'année, le gain supporte la flat tax de 31,4 %. Échanger une crypto contre une autre ne déclenche rien.",
  chiffres: [
    ["305 €", "de ventes par an : sous ce total, aucun impôt"],
    ["31,4 %", "de flat tax sur le gain depuis 2026"],
    ["750 €", "d'amende par compte étranger oublié"],
  ],
  sections: [
    ["Ce qui déclenche l'impôt", `| Opération | Imposable ? |
| --- | --- |
| Crypto contre euros | Oui |
| Paiement d'un bien ou d'un service | Oui |
| Crypto contre une autre crypto | Non |
| Aucun mouvement | Non |

Le seuil de 305 € porte sur le total des ventes. Une vente de 400 € avec 20 € de gain est donc imposable.`],
    ["Le calcul de la plus-value", `Tom a investi 600 €. Il revend tout pour 1 000 €. Son gain est de 400 €, et l'impôt de 125,60 €.

S'il revend la moitié, soit 500 €, la moitié de sa mise compte : 300 €. Son gain est de 200 €, et l'impôt de 62,80 €.`],
    ["Déclarer, étape par étape", `1. Télécharge l'historique de chaque plateforme.
2. Additionne tes ventes en euros de l'année.
3. Calcule chaque plus-value sur le formulaire 2086.
4. Reporte le total dans ta déclaration de revenus.
5. Déclare tes comptes ouverts à l'étranger.`],
    ["Les comptes à déclarer", `Une plateforme installée hors de France se déclare sur le formulaire 3916-bis, même sans vente. Un oubli coûte 750 € par compte. L'amende monte à 1 500 € si le compte a dépassé 50 000 €.`],
    ["Ce que voit l'administration", `Depuis le 1er janvier 2026, les plateformes de l'Union européenne enregistrent les opérations de leurs clients. La première transmission aux impôts est prévue en 2027.`],
  ],
  aSavoir: "Une cryptomonnaie reste un placement risqué. Son prix peut monter ou baisser fortement en quelques heures. Une perte est possible.",
  faq: [
    ["Peut-on choisir le barème de l'impôt ?", "Oui, sur option. Les prélèvements sociaux de 18,6 % restent dus."],
    ["Que faire d'une perte ?", "Elle réduit les gains sur cryptos de la même année. Elle ne se reporte pas sur les années suivantes."],
    ["Le budget 2027 change-t-il ces règles ?", "Non. Les mesures sur les cryptos discutées à l'automne 2026 ont été écartées du texte adopté."],
  ],
  quiz: [
    ["Sous 305 € de cessions dans l'année, aucun impôt n'est dû.", true, "Le seuil porte sur le total des cessions, pas sur le gain."],
    ["Une perte sur cryptos se reporte sur les années suivantes.", false, "Elle réduit seulement les gains sur cryptos de la même année."],
    ["Un compte de cryptomonnaies à l'étranger doit être déclaré.", true, "L'oubli coûte 750 € par compte."],
  ],
  liees: ["flat-tax","compte-a-l-etranger","arnaques"],
  sources: "impots.gouv.fr (notices 2086 et 3916), Code général des impôts (art. 150 VH bis) · calcul Limpide",
  verifie: "décembre 2026",
};
