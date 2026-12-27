export default {
  rubrique: "retraite",
  slug: "calcul-retraite",
  nom: "Calcul de la retraite",
  outil: "age-depart-retraite",
  motCle: "calcul retraite",
  motsCles: ["comment se calcule la retraite","trimestres manquants","décote retraite","172 trimestres"],
  titreSeo: "Calcul de la retraite : formule, trimestres et décote",
  description: "Salaire moyen des 25 années retenues × 50 % × trimestres validés. Avec 12 trimestres manquants, la pension passe de 1 250 € à 988 € par mois.",
  h1: "Retraite : comment se calcule ta pension",
  definition: "La retraite de base d'un salarié part du salaire moyen de ses 25 années les plus hautes. On applique un taux de 50 % au maximum, puis la part de trimestres validés. La retraite complémentaire s'y ajoute.",
  chiffres: [
    ["1 250 €", "brut par mois, avec tous les trimestres"],
    ["988 €", "avec 12 trimestres manquants"],
    ["172", "trimestres requis pour les générations récentes"],
  ],
  sections: [
    ["La formule", `Pension annuelle = salaire annuel moyen × taux × (trimestres validés ÷ trimestres requis).

Léa a 30 000 € de salaire moyen et ses 172 trimestres. 30 000 × 50 % = 15 000 € par an, soit 1 250 € par mois.`],
    ["Pourquoi un trimestre manquant compte deux fois", `Tom a le même salaire, avec 12 trimestres de moins.

- Son taux baisse de 0,625 point par trimestre : 42,5 % au lieu de 50 %.
- Sa pension est ensuite réduite au prorata : 160 trimestres sur 172.

Résultat : 988 € par mois, soit 262 € de moins chaque mois.`],
    ["La retraite complémentaire", `Les salariés du privé cotisent aussi à l'Agirc-Arrco, en points. Un point vaut 1,4587 € par an depuis le 1er novembre 2026.`],
    ["Les leviers à connaître", `- Partir plus tard : chaque trimestre en plus au-delà du taux plein augmente la pension.
- Corriger son relevé de carrière.
- Racheter des trimestres d'études.
- Préparer un complément avec un PER ou une autre épargne.`],
  ],
  aSavoir: "À 67 ans, la décote disparaît, même avec des trimestres manquants. La réduction au prorata, elle, demeure.",
  faq: [
    ["Combien faut-il de trimestres ?", "172 pour les personnes nées à partir de 1966, selon les règles en vigueur en décembre 2026."],
    ["Peut-on racheter des trimestres ?", "Oui, notamment pour les années d'études. Le coût dépend de l'âge et du revenu."],
    ["Où simuler sa retraite ?", "Sur info-retraite.fr, avec tes données réelles. L'outil Limpide donne l'âge légal et les trimestres requis selon ton année de naissance."],
    ["Le montant est-il net ?", "Non. Des prélèvements sociaux s'appliquent selon ton revenu fiscal. Les montants de cette page sont bruts."],
  ],
  quiz: [
    ["À 67 ans, la décote disparaît même s'il manque des trimestres.", true, "La réduction au prorata des trimestres, elle, demeure."],
    ["Il manque 12 trimestres : la pension baisse de quelques euros.", false, "Dans l'exemple, elle passe de 1 250 € à 988 € brut par mois."],
    ["172 trimestres correspondent à 43 ans de travail.", true, "Une année complète valide quatre trimestres."],
  ],
  liees: ["releve-de-carriere","per","independance-financiere","fiche-de-paie"],
  sources: "Service-public, Agirc-Arrco · calcul Limpide",
  verifie: "décembre 2026",
};
