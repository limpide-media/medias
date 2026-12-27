// Chiffres clés. Chaque ligne : [libellé, valeur, précision, mois de vérification, source, notion liée].
// `miseAJour` : date affichée en haut de la page. À changer à chaque relecture complète.
export const miseAJour = "2026-12-25";
export const enTete = [["1,7 %", "Livret A"], ["2,75 %", "Taux de dépôt de la BCE"], ["31,4 %", "Flat tax"]];
export const chiffres = [
  ["Épargne", [
    ["Livret A", "1,7 %", "Plafond 22 950 €", "août 2026", "Service-public", "livret-a"],
    ["LDDS", "1,7 %", "Plafond 12 000 €", "août 2026", "Service-public", "ldds"],
    ["LEP", "2,5 %", "Plafond 10 000 €", "août 2026", "Service-public", "lep"],
    ["Revenu maximum pour un LEP", "23 028 €", "Revenu fiscal, une part, métropole", "déc. 2026", "Service-public", "lep"],
    ["Fonds en euros, moyenne 2025", "2,6 %", "Avant prélèvements sociaux", "oct. 2026", "France Assureurs", "fonds-en-euros"],
    ["Inflation sur un an", "2,8 %", "Novembre 2026, chiffre définitif", "déc. 2026", "Insee", "inflation"],
  ]],
  ["Placements", [
    ["Flat tax", "31,4 %", "12,8 % d'impôt et 18,6 % de prélèvements sociaux", "déc. 2026", "Service-public", "flat-tax"],
    ["Plafond du PEA", "150 000 €", "225 000 € avec un PEA-PME", "oct. 2026", "Service-public", "pea"],
    ["Rendement moyen des SCPI, 2025", "4,91 %", "Capital non garanti", "oct. 2026", "ASPIM-IEIF", "scpi"],
  ]],
  ["Impôts", [
    ["Tranche à 11 %", "11 600 €", "Seuil par part, barème 2026", "nov. 2026", "Service-public", "tranche-marginale"],
    ["Tranche à 30 %", "29 579 €", "Seuil par part, barème 2026", "nov. 2026", "Service-public", "tranche-marginale"],
    ["Tranche à 41 %", "84 577 €", "Seuil par part, barème 2026", "déc. 2026", "Service-public", "tranche-marginale"],
    ["Avantage maximum par demi-part", "1 807 €", "Quotient familial, barème 2026", "déc. 2026", "Service-public", "quotient-familial"],
    ["Donation à un enfant", "100 000 €", "Par parent, tous les 15 ans", "oct. 2026", "Service-public", "donation"],
  ]],
  ["Crédit", [
    ["Taux de dépôt de la BCE", "2,75 %", "Depuis le 23 décembre 2026", "déc. 2026", "BCE", "taux-directeurs"],
    ["Crédit immobilier, taux moyen", "3,37 %", "Octobre 2026, hors renégociations", "déc. 2026", "Banque de France", "capacite-emprunt"],
    ["Endettement maximum", "35 %", "Assurance comprise, 25 ans au plus", "oct. 2026", "HCSF", "capacite-emprunt"],
    ["Taux d'usure immobilier", "5,40 %", "Prêt de 20 ans et plus, 4e trimestre 2026", "déc. 2026", "Banque de France", "taux-d-usure"],
  ]],
  ["Travail et retraite", [
    ["SMIC horaire brut", "12,51 €", "1 897,35 € brut par mois", "déc. 2026", "Code du travail numérique", "fiche-de-paie"],
    ["Un trimestre validé", "1 803 €", "De salaire brut en 2026", "déc. 2026", "Assurance retraite", "releve-de-carriere"],
    ["Trimestres requis", "172", "Générations récentes", "déc. 2026", "Service-public", "calcul-retraite"],
  ]],
];
export const attente = "Le barème de l'impôt, le plafond du Livret A et les dons d'argent changent avec le budget 2027. Ces lignes seront mises à jour après la publication au Journal officiel.";
