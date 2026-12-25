export default {
  rubrique: "quotidien",
  slug: "fiche-de-paie",
  nom: "Fiche de paie",
  motCle: "comprendre sa fiche de paie",
  motsCles: ["brut net net à payer","net imposable définition","montant net social","smic net décembre 2026"],
  titreSeo: "Comprendre sa fiche de paie : du brut au net à payer",
  description: "Brut, net, net imposable : suis l'argent ligne par ligne sur une fiche de paie. Un exemple au SMIC et les points à contrôler.",
  h1: "Comprendre ta fiche de paie, ligne par ligne",
  definition: "Ta fiche de paie part du brut et finit au net à payer. Entre les deux, on retire les cotisations, puis l'impôt. Pour un salarié du privé, les cotisations prennent souvent 20 à 25 % du brut.",
  chiffres: [
    ["1 897,35 €", "SMIC brut par mois depuis décembre 2026"],
    ["1 501,94 €", "environ, net avant impôt"],
    ["21 €", "retirés sur 100 € bruts au SMIC"],
  ],
  sections: [
    ["Du brut au net à payer", `1. **Brut** : ton salaire avant tout prélèvement, primes comprises.
2. **Cotisations** : retraite, CSG, prévoyance, mutuelle.
3. **Net avant impôt** : ce qui reste après les cotisations.
4. **Impôt à la source** : retenu avec ton taux.
5. **Net à payer** : la somme qui arrive sur ton compte.`],
    ["Suivre 100 € du brut au compte", `Au SMIC, sur 100 € bruts, environ 21 € partent en cotisations. Il reste 79 € avant impôt.

Ces 21 € financent ta retraite, ta couverture santé et la protection sociale. Un cadre laisse environ 25 €, surtout pour sa retraite complémentaire.`],
    ["Quatre « nets » à ne pas confondre", `| Ligne | À quoi elle sert |
| --- | --- |
| Net avant impôt | Comparer deux mois entre eux |
| Net imposable | Calculer ton impôt, un peu plus élevé |
| Montant net social | Déclarer la prime d'activité ou le RSA |
| Net à payer | Faire ton budget |`],
    ["Trois lignes à vérifier", `- Les heures supplémentaires et les primes du mois.
- Les congés pris et le solde restant.
- Le taux de prélèvement à la source, à comparer à celui d'impots.gouv.fr.`],
    ["Négocier un salaire", `Les offres d'emploi parlent en brut annuel. Divise par 12, puis retire environ 22 % pour un non-cadre. Pour 30 000 € bruts, compte environ 1 950 € par mois avant impôt.`],
  ],
  aSavoir: "Ta fiche de paie se conserve toute la vie. Elle prouve tes trimestres si ton relevé de carrière contient une erreur.",
  faq: [
    ["Pourquoi le net imposable dépasse-t-il le net ?", "Une partie de la CSG et la part de mutuelle payée par l'employeur sont ajoutées. Ces montants restent soumis à l'impôt."],
    ["Une fiche de paie numérique est-elle valable ?", "Oui. Télécharge-la et range-la dans un endroit que tu maîtrises."],
    ["Que faire en cas d'erreur ?", "Signale-la par écrit au service paie. Tu as trois ans pour réclamer un salaire dû."],
  ],
  quiz: [
    ["Une fiche de paie se jette après cinq ans.", false, "Elle sert toute la vie, surtout pour prouver tes trimestres."],
    ["Le net imposable dépasse souvent le net versé.", true, "Une partie de la CSG et la mutuelle payée par l'employeur s'y ajoutent."],
    ["On a trois ans pour réclamer un salaire dû.", true, "Signale l'erreur par écrit au service paie."],
  ],
  liees: ["prelevement-a-la-source","releve-de-carriere","calcul-retraite","regle-50-30-20"],
  sources: "Service-public, Code du travail numérique, La finance pour tous · calcul Limpide",
  verifie: "décembre 2026",
};
