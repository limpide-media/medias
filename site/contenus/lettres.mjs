// Archive de la lettre du dimanche. Une entrée par numéro envoyé, la plus récente en premier.
// { date: "AAAA-MM-JJ", titre: "…", faits: [["Titre", "Ce que ça change", "/adresse/"]], retenir: "…" }
export const lettres = [];

// Numéro type affiché sur la page d'inscription, composé avec les publications de la semaine du 14 au 20 décembre 2026.
export const exemple = {
  date: "2026-12-20",
  titre: "La BCE relève ses taux. Et ton crédit ?",
  faits: [
    ["BCE à 2,75 %", "Ton crédit à taux fixe ne change pas. Un nouveau crédit peut coûter plus cher.", "/credit-logement/taux-directeurs/"],
    ["Budget 2027 adopté", "Les tranches de l'impôt montent de 2,2 %. Le texte attend sa publication.", "/impots/changements-2027/"],
    ["PER avant le 31 décembre", "Un versement fait avant cette date se déduit des revenus de 2026.", "/retraite/per/"],
  ],
};
