export default {
  rubrique: "bourse",
  slug: "dividendes",
  nom: "Dividendes",
  motCle: "dividende",
  motsCles: ["dividende définition","comment marche un dividende","imposition dividendes 2026"],
  titreSeo: "Dividende : définition, versement et impôt en 2026",
  description: "Un dividende est une part des bénéfices versée aux actionnaires. Le cours baisse d'autant le jour du versement. Exemple avec 300 € et la flat tax.",
  h1: "Dividende : ce que tu touches vraiment",
  definition: "Un dividende est une somme qu'une entreprise verse à ses actionnaires. Le montant est voté chaque année en assemblée générale. Le jour du détachement, le cours de l'action baisse en théorie du même montant.",
  chiffres: [
    ["300 €", "de dividende sur 10 000 € d'actions à 3 %"],
    ["94,20 €", "de flat tax sur ces 300 €"],
    ["205,80 €", "sur ton compte à la fin"],
  ],
  sections: [
    ["Qui est le plus riche ?", `Léa et Tom ont chacun 10 000 € d'actions. Léa touche 300 € de dividende, Tom rien.

Après le versement, les actions de Léa valent 9 700 €. La flat tax prend 94,20 €. Son total est de 9 905,80 €, contre 10 000 € pour Tom.`],
    ["Le versement est-il automatique ?", `Non. Le conseil d'administration propose, l'assemblée générale vote. Une entreprise peut réduire son dividende ou le supprimer.`],
    ["Et dans un PEA ?", `Le dividende reste dans le plan, sans impôt tant que tu ne retires rien.`],
    ["Les dates à connaître", `- **Détachement** : le droit au dividende quitte l'action. Le cours s'ajuste.
- **Paiement** : l'argent arrive, quelques jours plus tard.

Il faut détenir l'action avant la date de détachement pour toucher le dividende.`],
    ["Le rendement du dividende", `Il se calcule en divisant le dividende par le cours. Un dividende de 2 € pour une action à 50 € donne 4 %. Si le cours tombe à 25 €, le même dividende affiche 8 %.`],
  ],
  aSavoir: "Un dividende élevé peut signaler un cours qui a chuté. Le pourcentage seul ne dit rien de la santé de l'entreprise.",
  faq: [
    ["Quand le dividende est-il payé ?", "Souvent une fois par an en France, au printemps. Certaines entreprises versent plusieurs fois dans l'année."],
    ["Peut-on payer moins de 31,4 % ?", "Oui, parfois. Avec l'option pour le barème, 40 % du dividende échappe à l'impôt sur le revenu."],
    ["Un dividende est-il garanti ?", "Non. Il dépend des résultats de l'entreprise et du vote des actionnaires."],
  ],
  quiz: [
    ["Un dividende est garanti chaque année.", false, "Il dépend des résultats et du vote des actionnaires."],
    ["Sur 300 € de dividendes, la flat tax laisse 205,80 €.", true, "31,4 % de 300 €, soit 94,20 €, partent en impôt et prélèvements."],
    ["Le cours de l'action baisse en principe du montant versé.", true, "L'argent quitte l'entreprise : la valeur de l'action s'ajuste."],
  ],
  liees: ["flat-tax","compte-titres","etf-capitalisant-ou-distribuant","investissement-programme"],
  sources: "Service-public, AMF, La finance pour tous",
  verifie: "novembre 2026",
};
