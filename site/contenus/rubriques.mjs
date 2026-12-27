// Les six rubriques, dans l'ordre d'affichage. `depart` : trois notions pour commencer.
export const rubriques = [
  {
    slug: "epargne",
    nom: "Épargne",
    titreSeo: "Épargne : livrets, assurance vie et intérêts expliqués",
    description: "Livret A, LEP, LDDS, assurance vie, épargne de précaution : chaque notion expliquée en moins d'une minute, avec les taux et plafonds de 2026.",
    h1: "Épargne",
    intro: `L'épargne, c'est l'argent que tu mets de côté pour plus tard. Certains supports restent disponibles à tout moment, comme les livrets. D'autres s'ouvrent à plusieurs années, comme l'assurance vie.

Cette rubrique réunit les livrets réglementés, l'épargne de précaution, les intérêts composés et l'assurance vie. Chaque page donne le taux, le plafond et un exemple chiffré. Chaque chiffre porte sa source et son mois de vérification.

Tu débutes ? Commence par l'épargne de précaution : elle répond à la question « combien mettre de côté ? » avant toutes les autres.`,
    depart: ["epargne-de-precaution","livret-a","lep"],
  },
  {
    slug: "bourse",
    nom: "Bourse",
    titreSeo: "Comprendre la Bourse : PEA, ETF, dividendes, indices",
    description: "PEA, compte-titres, ETF, dividendes, SCPI : les bases de la Bourse expliquées simplement, avec les frais, l'impôt et les risques de chaque placement.",
    h1: "Bourse",
    intro: `La Bourse est le marché où s'échangent des parts d'entreprises et des obligations. Son vocabulaire fait peur, ses principes tiennent en quelques phrases.

Cette rubrique explique les enveloppes (PEA, compte-titres), les supports (ETF, actions, SCPI) et ce qu'ils rapportent (dividendes, plus-values). Chaque page montre les frais, l'impôt et le risque au même niveau que le gain.

Limpide explique et chiffre, sans recommander aucun produit. Un placement en Bourse peut faire perdre une partie du capital.`,
    depart: ["etf","pea","indices-boursiers"],
  },
  {
    slug: "impots",
    nom: "Impôts",
    titreSeo: "Comprendre ses impôts : tranches, prélèvement, flat tax",
    description: "Tranche marginale, prélèvement à la source, flat tax, donation : chaque règle d'impôt expliquée avec un exemple chiffré et sa source officielle.",
    h1: "Impôts",
    intro: `L'impôt sur le revenu suit des règles écrites, publiées et vérifiables. Une fois traduites en exemples, elles deviennent lisibles.

Cette rubrique explique les tranches du barème, le prélèvement à la source, l'impôt sur les placements et les donations. Chaque calcul part d'un exemple officiel ou d'un calcul Limpide signalé comme tel.

Les barèmes changent chaque année. La date de vérification figure en haut de chaque page, et les nouveautés 2027 sont signalées dès leur publication.`,
    depart: ["tranche-marginale","prelevement-a-la-source","flat-tax"],
  },
  {
    slug: "credit-logement",
    nom: "Crédit et logement",
    titreSeo: "Crédit et logement : emprunt, PTZ, frais de notaire",
    description: "Capacité d'emprunt, apport, PTZ, frais de notaire, taux de la BCE, LOA ou LLD : comprendre un crédit avant de signer, avec des calculs simples.",
    h1: "Crédit et logement",
    intro: `Un crédit engage sur des années. Le comprendre avant de signer évite les mauvaises surprises.

Cette rubrique explique ce que ta banque regarde : tes revenus, ton apport, la durée et le taux. Elle détaille aussi les frais d'achat, le prêt à taux zéro et la location de voiture. Chaque page contient un calcul que tu peux refaire avec tes chiffres.

Les taux bougent chaque mois. Le mois de référence figure à côté de chaque exemple.`,
    depart: ["capacite-emprunt","apport-personnel","frais-de-notaire"],
  },
  {
    slug: "retraite",
    nom: "Retraite",
    titreSeo: "Comprendre sa retraite : calcul, trimestres, PER",
    description: "Trimestres, relevé de carrière, PER, indépendance financière : comprendre comment se calcule une retraite et ce que tu peux préparer dès maintenant.",
    h1: "Retraite",
    intro: `La retraite paraît loin, et ses règles paraissent opaques. Deux documents suffisent pour y voir clair : ton relevé de carrière et ton âge de départ.

Cette rubrique explique le calcul de la retraite de base, l'effet d'un trimestre manquant et le fonctionnement du PER. Elle aborde aussi l'indépendance financière, avec sa règle de calcul et ses limites.

Le premier geste prend dix minutes : ouvrir ton relevé de carrière et chercher les trous.`,
    depart: ["releve-de-carriere","calcul-retraite","per"],
  },
  {
    slug: "quotidien",
    nom: "Argent du quotidien",
    titreSeo: "Argent du quotidien : budget, banque et arnaques",
    description: "Budget 50/30/20, virement instantané, faillite bancaire, fichage, arnaques : les réflexes utiles pour gérer ton argent sans te faire piéger.",
    h1: "Argent du quotidien",
    intro: `Le quotidien réunit les décisions les plus fréquentes : payer, répartir son salaire, vérifier un virement, lire un courrier.

Cette rubrique explique la méthode 50/30/20, la garantie de tes dépôts et le fichage bancaire. Elle montre aussi comment se déroule une arnaque au placement, étape par étape.

Les réflexes tiennent en une phrase par page, écrite pour être retenue et partagée.`,
    depart: ["regle-50-30-20","arnaques","faillite-banque"],
  },
];
