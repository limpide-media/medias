export default {
  rubrique: "impots",
  slug: "tranche-marginale",
  nom: "Tranche marginale",
  outil: "impot-revenu",
  motCle: "tranche marginale d'imposition",
  motsCles: ["tmi","calcul tranche impôt","barème impôt 2026","changer de tranche"],
  titreSeo: "Tranche marginale d'imposition (TMI) : calcul simple",
  description: "Être dans la tranche à 30 % ne veut pas dire payer 30 %. Sur 30 000 € de revenu imposable, l'impôt est de 2 104 €, soit 7 %. Barème et calcul.",
  h1: "Tranche marginale d'imposition : combien paies-tu ?",
  definition: "Ta tranche marginale est le taux appliqué à la dernière partie de ton revenu. Les euros du dessous sont imposés moins cher. Avec 30 000 € de revenu imposable, tu es dans la tranche à 30 % et tu paies 7 % en tout.",
  chiffres: [
    ["2 104 €", "d'impôt sur 30 000 € imposables"],
    ["7 %", "taux moyen réel"],
    ["30 %", "taux sur le prochain euro gagné"],
  ],
  sections: [
    ["Le barème 2026, pour une part", `| Revenu imposable | Taux |
| --- | --- |
| Jusqu'à 11 600 € | 0 % |
| De 11 601 à 29 579 € | 11 % |
| De 29 580 à 84 577 € | 30 % |
| De 84 578 à 181 917 € | 41 % |
| Au-delà | 45 % |`],
    ["Le calcul, marche par marche", `Avec 30 000 € de revenu imposable et une part :

- les 11 600 premiers euros : 0 € ;
- de 11 601 à 29 579 € : 1 978 € ;
- les 421 € restants, à 30 % : 126 €.

Total : 2 104 €.`],
    ["Changer de tranche fait-il perdre de l'argent ?", `Non. Seuls les euros qui dépassent le seuil sont imposés au taux supérieur. Pour 1 000 € de revenu en plus dans la tranche à 30 %, tu paies 300 € et il t'en reste 700 €.`],
    ["Le barème 2027", `Le budget adopté le 18 décembre 2026 relève les tranches de 2,2 %. La tranche à 30 % débuterait à 30 231 €. Ce point reste à confirmer après la publication au Journal officiel.`],
    ["Et avec plusieurs parts ?", `Le revenu du foyer est divisé par le nombre de parts, puis le barème s'applique à chaque part. Un couple avec 60 000 € imposables et deux parts paie comme deux personnes à 30 000 €. Le total est de 4 208 €.`],
  ],
  aSavoir: "Cet exemple ignore la décote, les réductions et les crédits d'impôt. Ton avis d'impôt indique ton taux réel.",
  faq: [
    ["Où trouver ma tranche marginale ?", "Sur ton avis d'impôt, à la ligne « taux marginal d'imposition »."],
    ["À quoi sert de connaître sa TMI ?", "Elle mesure l'effet d'un revenu en plus ou d'un versement déductible, comme sur un PER."],
    ["Le revenu imposable est-il mon salaire ?", "Pas tout à fait. L'administration retire 10 % pour frais professionnels, sauf si tu déclares tes frais réels."],
  ],
  quiz: [
    ["Passer dans la tranche à 30 % fait taxer tout ton revenu à 30 %.", false, "Seule la partie au-dessus du seuil est taxée à 30 %."],
    ["Avec 30 000 € imposables et une part, le taux moyen est d'environ 7 %.", true, "L'impôt est de 2 104 €, avant réductions et crédits."],
    ["La tranche marginale figure sur l'avis d'impôt.", true, "Cherche la ligne « taux marginal d'imposition »."],
  ],
  liees: ["prelevement-a-la-source","per","flat-tax","quotient-familial","changements-2027"],
  sources: "Service-public, BOFiP · calcul Limpide",
  verifie: "novembre 2026",
};
