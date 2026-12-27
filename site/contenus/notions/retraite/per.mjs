export default {
  rubrique: "retraite",
  slug: "per",
  nom: "PER",
  outil: "versement-per",
  motCle: "per",
  motsCles: ["plan épargne retraite","plafond per 2026","per déduction impôt","déblocage per"],
  titreSeo: "PER : déduction d'impôt, plafond et déblocage",
  description: "Le PER baisse ton impôt aujourd'hui et bloque l'argent jusqu'à la retraite. 1 000 € versés rendent 300 € dans la tranche à 30 %. Plafonds et cas de sortie.",
  h1: "PER : moins d'impôt maintenant, l'argent plus tard",
  definition: "Le plan d'épargne retraite accueille des versements que tu peux déduire de ton revenu imposable. En échange, l'argent est bloqué jusqu'à la retraite, sauf cas prévus par la loi. Il est imposé à la sortie.",
  chiffres: [
    ["300 €", "d'impôt en moins pour 1 000 € versés, tranche à 30 %"],
    ["10 %", "des revenus, le plafond de déduction"],
    ["7", "cas de déblocage anticipé"],
  ],
  sections: [
    ["Le gain dépend de ta tranche", `| Ta tranche | Impôt en moins pour 1 000 € versés |
| --- | --- |
| 0 % | 0 € |
| 11 % | 110 € |
| 30 % | 300 € |
| 41 % | 410 € |`],
    ["Combien peux-tu déduire ?", `Le plafond est de 10 % de tes revenus professionnels. Il va de 4 710 € à 37 680 €. La part inutilisée se reporte pendant 5 ans.

Après 70 ans, les versements ne sont plus déductibles.`],
    ["Quand récupérer l'argent ?", `À la retraite, en capital, en rente ou les deux. Avant, sept cas permettent une sortie, dont l'achat de la résidence principale, l'invalidité ou la fin des droits au chômage.`],
    ["PER ou assurance vie ?", `| | PER | Assurance vie |
| --- | --- | --- |
| Impôt à l'entrée | Versements déductibles | Aucun avantage |
| Disponibilité | Bloqué, sauf cas prévus | À tout moment |
| Impôt à la sortie | Sur les versements déduits et les gains | Sur les gains seulement |`],
    ["La date à retenir", `Pour réduire l'impôt sur les revenus de l'année, le versement doit être fait avant le 31 décembre.`],
  ],
  aSavoir: "L'impôt est reporté. À la sortie, les versements déduits s'ajoutent à ton revenu imposable.",
  faq: [
    ["Le PER est-il utile sans impôt à payer ?", "La déduction ne rapporte rien à 0 %. D'autres placements restent alors plus souples."],
    ["Peut-on perdre de l'argent sur un PER ?", "Oui, sur les supports liés aux marchés. La gestion par défaut réduit le risque à l'approche de la retraite."],
    ["Où trouver mon plafond ?", "Sur ton avis d'impôt, à la rubrique « Plafond épargne retraite »."],
  ],
  quiz: [
    ["Un versement sur un PER peut réduire l'impôt de l'année.", true, "1 000 € versés font 300 € d'impôt en moins dans la tranche à 30 %."],
    ["À la sortie, les sommes déduites échappent à l'impôt.", false, "L'impôt est reporté : les versements déduits sont imposés à la sortie."],
    ["L'argent d'un PER peut sortir plus tôt dans certains cas.", true, "Sept cas sont prévus, comme l'achat de la résidence principale."],
  ],
  liees: ["tranche-marginale","assurance-vie","calcul-retraite"],
  sources: "Service-public, impots.gouv.fr",
  verifie: "octobre 2026",
};
