export default {
  rubrique: "credit-logement",
  slug: "assurance-emprunteur",
  nom: "Assurance emprunteur",
  motCle: "assurance emprunteur",
  motsCles: ["changer d'assurance de prêt","loi lemoine","délégation d'assurance","questionnaire de santé prêt"],
  titreSeo: "Assurance emprunteur : la changer et ce que ça change",
  description: "Tu peux changer d'assurance de prêt à tout moment. Ce que couvre le contrat, comment comparer deux offres et les étapes pour en changer.",
  h1: "Assurance emprunteur : tu peux en changer quand tu veux",
  definition: "L'assurance emprunteur rembourse ton prêt à ta place en cas de décès, d'invalidité ou d'arrêt de travail. Tu peux choisir un autre assureur que ta banque, et en changer à tout moment, sans frais, depuis 2022.",
  chiffres: [
    ["À tout moment", "pour changer, sans frais"],
    ["10 jours", "ouvrés pour la réponse de la banque"],
    ["200 000 €", "assurés au plus sans questionnaire de santé"],
  ],
  sections: [
    ["Ce que couvre l'assurance", `- **Décès et perte totale d'autonomie** : le capital restant est remboursé.
- **Invalidité** : tout ou partie des mensualités.
- **Arrêt de travail** : les mensualités, après un délai d'attente.

Lis les exclusions : dos, sports, voyages. Elles varient d'un contrat à l'autre.`],
    ["Combien peut-on économiser ?", `Exemple théorique pour 200 000 € sur 20 ans, avec un tarif calculé sur le capital de départ :

| Taux d'assurance | Par mois | Sur 20 ans |
| --- | --- | --- |
| 0,36 % | 60 € | 14 400 € |
| 0,12 % | 20 € | 4 800 € |

L'écart est de 9 600 €. Il dépend de ton âge, de ta santé et de ton métier.`],
    ["Changer de contrat, étape par étape", `1. Retrouve la fiche des garanties exigées par ta banque.
2. Demande des devis avec des garanties équivalentes.
3. Envoie la nouvelle offre à ta banque.
4. Attends sa réponse, sous 10 jours ouvrés.
5. Résilie l'ancien contrat après l'accord écrit.`],
    ["Ce que la banque ne peut pas faire", `- Imposer sa propre assurance.
- Augmenter le taux de ton prêt parce que tu changes.
- Refuser sans motif écrit.
- Facturer des frais pour ce changement.`],
    ["Le questionnaire de santé", `Il disparaît sous deux conditions :

- 200 000 € assurés au plus par personne ;
- un prêt terminé avant tes 60 ans.

Au-delà, réponds avec exactitude : une fausse déclaration peut annuler la garantie.`],
  ],
  aSavoir: "Compare les garanties avant le prix. Un contrat moins cher qui exclut ton métier ou ton sport protège mal.",
  faq: [
    ["L'assurance est-elle obligatoire ?", "La loi ne l'impose pas. En pratique, les banques la demandent pour un prêt immobilier."],
    ["Les banques acceptent-elles le changement ?", "Oui, le plus souvent. En 2024, 93,9 % des demandes ont été acceptées, selon le CCSF."],
    ["L'assurance compte-t-elle dans le taux d'usure ?", "Oui, quand la banque l'exige. Une assurance moins chère peut faire repasser un dossier sous le plafond."],
  ],
  quiz: [
    ["L'assurance emprunteur peut se changer à tout moment.", true, "Le changement est sans frais. La banque répond en 10 jours ouvrés."],
    ["La banque peut refuser un contrat aux garanties équivalentes.", false, "Un refus doit être motivé par des garanties insuffisantes."],
    ["Un questionnaire de santé est toujours demandé.", false, "Il disparaît sous 200 000 € assurés, avec une condition d'âge."],
  ],
  liees: ["taux-d-usure","capacite-emprunt","apport-personnel"],
  sources: "ANIL, CCSF, Code de la consommation · calcul Limpide",
  verifie: "décembre 2026",
};
