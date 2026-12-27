// Ce qui change ce mois-ci. Le mois le plus récent en premier. Statut : « sûr » ou « à confirmer ».
export const mois = [
  { cle: "2027-01", nom: "janvier 2027", publie: "2026-12-27", titre: "Ce qui change pour ton argent en janvier 2027",
    description: "SMIC, retraites, PEL, plafond de la Sécurité sociale, taux d'usure, gaz : ce qui change au 1er janvier 2027, avec ce qui reste à confirmer.",
    chapo: "Les changements sûrs d'abord, ceux qui attendent un texte officiel ensuite.",
    lignes: [
      ["SMIC", "12,51 € brut de l'heure", "Inchangé au 1er janvier : la hausse a eu lieu le 1er décembre 2026.", "sûr", "/quotidien/fiche-de-paie/"],
      ["Plafond de la Sécurité sociale", "4 075 € par mois", "Il sert à calculer des cotisations, des indemnités et le plafond du PER. Il était de 4 005 € en 2026.", "sûr", "/retraite/per/"],
      ["Plan d'épargne logement", "2,5 %", "Ce taux vaut pour les plans ouverts à partir du 1er janvier 2027. Un ancien plan garde le sien.", "sûr", "/epargne/pel/"],
      ["Lettre verte", "1,67 €", "Le timbre augmente au 1er janvier.", "sûr", null],
      ["Prix repère du gaz", "+ 3,9 %", "Le prix repère sert de comparaison. Ton contrat peut suivre une autre règle.", "sûr", "/epargne/inflation/"],
      ["Taux d'usure", "Nouveaux plafonds", "La Banque de France publie les plafonds du trimestre autour du 1er janvier.", "à confirmer", "/credit-logement/taux-d-usure/"],
      ["Retraites de base", "+ 1,8 % environ", "La hausse attend la validation définitive du budget de la Sécurité sociale.", "à confirmer", "/retraite/calcul-retraite/"],
      ["Barème de l'impôt", "+ 2,2 %", "Les seuils montent si le budget 2027 est publié sans changement. L'effet arrive avec la déclaration du printemps.", "à confirmer", "/impots/changements-2027/"],
      ["Taux du Livret A", "Annonce mi-janvier", "Le nouveau taux s'applique au 1er février. Il est de 1,7 % jusque-là.", "à confirmer", "/epargne/livret-a/"],
      ["Avance sur les crédits d'impôt", "60 %, mi-janvier", "Garde d'enfant, emploi à domicile, dons : l'avance arrive sans démarche.", "sûr", "/impots/prelevement-a-la-source/"],
    ],
    sources: "Service-public, arrêté du plafond de la Sécurité sociale, Banque de France, Commission de régulation de l'énergie" },
];
