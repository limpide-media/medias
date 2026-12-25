export default {
  rubrique: "quotidien",
  slug: "faillite-banque",
  nom: "Faillite d'une banque",
  motCle: "faillite banque garantie",
  motsCles: ["garantie des dépôts 100 000","fgdr","que faire si ma banque fait faillite"],
  titreSeo: "Faillite d'une banque : ton argent est-il garanti ?",
  description: "Tes dépôts sont garantis jusqu'à 100 000 € par banque. Livret A, LDDS et LEP ont leur propre garantie. Délai de 7 jours et cas particuliers.",
  h1: "Si ta banque fait faillite, que devient ton argent ?",
  definition: "Tes dépôts sont garantis jusqu'à 100 000 € par client et par banque. Le Fonds de garantie t'indemnise sous 7 jours ouvrables, sans démarche. Le Livret A, le LDDS et le LEP ont une garantie à part.",
  chiffres: [
    ["100 000 €", "de dépôts garantis par banque"],
    ["100 000 €", "en plus pour Livret A, LDDS et LEP"],
    ["7 jours", "ouvrables pour être indemnisé"],
  ],
  sections: [
    ["Ce qui est couvert", `| Ton argent | Garantie |
| --- | --- |
| Compte courant, PEL, livrets bancaires | 100 000 € au total |
| Livret A, LDDS, LEP | 100 000 €, par l'État |
| Actions et fonds | Ils t'appartiennent ; jusqu'à 70 000 € s'ils ont disparu |`],
    ["Les gros dépôts temporaires", `Tu viens de vendre ton logement ou de recevoir une succession ? La garantie monte de 500 000 € pendant les trois mois qui suivent l'arrivée des fonds.`],
    ["Deux comptes, une seule garantie", `Le plafond s'applique par banque, tous comptes réunis. Deux marques peuvent partager le même établissement : vérifie le nom inscrit sur ton relevé.`],
    ["Exemple chiffré", `Dans la même banque, tu as 30 000 € sur un compte courant et 80 000 € sur un livret bancaire. Tu as aussi 20 000 € sur un Livret A.

- Dépôts classiques : 110 000 €, garantis à hauteur de 100 000 €.
- Livret A : 20 000 €, garantis en totalité à part.

Tu serais indemnisé de 120 000 € sur 130 000 €.`],
  ],
  aSavoir: "Au-delà de 100 000 € dans une seule banque, la part qui dépasse suit la procédure de faillite.",
  faq: [
    ["Un compte joint est-il couvert deux fois ?", "Oui. La garantie s'applique à chaque titulaire, soit 200 000 € pour deux personnes."],
    ["L'assurance vie est-elle couverte ?", "Elle relève d'un autre fonds, avec ses propres plafonds. Ton assureur indique lequel."],
    ["Une banque en ligne est-elle couverte ?", "Oui, si elle a l'agrément français. Une banque agréée dans un autre pays européen dépend de la garantie de ce pays."],
    ["Faut-il faire une démarche ?", "Non. Le Fonds de garantie contacte les clients et verse l'indemnité."],
  ],
  quiz: [
    ["Chaque client est couvert jusqu'à 100 000 € par banque.", true, "Livret A, LDDS et LEP ont une garantie séparée, du même montant."],
    ["L'indemnisation demande de remplir un dossier.", false, "Le Fonds de garantie contacte les clients et verse la somme."],
    ["Un compte joint est couvert jusqu'à 200 000 €.", true, "La garantie s'applique à chaque titulaire."],
  ],
  liees: ["livret-a","ldds","virement-instantane","compte-a-l-etranger"],
  sources: "FGDR, Direction générale du Trésor",
  verifie: "décembre 2026",
};
