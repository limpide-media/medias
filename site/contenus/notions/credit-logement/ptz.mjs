export default {
  rubrique: "credit-logement",
  slug: "ptz",
  nom: "Prêt à taux zéro",
  motCle: "ptz",
  motsCles: ["prêt à taux zéro 2027","conditions ptz","montant ptz","ptz ancien"],
  titreSeo: "PTZ : conditions, montant et remboursement en 2026",
  description: "Le prêt à taux zéro finance jusqu'à 50 % d'un appartement neuf, sans intérêts. Qui y a droit, combien et quand rembourser : l'essentiel du PTZ.",
  h1: "PTZ : qui a droit au prêt sans intérêts ?",
  definition: "Le prêt à taux zéro aide à financer une première résidence principale. Tu ne paies aucun intérêt : l'État les prend en charge. Il s'ajoute à un prêt classique et concerne les offres émises jusqu'au 31 décembre 2027.",
  chiffres: [
    ["50 %", "du prix d'un appartement neuf au maximum"],
    ["2 ans", "sans avoir été propriétaire de ta résidence principale"],
    ["10 ans", "de différé maximum avant de rembourser"],
  ],
  sections: [
    ["Les conditions", `- Ne pas avoir été propriétaire de ta résidence principale depuis deux ans.
- Avoir des revenus sous un plafond, fixé par zone et par taille de foyer.
- Habiter le logement comme résidence principale.`],
    ["Combien peux-tu obtenir ?", `La part financée dépend de tes revenus :

| Revenus | Appartement neuf | Maison neuve |
| --- | --- | --- |
| Tranche 1 | 50 % | 30 % |
| Tranches 2 et 3 | 40 % | 20 % |
| Tranche 4 | 20 % | 10 % |

Dans l'ancien, il faut des travaux d'au moins 25 % du coût total, en zone B2 ou C.`],
    ["Quand rembourser ?", `Plus tes revenus sont modestes, plus tu commences tard. Pour la première tranche : 10 ans de différé, puis 15 ans de remboursement.`],
    ["Faire la demande", `1. Vérifie ta zone et ton plafond de revenus sur Service-public.
2. Fais une simulation avec l'ANIL.
3. Demande le PTZ à ta banque, en même temps que le prêt principal.

La banque étudie le dossier : le PTZ reste un prêt, avec ses propres critères.`],
    ["Les erreurs fréquentes", `- Regarder les revenus de cette année au lieu du revenu fiscal de référence d'il y a deux ans.
- Louer le logement trop tôt, ce qui peut obliger à rembourser.`],
  ],
  aSavoir: "Le montant est limité par un plafond d'opération qui varie selon la zone et le foyer. Le budget 2027 peut modifier ces règles.",
  faq: [
    ["Peut-on obtenir un PTZ dans l'ancien ?", "Oui, avec des travaux importants, dans les villes moyennes et les communes rurales (zones B2 et C)."],
    ["Le PTZ suffit-il pour financer un logement ?", "Non. Il complète un autre prêt immobilier."],
    ["Que se passe-t-il en cas de revente ?", "Le capital restant doit être remboursé. Un transfert sur un nouveau logement est parfois possible."],
  ],
  quiz: [
    ["Le PTZ peut financer un logement en entier.", false, "Il complète un autre prêt : 50 % du prix au maximum."],
    ["Avoir été propriétaire il y a trois ans interdit le PTZ.", false, "Il faut deux ans sans être propriétaire de sa résidence principale."],
    ["Le remboursement peut commencer plusieurs années après l'achat.", true, "Le différé va jusqu'à 10 ans, selon les revenus."],
  ],
  liees: ["capacite-emprunt","apport-personnel","frais-de-notaire"],
  sources: "Service-public, ANIL",
  verifie: "décembre 2026",
};
