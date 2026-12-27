export default {
  rubrique: "credit-logement",
  slug: "capacite-emprunt",
  nom: "Capacité d'emprunt",
  outil: "capacite-emprunt",
  motCle: "capacité d'emprunt",
  motsCles: ["calcul capacité d'emprunt","taux d'endettement 35","emprunter avec 3000 euros"],
  titreSeo: "Capacité d'emprunt : calcul et règle des 35 %",
  description: "Avec 3 000 € par mois, ta mensualité maximale est de 1 050 €. Soit environ 208 000 € sur 25 ans à 3,57 %. La règle des 35 % et le calcul.",
  h1: "Capacité d'emprunt : combien peux-tu emprunter ?",
  definition: "Ta mensualité de crédit, assurance comprise, ne doit pas dépasser 35 % de tes revenus. La durée est limitée à 25 ans. Avec 3 000 € par mois, cela fait 1 050 € de mensualité, soit environ 208 000 € empruntés à 3,57 %.",
  chiffres: [
    ["35 %", "de tes revenus au maximum"],
    ["1 050 €", "de mensualité pour 3 000 € de revenus"],
    ["208 000 €", "empruntés sur 25 ans à 3,57 %"],
  ],
  sections: [
    ["Le calcul en deux étapes", `1. **Ta mensualité maximale** : revenus nets × 35 %, moins tes crédits en cours.
2. **Le capital** : il dépend du taux et de la durée.

Un crédit auto de 200 € par mois ferait passer la mensualité de 1 050 € à 850 €.`],
    ["L'effet du taux", `Même mensualité de 1 050 €, même durée de 25 ans :

| Taux | Capital emprunté |
| --- | --- |
| 3,57 % | 208 000 € |
| 4,57 % | 188 000 € |

Un point de taux en plus retire environ 20 000 €.`],
    ["Les banques peuvent-elles déroger ?", `Oui, pour une part limitée de leurs prêts : 20 % au maximum. Ces exceptions vont surtout à la résidence principale.`],
    ["Ce que la banque regarde aussi", `- Le reste à vivre, une fois la mensualité payée.
- La stabilité de tes revenus.
- La tenue de tes comptes sur les derniers mois.
- Ton apport et ton épargne après l'achat.`],
    ["Comment l'améliorer", `1. Solde un petit crédit en cours.
2. Allonge la durée, dans la limite de 25 ans.
3. Augmente l'apport.
4. Emprunte à deux si la situation s'y prête.`],
  ],
  aSavoir: "Le calcul est hors assurance pour le capital. La banque regarde aussi ce qu'il te reste pour vivre et la stabilité de tes revenus.",
  faq: [
    ["Les loyers perçus comptent-ils ?", "Oui, en partie. Beaucoup de banques retiennent environ 70 % des loyers."],
    ["Peut-on emprunter sur 27 ans ?", "Dans certains cas, comme un logement neuf : la durée peut inclure jusqu'à deux ans de différé."],
    ["L'assurance entre-t-elle dans les 35 % ?", "Oui. La mensualité retenue comprend le capital, les intérêts et l'assurance."],
  ],
  quiz: [
    ["La règle des 35 % tient compte de l'assurance du prêt.", true, "La mensualité retenue comprend le capital, les intérêts et l'assurance."],
    ["Avec 3 000 € de revenus, la mensualité maximale est de 1 050 €.", true, "35 % de 3 000 €, crédits en cours compris."],
    ["Les loyers perçus comptent à 100 % dans les revenus.", false, "Beaucoup de banques en retiennent environ 70 %."],
  ],
  liees: ["apport-personnel","taux-directeurs","ptz","taux-d-usure","assurance-emprunteur"],
  sources: "HCSF, Observatoire Crédit Logement/CSA · calcul Limpide",
  verifie: "octobre 2026",
};
