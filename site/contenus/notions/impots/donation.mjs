export default {
  rubrique: "impots",
  slug: "donation",
  nom: "Donation",
  outil: "donation-succession",
  motCle: "donation sans impôt",
  motsCles: ["donation enfant 100 000","don d'argent 31 865","abattement donation 15 ans"],
  titreSeo: "Donation à un enfant : combien donner sans impôt ?",
  description: "Chaque parent peut donner 100 000 € à chaque enfant tous les 15 ans sans impôt, plus 31 865 € en argent. Règles, exemple et nouveauté 2027.",
  h1: "Donation : combien donner à ton enfant sans impôt ?",
  definition: "Chaque parent peut donner jusqu'à 100 000 € à chaque enfant sans impôt, tous les 15 ans. Un don d'argent de 31 865 € peut s'y ajouter, sous conditions d'âge. Au-delà, un barème progressif s'applique.",
  chiffres: [
    ["100 000 €", "par parent et par enfant, tous les 15 ans"],
    ["31 865 €", "de don d'argent en plus"],
    ["15 ans", "avant de retrouver un abattement complet"],
  ],
  sections: [
    ["Les deux abattements se cumulent", `Un parent peut transmettre 131 865 € à un enfant majeur sans impôt. Deux parents peuvent donc transmettre 263 730 €.

Le don d'argent de 31 865 € demande que le parent ait moins de 80 ans et que l'enfant soit majeur.`],
    ["Et au-delà ?", `La part qui dépasse est imposée par tranches, de 5 % à 45 %. Le compteur repart à zéro après 15 ans.`],
    ["Ce qui change en 2027", `Le budget adopté le 18 décembre 2026 porte le don d'argent exonéré à 70 000 € pour 2027. Ce montant reste à confirmer après la publication au Journal officiel.`],
    ["Donner, étape par étape", `1. Vérifie les dons déjà faits depuis 15 ans.
2. Choisis la forme : argent, logement, titres.
3. Déclare le don en ligne sur impots.gouv.fr, ou chez le notaire.
4. Range le récépissé : il prouve la date de départ des 15 ans.`],
    ["Et pour un petit-enfant ?", `Le don d'argent de 31 865 € est aussi possible pour un petit-enfant majeur. L'abattement général est plus bas que pour un enfant.`],
  ],
  aSavoir: "Un don d'argent se déclare, même sans impôt à payer. La déclaration fait démarrer le délai de 15 ans.",
  faq: [
    ["Faut-il passer devant un notaire ?", "Pour une somme d'argent, la déclaration en ligne suffit. Pour un logement, le notaire est obligatoire."],
    ["Un cadeau d'anniversaire est-il une donation ?", "Un cadeau d'usage, proportionné à tes moyens, ne compte pas comme une donation."],
    ["Qui déclare le don ?", "La personne qui reçoit. La démarche se fait dans son espace en ligne."],
  ],
  quiz: [
    ["Chaque parent peut donner 100 000 € à chaque enfant sans impôt, tous les 15 ans.", true, "Deux parents peuvent donc donner 200 000 € à un même enfant."],
    ["Un don d'argent sans impôt à payer n'a pas à être déclaré.", false, "La déclaration est obligatoire. Elle fait démarrer le délai de 15 ans."],
    ["Un cadeau d'anniversaire proportionné compte comme une donation.", false, "C'est un cadeau d'usage. Il sort du calcul."],
  ],
  liees: ["succession","assurance-vie","changements-2027"],
  sources: "Service-public, impots.gouv.fr",
  verifie: "octobre 2026",
};
