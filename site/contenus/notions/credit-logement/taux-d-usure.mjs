export default {
  rubrique: "credit-logement",
  slug: "taux-d-usure",
  nom: "Taux d'usure",
  motCle: "taux d'usure",
  motsCles: ["taux d'usure 2027","plafond taux crédit immobilier","taeg maximum","prêt refusé taux d'usure"],
  titreSeo: "Taux d'usure : définition, plafonds et refus de prêt",
  description: "Le taux d'usure est le taux maximum qu'une banque peut pratiquer. Plafonds du trimestre, calcul et effet sur un dossier de prêt immobilier.",
  h1: "Taux d'usure : le plafond que ta banque ne peut pas dépasser",
  definition: "Le taux d'usure est le taux maximum légal d'un crédit, tous frais compris. La Banque de France le fixe chaque trimestre. Au-dessus, la banque n'a pas le droit de prêter, même si tes revenus suffisent.",
  chiffres: [
    ["5,40 %", "prêt immobilier de 20 ans et plus, fin 2026"],
    ["+ 1/3", "ajouté au taux moyen du trimestre"],
    ["3 mois", "entre deux révisions"],
  ],
  sections: [
    ["À quoi sert ce plafond ?", `Il protège des crédits trop chers. Le calcul part du taux moyen pratiqué par les banques au trimestre précédent. On y ajoute un tiers : 4,05 % de moyenne donnent un plafond de 5,40 %.`],
    ["Les plafonds du trimestre", `Du 1er octobre au 31 décembre 2026 :

| Crédit | Plafond |
| --- | --- |
| Immobilier, moins de 10 ans | 4,09 % |
| Immobilier, 10 à 20 ans | 4,68 % |
| Immobilier, 20 ans et plus | 5,40 % |
| Consommation, 3 000 € au plus | 23,60 % |
| Consommation, plus de 6 000 € | 8,56 % |

Au 1er janvier 2027, le plafond à 20 ans et plus passerait à 5,53 %, selon la presse spécialisée.`],
    ["Ce qui entre dans le calcul", `Le plafond se compare au TAEG, le taux tout compris :

- les intérêts ;
- l'assurance exigée par la banque ;
- les frais de dossier et de courtier ;
- le coût de la garantie.`],
    ["Quand il bloque un dossier", `Léa et Tom empruntent 200 000 € sur 25 ans à 3,5 %. Léa a 30 ans : son TAEG est de 3,9 %. Tom a 58 ans et une assurance bien plus chère : son TAEG atteint 6,1 %.

Léa passe, Tom est refusé. Avec une assurance moins chère, Tom redescend à 4,7 %.`],
    ["Que faire en cas de refus ?", `1. Demande le détail du TAEG calculé par la banque.
2. Compare des assurances aux garanties équivalentes.
3. Discute les frais de dossier et de courtage.
4. Attends la révision suivante si l'écart est faible.`],
  ],
  aSavoir: "Le plafond dépend de la durée. Un prêt de 19 ans et un prêt de 20 ans relèvent de deux lignes différentes.",
  faq: [
    ["Quand change le taux d'usure ?", "Le 1er janvier, le 1er avril, le 1er juillet et le 1er octobre."],
    ["Que risque une banque qui le dépasse ?", "Jusqu'à 300 000 € d'amende et deux ans de prison. Les intérêts en trop sont rendus à l'emprunteur."],
    ["Le taux d'usure est-il le taux de ton crédit ?", "Non. C'est la limite haute. Ton propre taux dépend de ton dossier et de la concurrence."],
  ],
  quiz: [
    ["Le taux d'usure est le taux moyen des crédits.", false, "C'est le taux moyen augmenté d'un tiers : une limite haute."],
    ["Le taux d'usure change chaque trimestre.", true, "Le 1er janvier, le 1er avril, le 1er juillet et le 1er octobre."],
    ["L'assurance obligatoire entre dans le calcul.", true, "Une assurance moins chère peut faire repasser un dossier sous le plafond."],
  ],
  liees: ["assurance-emprunteur","capacite-emprunt","taux-directeurs","credit-renouvelable"],
  sources: "Banque de France, Code de la consommation · calcul Limpide",
  verifie: "décembre 2026",
};
