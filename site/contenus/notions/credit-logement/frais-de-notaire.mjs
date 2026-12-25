export default {
  rubrique: "credit-logement",
  slug: "frais-de-notaire",
  nom: "Frais de notaire",
  outil: "frais-de-notaire",
  motCle: "frais de notaire",
  motsCles: ["calcul frais de notaire","frais de notaire ancien","frais de notaire neuf"],
  titreSeo: "Frais de notaire : calcul dans l'ancien et le neuf",
  description: "Pour un logement à 250 000 €, compte environ 20 000 € de frais dans l'ancien et 6 000 € dans le neuf. À qui va cet argent ? Calcul et détail.",
  h1: "Frais de notaire : combien, et pour qui ?",
  definition: "Les frais de notaire s'ajoutent au prix du logement. Ils font environ 8 % dans l'ancien et 2 à 3 % dans le neuf. L'essentiel part en taxes : le notaire garde à peu près un dixième du total.",
  chiffres: [
    ["20 000 €", "pour 250 000 € dans l'ancien"],
    ["6 000 €", "pour 250 000 € dans le neuf"],
    ["1/10", "environ revient au notaire"],
  ],
  sections: [
    ["Ancien ou neuf : la comparaison", `| Logement à 250 000 € | Ancien | Neuf |
| --- | --- | --- |
| Frais estimés | 20 000 € | 6 000 € |
| Part du prix | 8 % | 2,4 % |
| Droits de mutation | jusqu'à 6,32 % | 0,715 % |`],
    ["Où va l'argent ?", `- Les droits de mutation, versés au département, à la commune et à l'État.
- Les débours : documents d'urbanisme, publicité foncière.
- Les émoluments du notaire, fixés par un tarif national.`],
    ["Peut-on les réduire ?", `Les meubles vendus avec le logement peuvent être déduits du prix taxé, avec une liste chiffrée. Si l'acquéreur paie l'agence, ces frais sortent aussi du calcul.`],
    ["Quand prévoir l'argent", `1. À l'offre, demande une estimation au notaire.
2. Au compromis, prévois un dépôt de garantie, souvent 5 à 10 % du prix.
3. À l'acte définitif, verse le solde et les frais.

Le notaire demande une provision, puis rend le trop-versé quelques mois plus tard.`],
  ],
  aSavoir: "Ces montants sont des estimations. Le taux des droits de mutation varie selon le département.",
  faq: [
    ["Quand paie-t-on les frais de notaire ?", "Le jour de la signature de l'acte définitif, en même temps que le prix."],
    ["Le neuf coûte-t-il moins cher au total ?", "Les frais sont plus bas, mais le prix comprend la TVA. Compare toujours le coût complet."],
    ["Le notaire peut-il faire une remise ?", "Oui, dans une limite fixée par la loi, sur la part de ses émoluments au-delà d'un certain montant."],
    ["Peut-on emprunter les frais de notaire ?", "Parfois. Les banques préfèrent que l'apport les couvre."],
  ],
  quiz: [
    ["Le notaire touche la plus grande partie des « frais de notaire ».", false, "Environ un dixième lui revient. Le reste part surtout en taxes."],
    ["Les frais sont plus bas dans le neuf.", true, "Environ 6 000 € pour 250 000 €, contre 20 000 € dans l'ancien."],
    ["Les frais se paient le jour de l'acte définitif.", true, "Ils s'ajoutent au prix, à la signature."],
  ],
  liees: ["apport-personnel","capacite-emprunt","acheter-ou-louer"],
  sources: "Service-public, Notaires de France · calcul Limpide",
  verifie: "décembre 2026",
};
