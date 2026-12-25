export default {
  rubrique: "bourse",
  slug: "obligations",
  nom: "Obligations",
  motCle: "obligation définition",
  motsCles: ["obligation d'état","prix obligation taux","obligation ou action"],
  titreSeo: "Obligation : définition, prix et lien avec les taux",
  description: "Une obligation est un prêt à un État ou une entreprise. Pourquoi son prix baisse quand les taux montent : l'explication avec un exemple chiffré.",
  h1: "Obligation : définition, et l'effet balançoire",
  definition: "Une obligation est une part d'un prêt accordé à un État ou à une entreprise. Elle verse des intérêts, puis rembourse la somme à une date fixée. Quand les taux montent, le prix des obligations déjà émises baisse.",
  chiffres: [
    ["30 €", "d'intérêts par an sur 1 000 € à 3 %"],
    ["926 €", "son prix si les taux passent à 4 %"],
    ["1 000 €", "remboursés à la fin, sauf faillite"],
  ],
  sections: [
    ["Prêter à un État ou à une entreprise", `Trois mots suffisent pour lire une obligation :

- **Le nominal** : la somme remboursée à la fin.
- **Le coupon** : l'intérêt versé, souvent chaque année.
- **L'échéance** : la date du remboursement.`],
    ["Pourquoi le prix baisse quand les taux montent", `Léa prête 1 000 € à 3 % pendant 10 ans. Un an après, les nouvelles obligations rapportent 4 %.

Personne ne paie 1 000 € pour toucher 30 € quand 40 € sont possibles. Le prix de l'obligation de Léa tombe à environ 926 €.`],
    ["Et si Léa attend ?", `À l'échéance, l'emprunteur lui rend 1 000 €, sauf s'il a fait faillite. La baisse de prix ne coûte de l'argent qu'en cas de cession avant la fin.

Quand les taux baissent, l'effet s'inverse : son obligation vaut plus cher.`],
    ["Obligation ou action", `| | Obligation | Action |
| --- | --- | --- |
| Tu es | Prêteur | Copropriétaire |
| Tu reçois | Des intérêts prévus | Un dividende, s'il est voté |
| À la fin | Remboursement prévu | Aucune date |
| Risque principal | Taux et faillite | Baisse du cours |`],
    ["Où trouve-t-on des obligations ?", `- Dans un compte-titres, en direct ou par un fonds.
- Dans un fonds en euros, qui en contient beaucoup.
- Dans un ETF d'obligations, sans échéance unique.`],
  ],
  aSavoir: "Un taux très élevé signale souvent un emprunteur fragile. Le rendement paie alors le risque de ne pas être remboursé.",
  faq: [
    ["Peut-on perdre de l'argent avec une obligation ?", "Oui. Par une cession quand les taux ont monté, ou si l'emprunteur ne rembourse pas."],
    ["Quel impôt sur les intérêts ?", "Sur un compte-titres, la flat tax de 31,4 % s'applique aux intérêts et aux gains."],
    ["Quel lien avec les taux de la BCE ?", "Les taux du marché réagissent à ses décisions et à ses annonces. Le prix des obligations suit."],
  ],
  quiz: [
    ["Quand les taux montent, le prix des anciennes obligations baisse.", true, "Une obligation à 3 % vaut 926 € si les taux passent à 4 %."],
    ["Une obligation ne peut jamais faire perdre d'argent.", false, "L'emprunteur peut faire défaut, et le prix peut baisser avant l'échéance."],
    ["Une obligation est un prêt accordé à un État ou à une entreprise.", true, "En échange, l'emprunteur verse un intérêt."],
  ],
  liees: ["taux-directeurs","fonds-en-euros","compte-titres","diversification"],
  sources: "AMF, Service-public · calcul Limpide",
  verifie: "novembre 2026",
};
