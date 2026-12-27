export default {
  rubrique: "quotidien",
  slug: "fichage-bancaire",
  nom: "Fichage bancaire",
  motCle: "ficp",
  motsCles: ["fiché banque de france","comment savoir si je suis fiché","sortir du ficp"],
  titreSeo: "FICP : qui est fiché, combien de temps, comment sortir",
  description: "Deux mensualités impayées ou 500 € de découvert persistant peuvent mener au FICP. Tu as 30 jours pour régulariser. Durée et sortie du fichier.",
  h1: "Fichage bancaire : que se passe-t-il après un impayé ?",
  definition: "Le FICP est le fichier des incidents de remboursement des crédits, tenu par la Banque de France. L'inscription dure 5 ans au plus. Ta banque doit te prévenir avant, et tu as 30 jours pour régulariser.",
  chiffres: [
    ["30 jours", "pour régulariser après le courrier"],
    ["5 ans", "durée maximale d'inscription"],
    ["2 273 435", "personnes inscrites fin 2025"],
  ],
  sections: [
    ["Ce qui déclenche l'inscription", `- Deux mensualités de crédit impayées.
- Ou au moins 500 € de découvert encore dus 60 jours après une mise en demeure.`],
    ["Comment sortir du fichier", `Rembourse ce que tu dois : la banque demande ta radiation. Sans remboursement, l'inscription s'efface au bout de 5 ans.`],
    ["Savoir si tu es fiché", `La consultation est gratuite, sur le site de la Banque de France, au guichet ou par courrier. Aucune réponse n'est donnée par téléphone.`],
    ["FICP, FCC : deux fichiers", `- **FICP** : incidents de remboursement de crédits.
- **FCC** : chèques sans provision et usage abusif d'une carte bancaire.

On peut figurer dans l'un, dans l'autre ou dans les deux.`],
    ["Dès la réception du courrier", `1. Vérifie la somme réclamée.
2. Appelle ta banque dans les premiers jours.
3. Propose un échéancier par écrit.
4. Demande une confirmation écrite de tout accord.`],
  ],
  aSavoir: "Être fiché n'interdit pas légalement un crédit. En pratique, les prêteurs consultent le fichier et refusent souvent.",
  faq: [
    ["Un premier retard suffit-il ?", "Non. Il faut un incident caractérisé, comme deux mensualités impayées."],
    ["Qui contacter en cas de difficultés ?", "Ta banque d'abord, puis un point conseil budget, gratuit et confidentiel."],
    ["Mon employeur peut-il consulter le fichier ?", "Non. L'accès est réservé aux établissements de crédit, à la Banque de France et à toi."],
  ],
  quiz: [
    ["Un seul jour de retard suffit pour être fiché.", false, "Il faut un incident caractérisé, comme deux mensualités impayées."],
    ["Tu as 30 jours pour régulariser après le courrier de la banque.", true, "Passé ce délai, l'inscription peut avoir lieu."],
    ["Ton employeur peut consulter ce fichier.", false, "L'accès est réservé aux prêteurs, à la Banque de France et à toi."],
  ],
  liees: ["capacite-emprunt","regle-50-30-20","credit-renouvelable","frais-bancaires"],
  sources: "Banque de France, Service-public",
  verifie: "décembre 2026",
};
