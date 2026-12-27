// Dates de l'année. `jour` : date du fichier d'agenda (AAAA-MM-JJ). `approx` : le jour exact reste à confirmer.
// Chaque date est à relire en début d'année, sur la source indiquée.
export const annee = 2027;
export const dates = [
  { mois: "Janvier", quand: "Mi-janvier", jour: "2027-01-15", approx: true, quoi: "Avance de 60 % sur certains crédits et réductions d'impôt", source: "impots.gouv.fr", notion: "prelevement-a-la-source" },
  { mois: "Janvier", quand: "Mi-janvier", jour: "2027-01-15", approx: true, quoi: "Annonce du nouveau taux du Livret A", source: "Banque de France", notion: "livret-a" },
  { mois: "Janvier", quand: "Janvier", quoi: "Retraites de base revalorisées d'environ 1,8 %, à confirmer", approx: true, source: "Service-public", notion: "calcul-retraite" },
  { mois: "Janvier", quand: "Janvier", jour: "2027-01-31", approx: true, quoi: "Récapitulatif annuel des frais envoyé par ta banque", source: "Service-public", notion: "frais-bancaires" },
  { mois: "Février", quand: "1er février", jour: "2027-02-01", quoi: "Nouveau taux du Livret A, du LDDS et du LEP", source: "Banque de France", notion: "livret-a" },
  { mois: "Février", quand: "Février", quoi: "Imprimé fiscal unique envoyé par ta banque", source: "Service-public", notion: "compte-titres" },
  { mois: "Avril", quand: "Avril", approx: true, quoi: "Ouverture de la déclaration de revenus en ligne", source: "impots.gouv.fr", notion: "prelevement-a-la-source" },
  { mois: "Mai et juin", quand: "Mai et juin", approx: true, quoi: "Dates limites de déclaration, par département", source: "impots.gouv.fr", notion: "prelevement-a-la-source" },
  { mois: "Juillet et août", quand: "Juillet et août", quoi: "Avis d'impôt et remboursement du trop-perçu", source: "impots.gouv.fr", notion: "prelevement-a-la-source" },
  { mois: "Août", quand: "1er août", jour: "2027-08-01", quoi: "Deuxième révision possible du taux du Livret A", source: "Banque de France", notion: "livret-a" },
  { mois: "Septembre", quand: "Septembre", jour: "2027-09-01", approx: true, quoi: "Mise à jour du taux de prélèvement à la source", source: "impots.gouv.fr", notion: "prelevement-a-la-source" },
  { mois: "Septembre", quand: "Fin septembre", jour: "2027-09-25", approx: true, quoi: "Solde d'impôt, en quatre fois au-delà de 300 €", source: "impots.gouv.fr", notion: "prelevement-a-la-source" },
  { mois: "Décembre", quand: "31 décembre", jour: "2027-12-31", quoi: "Dernier jour pour un versement déductible sur un PER", source: "Service-public", notion: "per" },
  { mois: "Décembre", quand: "31 décembre", jour: "2027-12-31", quoi: "Intérêts annuels versés sur les livrets", source: "Service-public", notion: "livret-a" },
];
