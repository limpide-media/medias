export default {
  rubrique: "quotidien",
  slug: "frais-bancaires",
  nom: "Frais bancaires",
  outil: "cout-decouvert",
  motCle: "frais bancaires",
  motsCles: ["commission d'intervention plafond","frais de rejet de prélèvement","comparer les frais bancaires","changer de banque"],
  titreSeo: "Frais bancaires : les repérer et les réduire",
  description: "Tenue de compte, carte, incidents : où se cachent les frais bancaires, quels plafonds s'appliquent et comment comparer deux banques.",
  h1: "Frais bancaires : ce que ta banque prélève",
  definition: "Les frais bancaires regroupent la carte, la tenue de compte et les incidents. En 2026, la carte coûte en moyenne 44,61 € par an et la tenue de compte 22,39 €. Chaque janvier, ta banque doit t'envoyer le total de l'année.",
  chiffres: [
    ["67 €", "par an en moyenne, carte et tenue de compte"],
    ["8 €", "au plus par commission d'intervention"],
    ["2 mois", "de préavis avant une hausse de tarif"],
  ],
  sections: [
    ["Où regarder", `1. Ouvre le récapitulatif annuel reçu en janvier.
2. Entoure les trois lignes les plus chères.
3. Compare-les à la brochure tarifaire de ta banque.
4. Cherche les options que tu n'utilises plus.`],
    ["Les plafonds en cas d'incident", `| Incident | Maximum |
| --- | --- |
| Commission d'intervention | 8 € par opération, 80 € par mois |
| Prélèvement ou virement rejeté | 20 €, sans dépasser la somme rejetée |
| Chèque rejeté, 50 € ou moins | 30 € |
| Chèque rejeté, plus de 50 € | 50 € |

Un client reconnu en situation fragile paie 25 € par mois au plus, tous incidents réunis.`],
    ["Des tarifs qui montent plus vite que les prix", `De février 2025 à février 2026, les services bancaires ont augmenté de 2,7 %. Les prix ont pris 0,9 % sur la même période.

Ta banque doit t'annoncer un nouveau tarif deux mois avant. Tu peux refuser et partir sans frais.`],
    ["Comparer et changer de banque", `1. Utilise le comparateur public et gratuit des tarifs bancaires.
2. Ouvre le nouveau compte.
3. Signe le mandat de mobilité : la nouvelle banque transfère virements et prélèvements.
4. Laisse une somme sur l'ancien compte jusqu'au dernier paiement.
5. Demande la clôture par écrit.`],
    ["Réduire la note sans changer", `- Choisis une carte adaptée à ton usage.
- Active les alertes de solde bas.
- Négocie un découvert autorisé avant d'en avoir besoin.
- Demande un geste après un premier incident.`],
  ],
  aSavoir: "Trois rejets à 20 € coûtent plus cher qu'une année de carte. Une alerte de solde sur ton téléphone évite la plupart des rejets.",
  faq: [
    ["La clôture d'un compte est-elle payante ?", "Non, pour un compte courant. La mobilité bancaire est gratuite elle aussi."],
    ["La même opération rejetée deux fois est-elle facturée deux fois ?", "Non. Pour un prélèvement présenté à nouveau, la banque ne peut pas facturer un second rejet."],
    ["Peut-on contester des frais ?", "Oui. Écris d'abord à ton agence, puis au service client, puis au médiateur de la banque."],
  ],
  quiz: [
    ["Une banque peut augmenter ses tarifs du jour au lendemain.", false, "Elle doit prévenir deux mois avant."],
    ["Fermer un compte courant est gratuit.", true, "La mobilité bancaire est gratuite elle aussi."],
    ["Une commission d'intervention est plafonnée à 8 €.", true, "Un plafond mensuel s'ajoute, plus bas pour les clients fragiles."],
  ],
  liees: ["virement-instantane","fichage-bancaire","regle-50-30-20"],
  sources: "Banque de France, ministère de l'Économie, Insee",
  verifie: "décembre 2026",
};
