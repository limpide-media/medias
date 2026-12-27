export default {
  rubrique: "impots",
  slug: "succession",
  nom: "Succession",
  outil: "donation-succession",
  motCle: "droits de succession",
  motsCles: ["abattement succession enfant","barème droits de succession 2026","délai déclaration succession","succession conjoint pacs"],
  titreSeo: "Droits de succession : abattements, barème et délais",
  description: "Un enfant reçoit 100 000 € sans droits, l'époux ne paie rien. Abattements par lien de parenté, barème de 5 % à 60 % et délai de 6 mois pour déclarer.",
  h1: "Succession : qui paie des droits, et combien ?",
  definition: "Les droits de succession sont l'impôt payé par chaque héritier sur la part qu'il reçoit. Un enfant hérite de 100 000 € de chaque parent sans droits. L'époux et le partenaire de PACS sont exonérés.",
  chiffres: [
    ["100 000 €", "sans droits, par enfant et par parent"],
    ["0 €", "de droits pour l'époux ou le partenaire de PACS"],
    ["6 mois", "pour déposer la déclaration"],
  ],
  sections: [
    ["Un impôt par héritier", `Chaque héritier paie sur sa propre part, après son abattement.

| Lien avec le défunt | Part sans droits | Taux au-delà |
| --- | --- | --- |
| Époux, partenaire de PACS | Tout | 0 % |
| Enfant, père ou mère | 100 000 € | 5 % à 45 % |
| Frère ou sœur | 15 932 € | 35 % puis 45 % |
| Neveu ou nièce | 7 967 € | 55 % |
| Autre personne | 1 594 € | 60 % |`],
    ["Un exemple chiffré", `Léa reçoit 150 000 € de sa mère. L'abattement retire 100 000 €, il reste 50 000 € imposables. Les droits s'élèvent à 8 194 €. Elle garde 141 806 €.`],
    ["Les dons des 15 dernières années comptent", `Un don fait il y a moins de 15 ans a déjà utilisé une partie de l'abattement. Au-delà de 15 ans, l'abattement redevient complet.`],
    ["Le concubin n'est pas protégé", `Sans mariage ni PACS, le concubin n'hérite de rien sans testament. Avec un testament, il paie 60 % après 1 594 €.

Le partenaire de PACS est exonéré de droits. Il hérite seulement si un testament le prévoit.`],
    ["Les étapes et les délais", `1. Préviens la banque, les assurances et les caisses de retraite.
2. Contacte un notaire si le défunt avait un logement, un testament ou une donation.
3. Dépose la déclaration dans les 6 mois après un décès en France.
4. Paie les droits au même moment, ou demande un paiement étalé.`],
  ],
  aSavoir: "L'assurance vie sort de la succession. Chaque bénéficiaire reçoit jusqu'à 152 500 € sans droits, pour les versements faits avant 70 ans.",
  faq: [
    ["Peut-on refuser une succession ?", "Oui. Un héritier peut accepter, refuser, ou accepter dans la limite de ce qu'il reçoit. Ce dernier choix protège des dettes."],
    ["Qui règle les obsèques ?", "La banque peut payer la facture avec le compte du défunt. La limite est de 5 965 €, et du solde disponible."],
    ["Un héritier peut-il être déshérité ?", "En France, un enfant garde une part minimum : la réserve héréditaire. Un testament ne peut pas la supprimer."],
  ],
  quiz: [
    ["L'époux survivant paie des droits de succession.", false, "Il est exonéré, comme le partenaire de PACS."],
    ["Un enfant reçoit 100 000 € de chaque parent sans droits.", true, "Au-delà, le barème va de 5 % à 45 %."],
    ["Un concubin hérite automatiquement.", false, "Sans testament, il ne reçoit rien. Avec un testament, il paie 60 % après un petit abattement."],
  ],
  liees: ["donation","assurance-vie","tranche-marginale"],
  sources: "Service-public, Code général des impôts, Notaires de France · calcul Limpide",
  verifie: "décembre 2026",
};
