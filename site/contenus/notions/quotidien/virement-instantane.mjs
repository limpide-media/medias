export default {
  rubrique: "quotidien",
  slug: "virement-instantane",
  nom: "Virement instantané",
  motCle: "virement instantané",
  motsCles: ["virement instantané gratuit","vérification du bénéficiaire","annuler un virement instantané"],
  titreSeo: "Virement instantané : délai, coût et vérification",
  description: "Moins de 10 secondes, au prix d'un virement classique au plus, et définitif. Comment fonctionne la vérification du bénéficiaire avant de valider.",
  h1: "Virement instantané : que se passe-t-il en 10 secondes ?",
  definition: "Un virement instantané arrive en moins de 10 secondes, à toute heure. Il ne peut pas coûter plus cher qu'un virement classique. Une fois envoyé, il ne s'annule plus.",
  chiffres: [
    ["10 s", "au maximum, jour et nuit"],
    ["0 €", "pour la vérification du bénéficiaire"],
    ["9 oct. 2025", "date de l'obligation en zone euro"],
  ],
  sections: [
    ["La vérification du bénéficiaire", `Tu tapes le nom et l'IBAN. Ta banque demande à l'autre banque si les deux correspondent. Quatre réponses sont possibles :

- le nom correspond ;
- le nom est proche ;
- le nom ne correspond pas ;
- la vérification est impossible.

Tu choisis ensuite de continuer, de corriger ou d'annuler.`],
    ["Pourquoi lire ce message", `Un escroc te donne un IBAN à son nom, ou au nom d'un complice. Le message d'alerte est ta dernière étape avant un paiement définitif.`],
    ["Que faire en cas d'erreur ?", `Appelle ta banque tout de suite. Elle peut demander le retour des fonds, sans garantie de succès.`],
    ["Instantané ou classique ?", `| | Instantané | Classique |
| --- | --- | --- |
| Délai | Moins de 10 secondes | Un jour ouvré en général |
| Horaires | Jour et nuit, week-end compris | Jours ouvrés |
| Annulation | Impossible | Parfois possible avant l'envoi |`],
    ["Les bons réflexes", `- Enregistre tes bénéficiaires habituels au calme.
- Fais un premier virement de petit montant vers un nouvel IBAN.
- Vérifie tout changement d'IBAN par téléphone, sur un numéro connu.`],
  ],
  aSavoir: "Si quelqu'un te presse de payer vite, prends le temps de rappeler la personne sur un numéro que tu connais.",
  faq: [
    ["Toutes les banques le proposent-elles ?", "Oui, celles de la zone euro doivent l'envoyer depuis le 9 octobre 2025."],
    ["Peut-on le faire depuis un livret ?", "L'obligation vise les comptes de paiement. Un livret réglementé n'est pas concerné."],
    ["Y a-t-il un plafond ?", "Oui, il est fixé par ta banque. Tu peux souvent le modifier dans l'application."],
  ],
  quiz: [
    ["Un virement instantané arrive en 10 secondes au plus.", true, "Le service fonctionne jour et nuit, tous les jours."],
    ["Il coûte plus cher qu'un virement classique.", false, "Son prix ne peut pas dépasser celui d'un virement classique."],
    ["Un virement validé par erreur s'annule en un clic.", false, "L'argent part tout de suite. Vérifie le nom du bénéficiaire avant."],
  ],
  liees: ["arnaques","faillite-banque","fichage-bancaire","frais-bancaires"],
  sources: "Banque de France, ministère de l'Économie, INC",
  verifie: "décembre 2026",
};
