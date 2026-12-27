// Où trouver de l'aide. Chaque service : [nom, contact, à quoi il sert, adresse du site (facultatif)].
// Numéros à relire deux fois par an sur le site de chaque service.
export const verifie = "décembre 2026";
export const situations = [
  ["dettes", "Tu n'arrives plus à payer", "Plus tu appelles tôt, plus il existe de solutions.", [
    ["Point conseil budget", "Près de chez toi", "Un conseiller regarde ton budget avec toi, gratuitement et sans juger.", "https://www.mesquestionsdargent.fr/"],
    ["Banque de France", "3414, du lundi au vendredi, 8 h à 18 h", "Surendettement, droit au compte, fichiers d'incidents.", "https://www.banque-france.fr/"],
    ["Ta banque", "Par écrit", "Demande un échéancier avant le premier impayé.", null],
  ], [["/quotidien/fichage-bancaire/", "Le fichage bancaire"], ["/lettres/demander-un-echeancier/", "Lettre : demander un échéancier"], ["/outils/cout-decouvert/", "Outil : coût d'un découvert"]]],
  ["arnaque", "Tu penses être victime d'une arnaque", "Agis dans l'heure : préviens ta banque, garde les preuves, porte plainte.", [
    ["Ta banque", "Numéro au dos de ta carte", "Fais opposition et conteste les opérations.", null],
    ["17Cyber", "En ligne, jour et nuit", "Le service de la police et de la gendarmerie t'oriente et t'aide à porter plainte.", "https://17cyber.gouv.fr/"],
    ["Info Escroqueries", "0 805 805 817, appel gratuit", "Des policiers et des gendarmes répondent à tes questions.", null],
    ["AMF Épargne Info Service", "01 53 45 62 00, du lundi au vendredi, 9 h à 12 h 30", "Pour un placement, une société ou un site suspect.", "https://www.amf-france.org/"],
  ], [["/verifier-une-offre/", "Vérifier une offre en 8 questions"], ["/lettres/contester-un-paiement-par-carte/", "Lettre : contester un paiement"], ["/alertes/", "Les alertes récentes"]]],
  ["banque", "Tu es en conflit avec ta banque", "Suis les étapes dans l'ordre : agence, service client, médiateur.", [
    ["Service client de la banque", "Par écrit", "Garde une copie. La banque a deux mois au plus pour répondre.", null],
    ["Médiateur de la banque", "Gratuit, en ligne ou par courrier", "Son nom figure sur tes relevés et sur le site de la banque.", null],
    ["Assurance Banque Épargne Info Service", "En ligne", "Le site commun de l'AMF, de l'ACPR et de la Banque de France.", "https://www.abe-infoservice.fr/"],
  ], [["/lettres/saisir-le-mediateur/", "Lettre : saisir le médiateur"], ["/quotidien/frais-bancaires/", "Les frais bancaires"]]],
  ["famille", "Ta famille change", "Naissance, séparation, décès : les droits se demandent.", [
    ["Caf", "3230", "Aides, naissance, logement, séparation.", "https://www.caf.fr/"],
    ["Pension alimentaire", "3238", "Le service public qui collecte et reverse la pension.", "https://www.pension-alimentaire.caf.fr/"],
    ["Violences dans le couple", "3919, gratuit, jour et nuit", "Le contrôle de ton argent par l'autre en fait partie.", "https://arretonslesviolences.gouv.fr/"],
  ], [["/guides/separation/", "Guide : séparation"], ["/guides/naissance/", "Guide : naissance"], ["/guides/deces-d-un-proche/", "Guide : décès d'un proche"]]],
  ["logement", "Ton logement te pose problème", "Loyer, charges, impayés : une réponse gratuite existe dans chaque département.", [
    ["ADIL", "Agence d'information sur le logement", "Des juristes répondent gratuitement aux locataires et aux propriétaires.", "https://www.anil.org/"],
    ["Travailleur social", "Mairie ou département", "Il peut demander une aide pour un loyer ou une facture d'énergie.", null],
  ], [["/listes/avant-de-louer/", "Liste : avant de signer un bail"], ["/outils/acheter-ou-louer/", "Outil : acheter ou louer"]]],
  ["conseil", "Tu cherches un conseil personnel", "Limpide explique, sans conseiller. Ces professionnels peuvent étudier ton cas.", [
    ["Conseiller inscrit à l'Orias", "Registre public et gratuit", "Vérifie le numéro d'inscription avant le premier rendez-vous.", "https://www.orias.fr/"],
    ["Notaire", "Premier rendez-vous souvent gratuit", "Couple, logement, donation, succession.", "https://www.notaires.fr/"],
    ["Service des impôts", "Messagerie de ton espace", "La réponse écrite engage l'administration.", "https://www.impots.gouv.fr/"],
  ], [["/question/", "Pose ta question"], ["/bilan/", "Ton bilan en 10 questions"]]],
];
export const urgence = "Des soucis d'argent peuvent peser très lourd. Si tu as des idées noires, appelle le 3114. C'est gratuit, confidentiel et ouvert jour et nuit.";
