export default {
  rubrique: "retraite",
  slug: "releve-de-carriere",
  nom: "Relevé de carrière",
  outil: "age-depart-retraite",
  motCle: "relevé de carrière",
  motsCles: ["erreur relevé de carrière","corriger relevé de carrière","info retraite"],
  titreSeo: "Relevé de carrière : le lire et corriger une erreur",
  description: "Une nouvelle retraite sur 9 comporte une erreur. Où trouver ton relevé de carrière, quoi vérifier année par année et comment le faire corriger.",
  h1: "Relevé de carrière : dix minutes qui comptent",
  definition: "Le relevé de carrière liste tes trimestres et tes salaires, année par année. Ta retraite se calcule dessus. En 2025, environ une nouvelle pension sur 9 comportait une erreur ayant un effet sur son montant.",
  chiffres: [
    ["1 sur 9", "nouvelles pensions avec une erreur en 2025"],
    ["1 803 €", "de salaire brut pour valider un trimestre en 2026"],
    ["35 ans", "l'âge du premier relevé reçu"],
  ],
  sections: [
    ["Où le trouver", `Connecte-toi sur info-retraite.fr, le site public commun à tous les régimes. Tu reçois aussi un relevé tous les 5 ans à partir de 35 ans.`],
    ["Ce qu'il faut vérifier", `Cherche les trous et les années incomplètes :

- un premier emploi ou un job d'été ;
- une période de chômage ;
- un congé maternité ;
- un changement d'employeur en cours d'année.

Quatre trimestres au maximum se valident chaque année.`],
    ["Faire corriger", `1. Rassemble tes bulletins de paie et attestations.
2. Avant 55 ans, écris à ta caisse de retraite.
3. À partir de 55 ans, fais la demande en ligne sur info-retraite.fr.`],
    ["Ce que tu y trouves", `- Tes employeurs et tes périodes d'activité.
- Tes salaires, dans la limite du plafond de la Sécurité sociale.
- Tes trimestres validés, par année et par régime.
- Tes points de retraite complémentaire.`],
    ["L'enjeu en chiffres", `Douze trimestres manquants peuvent réduire une retraite de base d'un cinquième. Dans l'exemple de Tom, cela représente 262 € par mois.`],
  ],
  aSavoir: "Garde tous tes bulletins de paie. Ils restent la preuve la plus simple en cas d'année oubliée.",
  faq: [
    ["Peut-on corriger après le départ à la retraite ?", "Oui, avec des délais et des démarches plus longues. Vérifier avant évite d'attendre."],
    ["Un job étudiant compte-t-il ?", "Oui, s'il a été déclaré. En 2026, 1 803 € de salaire brut valident un trimestre."],
    ["Qui remplit le relevé ?", "Les employeurs déclarent tes salaires. Les périodes de chômage ou de maladie viennent des organismes sociaux."],
  ],
  quiz: [
    ["Une nouvelle pension sur neuf contenait une erreur en 2025.", true, "Vérifier son relevé tôt laisse le temps de corriger."],
    ["Un job étudiant ne compte jamais pour la retraite.", false, "Il compte s'il a été déclaré : 1 803 € bruts valident un trimestre en 2026."],
    ["Le premier relevé arrive à 60 ans.", false, "Tu le reçois à 35 ans, puis tous les cinq ans."],
  ],
  liees: ["calcul-retraite","per","fiche-de-paie"],
  sources: "Cour des comptes, Info Retraite, Assurance retraite",
  verifie: "décembre 2026",
};
