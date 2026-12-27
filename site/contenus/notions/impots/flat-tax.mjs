export default {
  rubrique: "impots",
  slug: "flat-tax",
  nom: "Flat tax",
  outil: "flat-tax-ou-bareme",
  motCle: "flat tax",
  motsCles: ["flat tax 2026","flat tax 31,4","prélèvement forfaitaire unique","option barème"],
  titreSeo: "Flat tax 2026 : 31,4 % sur tes placements, le calcul",
  description: "La flat tax est passée à 31,4 % au 1er janvier 2026. Sur 1 000 € de dividendes, elle prend 314 €. Placements concernés et option pour le barème.",
  h1: "Flat tax : ce qu'elle prend sur tes gains",
  definition: "La flat tax est l'impôt à taux unique sur les revenus de placement. Elle s'élève à 31,4 % depuis le 1er janvier 2026 : 12,8 % d'impôt et 18,6 % de prélèvements sociaux.",
  chiffres: [
    ["31,4 %", "taux depuis le 1er janvier 2026"],
    ["314 €", "prélevés sur 1 000 € de dividendes"],
    ["686 €", "pour toi"],
  ],
  sections: [
    ["Les placements concernés", `- Les dividendes.
- Les intérêts des comptes à terme et des livrets fiscalisés.
- Les plus-values sur un compte-titres.

Le Livret A, le LDDS et le LEP y échappent. L'assurance vie, le PEL et le CEL restent à 17,2 % de prélèvements sociaux.`],
    ["Quand le barème coûte moins cher", `Tu peux choisir le barème de l'impôt sur le revenu. Pour 1 000 € de dividendes imposés à 11 %, tu paies 252 € au lieu de 314 €. L'abattement de 40 % sur les dividendes explique l'écart.

L'option vaut pour tous tes revenus de placement de l'année.`],
    ["Pourquoi 31,4 % et plus 30 % ?", `Les prélèvements sociaux sont passés de 17,2 % à 18,6 % sur ces revenus. Pour 1 000 € de gains, cela fait 14 € de plus qu'en 2025.`],
    ["Comment choisir le barème", `1. Repère ta tranche marginale sur ton avis d'impôt.
2. Additionne tous tes revenus de placement de l'année.
3. Fais le calcul des deux façons.
4. Coche la case prévue dans ta déclaration si le barème est plus bas.

Le service en ligne des impôts permet de tester les deux options avant de valider.`],
  ],
  aSavoir: "Fais le calcul complet avant de choisir le barème : il s'applique aussi à tes intérêts et à tes plus-values.",
  faq: [
    ["Qui paie la flat tax ?", "Toute personne qui touche des revenus de placement hors enveloppes et livrets exonérés."],
    ["Le PEA est-il soumis à la flat tax ?", "Après 5 ans, seuls les prélèvements sociaux s'appliquent aux retraits. Avant, la flat tax s'applique aux gains."],
    ["Que veut dire PFU ?", "Prélèvement forfaitaire unique : c'est le nom officiel de la flat tax."],
    ["La flat tax est-elle prélevée automatiquement ?", "Pour les dividendes et intérêts, la banque retient un acompte. Pour une plus-value, tu paies après ta déclaration."],
  ],
  quiz: [
    ["La flat tax est de 31,4 % depuis le 1er janvier 2026.", true, "12,8 % d'impôt et 18,6 % de prélèvements sociaux."],
    ["La flat tax s'applique aux intérêts du Livret A.", false, "Le Livret A, le LDDS et le LEP restent exonérés."],
    ["Le barème de l'impôt peut remplacer la flat tax.", true, "L'option vaut pour tous les revenus de placement de l'année."],
  ],
  liees: ["dividendes","compte-titres","pea","cryptomonnaies"],
  sources: "Service-public, Légifrance",
  verifie: "décembre 2026",
};
