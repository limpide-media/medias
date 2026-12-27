export default {
  rubrique: "impots",
  slug: "compte-a-l-etranger",
  nom: "Compte à l'étranger",
  motCle: "déclarer compte étranger",
  motsCles: ["formulaire 3916","iban étranger déclaration","amende compte non déclaré","banque en ligne étrangère impôt"],
  titreSeo: "Compte à l'étranger : faut-il le déclarer ?",
  description: "Une banque en ligne étrangère peut entraîner une déclaration chaque année. Comptes concernés, formulaire à remplir et amende en cas d'oubli.",
  h1: "Compte à l'étranger : regarde ton IBAN",
  definition: "Un compte ouvert, détenu, utilisé ou fermé à l'étranger dans l'année se déclare avec tes revenus. Le premier réflexe : regarder l'IBAN. S'il ne commence pas par FR, le compte est très probablement étranger. Il se déclare, sauf exception.",
  chiffres: [
    ["FR", "les deux lettres à vérifier sur ton IBAN"],
    ["1 500 €", "d'amende par compte oublié"],
    ["3916", "le numéro du formulaire"],
  ],
  sections: [
    ["Quels comptes sont concernés ?", `- Le compte courant d'une banque en ligne étrangère.
- Le livret ou compte-titres ouvert hors de France.
- Le compte vide que tu n'utilises plus.
- Le compte d'un proche sur lequel tu as une procuration.
- Le compte fermé en cours d'année.`],
    ["Le formulaire, étape par étape", `1. Ouvre ta déclaration de revenus en ligne.
2. À l'étape 3, coche l'annexe 3916-3916 bis.
3. Indique la banque, l'adresse et le numéro du compte.
4. Remplis une fiche par compte.
5. Recommence chaque année tant que le compte existe.`],
    ["L'amende en cas d'oubli", `Tom oublie deux comptes, dont un vide. Il risque 2 × 1 500 €, soit 3 000 €. L'amende s'applique même si aucun impôt n'était dû.

Elle atteint 10 000 € par compte dans un pays sans accord contre la fraude avec la France.`],
    ["L'exception à connaître", `Un compte réservé aux achats en ligne ou à l'encaissement de ventes peut être dispensé. Il faut deux conditions : un lien avec un compte ouvert en France, et 10 000 € encaissés au plus dans l'année.`],
    ["Et si tu as oublié ?", `Corrige ta déclaration en ligne quand le service est ouvert, ou écris à ton centre des impôts. Une démarche spontanée vaut mieux qu'un courrier de contrôle.`],
  ],
  aSavoir: "Une application en français peut fournir un IBAN lituanien, allemand ou belge. La langue du site ne prouve rien.",
  faq: [
    ["Faut-il déclarer un compte vide ?", "Oui, s'il a existé dans l'année. Le solde ne change rien à l'obligation."],
    ["Déclarer un compte fait-il payer un impôt ?", "Non. Cette fiche signale le compte. Les intérêts, eux, se déclarent avec tes revenus."],
    ["Et les comptes de cryptomonnaies ?", "Ils se déclarent aussi, sur la partie 3916 bis. L'amende est de 750 € par compte."],
  ],
  quiz: [
    ["Un compte étranger vide n'a pas à être déclaré.", false, "Il se déclare s'il a existé dans l'année, même à zéro."],
    ["Les deux premières lettres de l'IBAN donnent le pays du compte.", true, "FR pour la France, LT pour la Lituanie, DE pour l'Allemagne."],
    ["Déclarer un compte étranger déclenche un impôt.", false, "La fiche signale le compte. Seuls les revenus sont imposés."],
  ],
  liees: ["cryptomonnaies","prelevement-a-la-source","faillite-banque"],
  sources: "impots.gouv.fr (notice 3916), Service-public",
  verifie: "décembre 2026",
};
