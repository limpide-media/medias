export default {
  rubrique: "epargne",
  slug: "lep",
  nom: "LEP",
  motCle: "lep",
  motsCles: ["livret d'épargne populaire","plafond lep 2026","conditions lep","revenu fiscal de référence lep"],
  titreSeo: "LEP : conditions, taux et plafond de revenus en 2026",
  description: "Le livret d'épargne populaire rapporte 2,5 %, plus que le Livret A. Il est réservé aux revenus sous 23 028 € pour une part. Conditions et calcul.",
  h1: "LEP : le livret le mieux payé, si tu y as droit",
  definition: "Le LEP est un livret garanti par l'État, réservé aux revenus modestes. Il rapporte 2,5 % par an, sans impôt, jusqu'à 10 000 € de versements. Tout dépend de ton revenu fiscal de référence.",
  chiffres: [
    ["2,5 %", "taux annuel"],
    ["10 000 €", "plafond des versements"],
    ["23 028 €", "revenu fiscal maximum pour une part"],
  ],
  sections: [
    ["As-tu droit au LEP ?", `Regarde la ligne « revenu fiscal de référence » de ton avis d'impôt. Compare-la au plafond de ton foyer :

| Foyer | Plafond de revenu |
| --- | --- |
| 1 part | 23 028 € |
| 2 parts (couple) | 35 326 € |

Ta banque vérifie ensuite ta situation auprès de l'administration fiscale.`],
    ["Combien rapporte un LEP ?", `Un LEP plein, à 10 000 €, rapporte 250 € par an. La même somme sur un Livret A à 1,7 % rapporte 170 €. L'écart est de 80 € par an, sans rien faire de plus.`],
    ["Si tes revenus augmentent", `Tu peux dépasser le plafond une année et garder ton livret. La banque le ferme si le dépassement se répète l'année suivante.`],
    ["Ouvrir un LEP, étape par étape", `1. Prends ton dernier avis d'impôt.
2. Vérifie ton revenu fiscal de référence et ton nombre de parts.
3. Fais la demande dans ta banque, en agence ou en ligne.
4. Verse 30 € au minimum à l'ouverture.`],
    ["Les erreurs fréquentes", `- Confondre salaire net et revenu fiscal de référence : le second est souvent plus bas.
- Croire que le LEP est réservé aux personnes sans emploi.
- Oublier que chaque membre d'un couple peut avoir le sien.`],
  ],
  aSavoir: "Le LEP suit les mêmes dates de révision que le Livret A. Son taux peut baisser ou monter au 1er février.",
  faq: [
    ["Où trouver mon revenu fiscal de référence ?", "Sur la première page de ton avis d'impôt, dans l'encadré des informations fiscales."],
    ["Peut-on avoir un LEP et un Livret A ?", "Oui. Les deux se cumulent. Beaucoup de foyers remplissent d'abord le LEP, mieux rémunéré."],
    ["L'argent du LEP est-il disponible ?", "Oui, à tout moment. Comme sur un Livret A, les intérêts se calculent par quinzaine."],
  ],
  quiz: [
    ["Le LEP est ouvert à tout le monde.", false, "Il faut un revenu fiscal sous un plafond : 23 028 € pour une part en 2026."],
    ["On peut avoir un LEP et un Livret A en même temps.", true, "Les deux livrets se cumulent."],
    ["L'argent du LEP est bloqué pendant un an.", false, "Il reste disponible à tout moment, comme sur un Livret A."],
  ],
  liees: ["livret-a","ldds","epargne-de-precaution"],
  sources: "Service-public, Banque de France",
  verifie: "décembre 2026",
};
