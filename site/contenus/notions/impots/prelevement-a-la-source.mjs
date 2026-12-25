export default {
  rubrique: "impots",
  slug: "prelevement-a-la-source",
  nom: "Prélèvement à la source",
  motCle: "prélèvement à la source",
  motsCles: ["taux prélèvement à la source","calendrier impôt 2027","avance crédit d'impôt janvier"],
  titreSeo: "Prélèvement à la source : taux et calendrier 2026-2027",
  description: "Chaque mois, tu paies une estimation de ton impôt. La déclaration fait les comptes l'été. Taux, dates, remboursement et avance de janvier.",
  h1: "Prélèvement à la source : le calendrier de ton impôt",
  definition: "Le prélèvement à la source retient ton impôt chaque mois sur ton salaire. Le taux vient de ta dernière déclaration. L'été, l'administration compare : tu es remboursé, ou tu paies le reste.",
  chiffres: [
    ["Septembre", "ton taux est mis à jour"],
    ["60 %", "d'avance sur certains crédits d'impôt mi-janvier"],
    ["4 fois", "pour payer un solde supérieur à 300 €"],
  ],
  sections: [
    ["L'année fiscale en quatre temps", `1. **Chaque mois** : ton employeur retient l'impôt avec le taux reçu.
2. **Au printemps** : tu déclares les revenus de l'année passée.
3. **L'été** : ton avis arrive. Le trop-perçu est remboursé en juillet ou août.
4. **Dès le 25 septembre** : le solde est prélevé, en quatre fois s'il dépasse 300 €.`],
    ["L'avance de janvier", `Emploi à domicile, garde d'enfants, dons : ces crédits et réductions donnent droit à une avance de 60 %. Elle arrive à la mi-janvier. Le reste suit l'été, après la déclaration.`],
    ["Modifier son taux", `Tes revenus baissent ? Tu peux demander un taux plus bas en ligne si l'écart d'impôt dépasse 5 %. Pour les couples, chacun a son propre taux par défaut depuis le 1er septembre 2025.`],
    ["Les erreurs fréquentes", `- Oublier de signaler un mariage, une naissance ou un divorce dans les 60 jours.
- Croire que l'impôt retenu est définitif.
- Dépenser l'avance de janvier quand le droit au crédit d'impôt a disparu.`],
    ["Où trouver ces informations", `Tout se passe sur impots.gouv.fr, rubrique « Gérer mon prélèvement à la source ». Tu y vois ton taux, ton historique et les démarches possibles.`],
  ],
  aSavoir: "L'avance de janvier se calcule sur l'année d'avant. Si tu n'as plus droit au crédit, il faudra la rembourser l'été.",
  faq: [
    ["Mon employeur voit-il mes revenus ?", "Il reçoit un taux, sans détail. Tu peux aussi demander le taux neutre, qui ne dépend que de ton salaire."],
    ["Faut-il encore déclarer ses revenus ?", "Oui, chaque printemps. La déclaration sert à calculer l'impôt exact."],
    ["Les indépendants sont-ils concernés ?", "Oui, sous forme d'acomptes prélevés chaque mois ou chaque trimestre sur leur compte bancaire."],
  ],
  quiz: [
    ["Avec le prélèvement à la source, la déclaration de revenus a disparu.", false, "Elle reste obligatoire chaque printemps, pour calculer l'impôt exact."],
    ["Ton employeur connaît le détail de tes revenus.", false, "Il reçoit un taux, sans autre information."],
    ["Un solde de plus de 300 € se paie en quatre fois.", true, "Les prélèvements s'étalent de septembre à décembre."],
  ],
  liees: ["tranche-marginale","flat-tax","fiche-de-paie","quotient-familial"],
  sources: "impots.gouv.fr, Service-public",
  verifie: "novembre 2026",
};
