// Page Outils et un gabarit commun à tous les calculateurs.
import { T, echapper, md, fil, tetePage, faq, ligneLien, actions, sources } from "../composants.mjs";
import { parSlug } from "../donnees.mjs";
import { outils as calculs, GENERATIONS, LIENS, histogramme, interets } from "../../src/assets/js/calculs.js";
import { DEPARTEMENTS } from "../../contenus/departements.mjs";
import { slug } from "../texte.mjs";
import * as site from "../site.mjs";

const MOIS = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];
// Champs : curseur (avec valeur affichée), nombre (saisie libre), choix (liste ou boutons), case.
const cur = (id, nom, min, max, pas, defaut, unite) => ({ type: "curseur", id, nom, min, max, pas, defaut, unite });
const nb = (id, nom, defaut, unite, aide = "") => ({ type: "nombre", id, nom, defaut, unite, aide });

const TMI = [["0", "0 %"], ["11", "11 %"], ["30", "30 %"], ["41", "41 %"], ["45", "45 %"]];

export const OUTILS = [
  {
    slug: "interets-composes", nom: "Intérêts composés", h1: "Simulateur d'intérêts composés",
    resume: "Ce que deviennent tes versements, avec l'inflation affichée à côté.", exemple: ["81 500 €", "100 € par mois pendant 30 ans à 5 %"],
    titre: "Simulateur d'intérêts composés avec inflation", description: "Calcule ton capital final avec des versements mensuels et vois sa valeur en euros d'aujourd'hui, inflation déduite. Gratuit, sans inscription.",
    chapo: "Change un réglage : le capital et sa valeur en euros d'aujourd'hui se recalculent.",
    champs: [cur("cap", "Capital de départ", 0, 50000, 500, 0, "e"), cur("ver", "Versement chaque mois", 0, 1000, 25, 100, "e"), cur("tx", "Rendement par an", 0, 10, 0.5, 5, "p"), cur("an", "Durée", 1, 40, 1, 30, "a"), cur("inf", "Inflation par an", 0, 5, 0.5, 2, "p")],
    sortie: (s) => `<div class="pile g8"><p class="txt" ${s("apres")}</p><p class="geant resultat" ${s("total")}</p><p class="chapo" ${s("reel")}</p></div><div ${s("graphe", true)}</div><div class="legendes"><span class="lv" ${s("verse")}</span><span class="li2" ${s("gain")}</span></div>`,
    explication: "Chaque mois, le versement s'ajoute au capital. Le tout produit des intérêts, qui rejoignent le capital le mois suivant.\n\n| Hypothèse | Ce qu'elle suppose |\n| --- | --- |\n| Rendement | Le même chaque année, ce qui n'arrive jamais en Bourse |\n| Frais et impôt | Ignorés |\n| Inflation | Constante, pour convertir en euros d'aujourd'hui |\n\nLa règle de 72 donne un ordre de grandeur : 72 divisé par le taux donne le nombre d'années pour doubler.",
    faqDe: "interets-composes", notions: ["interets-composes", "inflation", "etf"], mention: "Rendement non garanti.", sources: "calcul Limpide",
  },
  {
    slug: "mensualite", nom: "Calcul de mensualité", h1: "Calcul de mensualité de crédit",
    resume: "La mensualité, les intérêts et l'effet d'un écart de taux.", exemple: ["1 147 €", "200 000 € sur 20 ans à 3,37 %"],
    titre: "Calcul de mensualité de crédit immobilier", description: "Entre le montant, le taux et la durée : tu obtiens la mensualité, le total des intérêts et l'effet d'un écart de taux. Gratuit et sans inscription.",
    chapo: "Entre le montant, le taux et la durée : la mensualité s'affiche, avec le coût total des intérêts.",
    champs: [nb("montant", "Montant emprunté", 200000, "e"), nb("taux", "Taux du crédit", 3.37, "p", "Hors assurance. La moyenne d'octobre 2026 est de 3,37 %."), cur("duree", "Durée", 5, 25, 1, 20, "a"), nb("assurance", "Assurance, en % du capital par an", 0, "p", "Facultatif. Souvent entre 0,10 % et 0,40 %.")],
    sortie: (s) => `<div class="pile g8"><p class="txt">Mensualité</p><p class="geant resultat" ${s("mens")}</p><p class="chapo" ${s("avec")}</p></div><div ${s("graphe", true)}</div><dl class="lignes"><div><dt>Total des intérêts</dt><dd ${s("interets")}</dd></div><div><dt>Coût de l'assurance</dt><dd ${s("coutAssurance")}</dd></div><div><dt>Total remboursé</dt><dd ${s("total")}</dd></div><div><dt>${T("Avec 0,25 point de plus")}</dt><dd ${s("plus")}</dd></div><div><dt>${T("Avec 0,25 point de moins")}</dt><dd ${s("moins")}</dd></div></dl>`,
    explication: "Chaque mensualité rembourse une part du capital et les intérêts du mois. Au début, les intérêts pèsent plus lourd.\n\n| Hypothèse | Ce qu'elle suppose |\n| --- | --- |\n| Taux | Fixe pendant toute la durée |\n| Assurance | Calculée sur le capital de départ |\n| Frais de dossier et garantie | Ignorés |\n\nLe TAEG réunit tous ces frais. Il sert à comparer deux offres.",
    faqDe: "taux-directeurs", notions: ["taux-directeurs", "assurance-emprunteur", "taux-d-usure"], sources: "Banque de France, calcul Limpide",
  },
  {
    slug: "capacite-emprunt", nom: "Capacité d'emprunt", h1: "Capacité d'emprunt : la règle des 35 %",
    resume: "Ta mensualité maximale et le montant que tu peux emprunter.", exemple: ["208 000 €", "3 000 € de revenus, 25 ans, 3,57 %"],
    titre: "Simulateur de capacité d'emprunt (règle des 35 %)", description: "Tes revenus, tes crédits en cours, un taux et une durée : calcule la mensualité maximale et le montant que tu peux emprunter, avec la règle des 35 %.",
    chapo: "Tes revenus, tes crédits en cours, un taux et une durée : l'outil estime le montant que tu peux emprunter.",
    champs: [nb("revenus", "Revenus nets par mois, avant impôt", 3000, "e"), nb("encours", "Mensualités de crédit en cours", 0, "e"), cur("duree", "Durée", 10, 25, 1, 25, "a"), nb("taux", "Taux du crédit", 3.57, "p", "Hors assurance."), nb("assurance", "Assurance, en % du capital par an", 0, "p", "Facultatif. Elle compte dans les 35 %.")],
    sortie: (s) => `<div class="pile g8"><p class="txt">Montant que tu peux emprunter</p><p class="geant resultat" ${s("capital")}</p><p class="chapo" ${s("note")}</p></div><dl class="lignes"><div><dt>Mensualité maximale</dt><dd ${s("max")}</dd></div><div><dt>Total des intérêts</dt><dd ${s("interets")}</dd></div></dl>`,
    explication: "Le Haut Conseil de stabilité financière plafonne les mensualités de crédit à 35 % des revenus, assurance comprise. La durée est limitée à 25 ans.\n\n- Les banques peuvent déroger à cette règle pour 20 % de leurs dossiers.\n- Elles regardent aussi ce qu'il te reste pour vivre.\n- Le résultat est une estimation. Seule une banque peut accorder un prêt.",
    faqDe: "capacite-emprunt", notions: ["capacite-emprunt", "apport-personnel", "ptz"], sources: "HCSF, Banque de France, calcul Limpide",
  },
  {
    slug: "frais-de-notaire", nom: "Frais de notaire", h1: "Frais de notaire : l'estimation par département",
    resume: "L'estimation dans l'ancien et le neuf, taxes à part.", exemple: ["20 000 €", "250 000 € dans l'ancien"],
    titre: "Simulateur de frais de notaire : ancien ou neuf", description: "Estime les frais de notaire d'un logement ancien ou neuf, avec la part des taxes et celle du notaire. Gratuit, sans compte ni donnée envoyée.",
    chapo: "Entre le prix et le département : l'outil sépare les taxes, la part du notaire et les autres frais.",
    champs: [nb("prix", "Prix du logement", 250000, "e"), { type: "choix", id: "type", nom: "Logement", defaut: "ancien", options: [["ancien", "Ancien"], ["neuf", "Neuf"]] }, { type: "liste", id: "departement", nom: "Département", defaut: "75", options: DEPARTEMENTS.map(([c, n, t]) => [c, `${c} · ${n}`, t]) }, { type: "case", id: "primo", nom: "Premier achat de ta résidence principale", defaut: false }],
    sortie: (s) => `<div class="pile g8"><p class="txt">Frais estimés</p><p class="geant resultat" ${s("total")}</p><p class="chapo" ${s("part")}</p></div><div ${s("graphe", true)}</div><dl class="lignes legendees"><div><dt ${s("taux")}</dt><dd ${s("droits")}</dd></div><div><dt>Part du notaire, TVA comprise</dt><dd ${s("honoraires")}</dd></div><div><dt>Débours et sécurité immobilière</dt><dd ${s("autres")}</dd></div></dl>`,
    explication: "Le total additionne trois blocs.\n\n- **Les droits de mutation** : une part votée par le département, 1,20 % pour la commune, et les frais d'assiette.\n- **Les émoluments** : un barème national, par tranches, de 3,87 % à 0,799 % hors TVA.\n- **Les autres frais** : 0,10 % de sécurité immobilière, et 1 200 € de débours estimés.\n\nDepuis 2025, un département peut porter sa part de 4,5 % à 5 %. Un premier achat de résidence principale échappe à cette hausse.\n\nTon notaire te donne le montant exact, avec le taux en vigueur le jour de la vente.",
    faqDe: "frais-de-notaire", notions: ["frais-de-notaire", "apport-personnel", "acheter-ou-louer"], sources: "impots.gouv.fr (barème de mai 2026), Code de commerce, calcul Limpide",
  },
  {
    slug: "impot-revenu", nom: "Impôt sur le revenu", h1: "Impôt sur le revenu : ton calcul, marche par marche",
    resume: "Ton impôt marche par marche, ton taux moyen et ta tranche.", exemple: ["7 %", "de taux moyen pour 30 000 € imposables"],
    titre: "Calcul de l'impôt sur le revenu et de ta tranche", description: "Entre ton revenu imposable et tes parts : l'outil montre l'impôt tranche par tranche, ton taux moyen et ta tranche marginale. Barème 2026.",
    chapo: "Entre ton revenu net imposable et ton foyer. L'outil applique le barème 2026, sur les revenus de 2025.",
    champs: [nb("revenu", "Revenu net imposable du foyer", 30000, "e", "Il figure sur ton avis d'impôt, après l'abattement de 10 %."), { type: "choix", id: "foyer", nom: "Foyer", defaut: "seul", options: [["seul", "Seul"], ["couple", "Marié ou pacsé"], ["isole", "Parent qui vit seul"]] }, cur("enfants", "Enfants à charge", 0, 6, 1, 0, "")],
    sortie: (s) => `<div class="pile g8"><p class="txt">Impôt estimé, avant réductions et crédits</p><p class="geant resultat" ${s("net")}</p><p class="chapo" ${s("note")}</p></div><dl class="lignes"><div><dt>Taux moyen</dt><dd ${s("moyen")}</dd></div><div><dt>Tranche marginale</dt><dd ${s("tmi")}</dd></div><div><dt>Nombre de parts</dt><dd ${s("parts")}</dd></div></dl><div class="pile g8"><p class="marchet"><span>Tranche</span><span>Revenu concerné</span><span>Impôt</span></p><ul class="marches" ${s("marches", true)}</ul></div>`,
    explication: "1. Le revenu est divisé par le nombre de parts.\n2. Le barème s'applique à une part, tranche par tranche.\n3. Le résultat est multiplié par le nombre de parts.\n4. L'avantage lié aux enfants est plafonné à 1 807 € par demi-part.\n5. Une décote réduit les petites cotisations.\n\n| Tranche, par part | Taux |\n| --- | --- |\n| Jusqu'à 11 600 € | 0 % |\n| De 11 600 € à 29 579 € | 11 % |\n| De 29 579 € à 84 577 € | 30 % |\n| De 84 577 € à 181 917 € | 41 % |\n| Au-delà de 181 917 € | 45 % |\n\nLe budget 2027 prévoit de relever ces seuils de 2,2 %. L'outil changera après sa publication au Journal officiel. Le simulateur officiel se trouve sur impots.gouv.fr.",
    faqDe: "tranche-marginale", notions: ["tranche-marginale", "quotient-familial", "prelevement-a-la-source"], sources: "Service-public, BOFiP, calcul Limpide",
  },
  {
    slug: "budget-50-30-20", nom: "Budget 50/30/20", h1: "Calculateur de budget 50/30/20",
    resume: "Ton revenu en trois parts, comparé à tes dépenses.", exemple: ["400 €", "d'épargne par mois sur 2 000 €"],
    titre: "Calculateur de budget 50/30/20 gratuit", description: "Entre ton revenu net : l'outil le répartit entre besoins, envies et épargne, puis compare avec tes dépenses réelles. Sans compte à créer.",
    chapo: "Entre ton revenu net : l'outil le répartit en trois parts, puis compare avec tes dépenses.",
    champs: [nb("revenu", "Revenu net par mois, après impôt", 2000, "e"), nb("besoins", "Tes besoins actuels", 0, "e", "Loyer, courses, transport, factures, mensualités."), nb("envies", "Tes envies actuelles", 0, "e", "Sorties, loisirs, abonnements.")],
    sortie: (s) => `<div class="trio serre"><div class="pile g8"><p class="txt">Besoins, 50 %</p><p class="gros" ${s("besoins")}</p></div><div class="pile g8"><p class="txt">Envies, 30 %</p><p class="gros" ${s("envies")}</p></div><div class="pile g8"><p class="txt">Épargne, 20 %</p><p class="gros" ${s("epargne")}</p></div></div><div ${s("graphe", true)}</div><p class="chapo" ${s("an")}</p><p class="txt fort" ${s("bilan")}</p>`,
    explication: "La règle répartit le revenu qui arrive sur ton compte.\n\n- **50 % pour les besoins** : logement, courses, transport, assurances, crédits.\n- **30 % pour les envies** : sorties, vacances, abonnements.\n- **20 % pour l'épargne** : réserve, projets, remboursement anticipé.\n\nC'est un repère. Un loyer élevé ou des enfants déplacent les parts sans que ton budget soit mauvais.",
    apres: true, faqDe: "regle-50-30-20", notions: ["regle-50-30-20", "epargne-de-precaution", "frais-bancaires"], sources: "calcul Limpide",
  },
  {
    slug: "age-depart-retraite", nom: "Âge de départ à la retraite", h1: "Âge de départ à la retraite",
    resume: "Ton âge légal et tes trimestres requis.", exemple: ["64 ans", "pour une naissance à partir de 1969"],
    titre: "Âge de départ à la retraite selon ta naissance", description: "Entre ton mois et ton année de naissance : l'outil donne ton âge légal, tes trimestres requis et la date du taux plein automatique.",
    chapo: "Indique ton mois et ton année de naissance : l'âge légal et les trimestres requis s'affichent.",
    champs: [{ type: "liste", id: "mois", nom: "Mois de naissance", defaut: "6", options: MOIS.map((m, i) => [String(i + 1), m]) }, nb("annee", "Année de naissance", 1985, "")],
    sortie: (s) => `<div class="pile g8"><p class="txt">Âge légal de départ</p><p class="geant resultat" ${s("age")}</p><p class="chapo" ${s("date")}</p></div><div class="pile g8"><p class="txt">Trimestres requis pour le taux plein</p><p class="gros" ${s("trimestres")}</p><p class="txt" ${s("plein")}</p></div>`,
    explication: `Ces règles concernent le régime général, pour une retraite qui débute à partir du 1er septembre 2026. Elles tiennent compte de la suspension de la réforme de 2023.\n\n| Naissance | Âge légal | Trimestres |\n| --- | --- | --- |\n${GENERATIONS.map(([g, [a, m], t]) => `| ${g} | ${a} ans${m ? ` et ${m} mois` : ""} | ${t} |`).join("\n")}\n\nCarrière longue, handicap, fonction publique : d'autres règles existent. Pour estimer un montant, utilise le simulateur officiel sur info-retraite.fr.`,
    faqDe: "calcul-retraite", notions: ["calcul-retraite", "releve-de-carriere", "per"], mention: "Ces règles peuvent encore évoluer.", sources: "Service-public, l'Assurance retraite",
  },
  {
    slug: "acheter-ou-louer", nom: "Acheter ou louer", h1: "Acheter ou louer : ton point d'équilibre",
    resume: "Au bout de combien d'années l'achat rejoint la location.", exemple: ["14 ans", "la moyenne sur 32 villes en 2026"],
    titre: "Acheter ou louer : simulateur du point d'équilibre", description: "Prix, loyer, apport, taux : compare le patrimoine d'un acheteur et d'un locataire, année après année. Toutes les hypothèses sont modifiables.",
    chapo: "L'outil compare le patrimoine de deux personnes : l'une achète, l'autre loue et place la différence.",
    champs: [nb("prix", "Prix du logement", 220000, "e"), nb("loyer", "Loyer d'un logement équivalent, par mois", 850, "e"), nb("apport", "Apport", 30000, "e"), nb("taux", "Taux du crédit, assurance comprise", 3.7, "p"), cur("duree", "Durée du crédit", 10, 25, 1, 20, "a")],
    avances: [nb("frais", "Frais d'achat, en % du prix", 8, "p"), nb("charges", "Taxe foncière et entretien, en % du prix par an", 1.5, "p"), nb("evoPrix", "Évolution du prix par an", 1, "p"), nb("evoLoyer", "Évolution du loyer par an", 1.5, "p"), nb("rendement", "Rendement de l'épargne placée", 2, "p")],
    sortie: (s) => `<div class="pile g8"><p class="txt">L'achat rejoint la location au bout de</p><p class="geant resultat" ${s("croise")}</p><p class="chapo" ${s("phrase")}</p></div><div ${s("graphe", true)}</div><div class="legendes"><span class="li2">Patrimoine en achetant</span><span class="lv">Patrimoine en louant</span></div><dl class="lignes"><div><dt>Coût mensuel de l'achat</dt><dd ${s("mens")}</dd></div><div><dt>Après 10 ans, en achetant</dt><dd ${s("achat10")}</dd></div><div><dt>Après 10 ans, en louant</dt><dd ${s("location10")}</dd></div></dl>`,
    explication: "Les deux personnes partent avec le même apport et dépensent la même somme chaque mois.\n\n- **En achetant** : le patrimoine est la valeur du logement, moins le capital encore dû.\n- **En louant** : le patrimoine est l'apport placé, plus les économies de chaque mois.\n\n| Hypothèse | Ce qu'elle suppose |\n| --- | --- |\n| Prix et loyer | Une évolution régulière, ce qui n'arrive jamais |\n| Épargne | Le locataire place vraiment la différence |\n| Impôt sur les placements | Ignoré |\n| Frais de revente | Ignorés |\n\nTeste aussi un scénario où le prix stagne, ou baisse. Le résultat change beaucoup.",
    faqDe: "acheter-ou-louer", notions: ["acheter-ou-louer", "apport-personnel", "frais-de-notaire"], mention: "Le prix d'un logement peut baisser.", sources: "calcul Limpide",
  },
  {
    slug: "objectif-epargne", nom: "Objectif d'épargne", h1: "Objectif d'épargne : combien verser chaque mois ?",
    resume: "Le versement mensuel pour réunir une somme à une date.", exemple: ["184 €", "par mois pour 5 000 € en 24 mois"],
    titre: "Objectif d'épargne : combien mettre de côté par mois", description: "Vacances, voiture, apport : entre la somme et la date, l'outil calcule le versement mensuel et les intérêts. Gratuit, sans inscription.",
    chapo: "Un projet, une date : l'outil calcule la somme à mettre de côté chaque mois.",
    champs: [nb("but", "Somme à réunir", 5000, "e"), nb("deja", "Déjà de côté pour ce projet", 500, "e"), cur("mois", "Dans combien de mois ?", 3, 120, 1, 24, "m"), nb("taux", "Taux de ton livret", 1.7, "p", "Le Livret A rapporte 1,7 % depuis le 1er août 2026.")],
    sortie: (s) => `<div class="pile g8"><p class="txt">À mettre de côté</p><p class="geant resultat" ${s("versement")}</p><p class="chapo" ${s("phrase")}</p></div><div ${s("graphe", true)}</div><dl class="lignes legendees"><div><dt>Déjà de côté</dt><dd ${s("deja")}</dd></div><div><dt>Tes versements</dt><dd ${s("verse")}</dd></div><div><dt>Intérêts</dt><dd ${s("interets")}</dd></div></dl><dl class="lignes"><div><dt>Soit par semaine</dt><dd ${s("semaine")}</dd></div><div><dt>Somme à la fin</dt><dd ${s("final")}</dd></div></dl>`,
    explication: "Le calcul part de la somme visée, retire ce que tu as déjà et répartit le reste sur chaque mois.\n\n| Hypothèse | Ce qu'elle suppose |\n| --- | --- |\n| Versement | Le même chaque mois, en fin de mois |\n| Taux | Stable pendant toute la durée |\n| Impôt | Aucun, comme sur un Livret A |\n\nLe versement te paraît trop haut ? Trois réglages le font baisser : une date plus lointaine, une somme plus petite, un premier dépôt plus gros.",
    faq: [["Faut-il un livret par projet ?", "Un seul livret suffit. Note le montant prévu pour chaque projet dans un tableau, ou ouvre un LDDS en plus du Livret A."], ["Que faire si un mois est difficile ?", "Baisse le versement, puis relance le calcul avec la nouvelle somme déjà réunie. La date bouge un peu, le projet reste."], ["Un placement en Bourse va-t-il plus vite ?", "Pas sur une durée courte : sa valeur peut baisser juste avant la date. Pour moins de cinq ans, la somme doit rester disponible."]],
    notions: ["livret-a", "interets-composes", "epargne-de-precaution"], sources: "Banque de France, calcul Limpide",
  },
  {
    slug: "epargne-de-precaution", nom: "Épargne de précaution", h1: "Épargne de précaution : ton montant repère",
    resume: "Ta réserve pour les imprévus, selon ta situation.", exemple: ["4 000 €", "pour 2 000 € de revenus stables"],
    titre: "Calcul de l'épargne de précaution selon ta situation", description: "Revenus, enfants, logement, voiture : l'outil estime ta réserve entre 2 et 6 mois de revenus et le temps pour la construire.",
    chapo: "Le repère courant va de 2 à 6 mois de revenus. L'outil le situe selon ta vie.",
    champs: [nb("revenu", "Revenu net par mois", 2000, "e"), { type: "choix", id: "emploi", nom: "Tes revenus", defaut: "stable", options: [["stable", "Stables"], ["variable", "Variables"]] }, cur("enfants", "Enfants à charge", 0, 6, 1, 0, ""), { type: "choix", id: "logement", nom: "Logement", defaut: "locataire", options: [["locataire", "Locataire ou hébergé"], ["proprietaire", "Propriétaire"]] }, { type: "case", id: "voiture", nom: "Ta voiture est indispensable", defaut: false }, nb("deja", "Déjà de côté", 0, "e"), nb("versement", "Versement possible par mois", 100, "e")],
    sortie: (s) => `<div class="pile g8"><p class="txt">Ta réserve repère</p><p class="geant resultat" ${s("cible")}</p><p class="chapo" ${s("mois")}</p></div><dl class="lignes"><div><dt>Bas de la fourchette, 2 mois</dt><dd ${s("bas")}</dd></div><div><dt>Haut de la fourchette, 6 mois</dt><dd ${s("haut")}</dd></div><div><dt>Encore à réunir</dt><dd ${s("manque")}</dd></div><div><dt>Temps nécessaire</dt><dd ${s("delai")}</dd></div></dl>`,
    explication: "L'outil part de 2 mois de revenus, puis ajoute des mois selon ta situation.\n\n| Situation | Mois ajoutés |\n| --- | --- |\n| Revenus variables | 2 |\n| Au moins un enfant | 1 |\n| Propriétaire | 1 |\n| Voiture indispensable | 1 |\n\nLe total s'arrête à 6 mois. La fourchette de 2 à 6 mois vient des organismes d'information. L'échelle est un repère Limpide.",
    faqDe: "epargne-de-precaution", notions: ["epargne-de-precaution", "livret-a", "lep"], sources: "La finance pour tous, calcul Limpide",
  },
  {
    slug: "cout-decouvert", nom: "Coût d'un découvert", h1: "Coût d'un découvert : agios, commissions, crédit",
    resume: "Les agios et les commissions d'un passage à découvert.", exemple: ["17,97 €", "300 € pendant 15 jours, deux opérations"],
    titre: "Calcul des agios et du coût d'un découvert bancaire", description: "Montant, durée, taux : l'outil calcule les agios, ajoute les commissions d'intervention et compare avec un crédit renouvelable.",
    chapo: "Un découvert coûte deux choses : des intérêts et des commissions. L'outil les sépare.",
    champs: [nb("montant", "Montant du découvert", 300, "e"), cur("jours", "Durée, en jours", 1, 90, 1, 15, ""), nb("taux", "Taux du découvert", 16, "p", "Il figure sur ta convention de compte et sur tes relevés."), cur("operations", "Opérations facturées par la banque", 0, 20, 1, 2, "")],
    avances: [nb("tauxCredit", "Taux d'un crédit renouvelable", 21, "p", "Le plafond légal est de 23,60 % jusqu'à 3 000 €, fin 2026."), nb("mois", "Durée de remboursement, en mois", 6, "")],
    sortie: (s) => `<div class="pile g8"><p class="txt">Coût du découvert</p><p class="geant resultat" ${s("total")}</p><p class="chapo" ${s("phrase")}</p></div><div ${s("graphe", true)}</div><dl class="lignes legendees"><div><dt>Intérêts, ou agios</dt><dd ${s("agios")}</dd></div><div><dt>Commissions d'intervention</dt><dd ${s("commissions")}</dd></div></dl><dl class="lignes"><div><dt ${s("creditDetail")}</dt><dd ${s("credit")}</dd></div></dl>`,
    explication: "**Les agios** : montant × taux × nombre de jours, divisé par 365.\n\n**Les commissions** : 8 € au plus par opération, 80 € au plus par mois. Un client en situation fragile paie 4 € et 20 € au plus.\n\nDepuis le 20 novembre 2026, un découvert accordé suit les règles du crédit à la consommation. La banque vérifie ta solvabilité et n'applique plus de minimum forfaitaire d'agios sur ces nouveaux découverts.\n\nSur un petit découvert court, les commissions pèsent plus lourd que les intérêts.",
    faq: [["Comment éviter les commissions d'intervention ?", "Active une alerte de solde bas. Demande un découvert autorisé avant d'en avoir besoin : la commission vise surtout les opérations hors autorisation."], ["La banque peut-elle rembourser ces frais ?", "Elle n'y est pas obligée. Après un premier incident, demande un geste par écrit : beaucoup de conseillers l'accordent."], ["Que faire si le découvert revient chaque mois ?", "Contacte un point conseil budget. L'accompagnement est gratuit et confidentiel."]],
    notions: ["frais-bancaires", "credit-renouvelable", "fichage-bancaire"], sources: "ministère de l'Économie, Banque de France, calcul Limpide",
  },
  {
    slug: "remboursement-anticipe", nom: "Remboursement anticipé", h1: "Remboursement anticipé : ce que tu économises",
    resume: "Les intérêts évités, l'indemnité et le gain net.", exemple: ["15 186 €", "20 000 € remboursés sur un prêt à 3,5 %"],
    titre: "Remboursement anticipé d'un prêt immobilier : le calcul", description: "Intérêts économisés, indemnité maximum, durée ou mensualité réduite : calcule l'effet d'un remboursement anticipé sur ton prêt à taux fixe.",
    chapo: "Tu as reçu une somme et ton crédit court encore. L'outil compare les intérêts évités et l'indemnité.",
    champs: [nb("restant", "Capital restant dû", 150000, "e", "Il figure sur ton tableau d'amortissement."), nb("taux", "Taux du crédit, hors assurance", 3.5, "p"), cur("an", "Durée restante", 1, 25, 1, 18, "a"), nb("somme", "Somme à rembourser", 20000, "e"), { type: "choix", id: "reduire", nom: "Tu préfères réduire", defaut: "duree", options: [["duree", "La durée"], ["mensualite", "La mensualité"]] }, { type: "case", id: "indemnite", nom: "Ton contrat prévoit une indemnité", defaut: true }],
    avances: [nb("livret", "Taux net de ton épargne", 1.7, "p", "Pour comparer avec un placement disponible.")],
    sortie: (s) => `<div class="pile g8"><p class="txt">Gain net estimé</p><p class="geant resultat" ${s("net")}</p><p class="chapo" ${s("phrase")}</p></div><dl class="lignes"><div><dt>Intérêts évités</dt><dd ${s("economie")}</dd></div><div><dt>Indemnité maximum</dt><dd ${s("ira")}</dd></div><div><dt>Mensualité actuelle</dt><dd ${s("mens")}</dd></div><div><dt ${s("placeDetail")}</dt><dd ${s("place")}</dd></div></dl>`,
    explication: "L'indemnité est plafonnée par la loi. Elle ne dépasse ni six mois d'intérêts sur la somme remboursée, ni 3 % du capital restant dû.\n\nElle n'est pas due après un décès ou une perte d'emploi subie. Une vente liée à un changement de lieu de travail en dispense aussi.\n\n- La banque peut refuser un remboursement de moins de 10 % du montant de départ, sauf pour solder le prêt.\n- Réduire la durée fait gagner plus d'intérêts que réduire la mensualité.\n- L'assurance n'est pas comptée ici.\n\nGarde ta réserve pour les imprévus avant de rembourser : l'argent versé à la banque ne revient pas.",
    faq: [["Vaut-il mieux rembourser ou placer ?", "Compare le taux du crédit et le taux net de ton épargne. Un crédit à 1 % coûte moins que ce que rapporte un livret à 1,7 %."], ["L'indemnité se négocie-t-elle ?", "Oui, surtout à la signature du prêt. Certains contrats la suppriment, parfois après quelques années."], ["Peut-on rembourser plusieurs fois ?", "Oui, si chaque versement respecte le minimum prévu au contrat."]],
    notions: ["capacite-emprunt", "taux-directeurs", "epargne-de-precaution"], sources: "Service-public, ministère de l'Économie, calcul Limpide",
  },
  {
    slug: "donation-succession", nom: "Donation et succession", h1: "Donation et succession : les droits à payer",
    resume: "L'abattement, la part imposable et les droits.", exemple: ["8 194 €", "pour 150 000 € transmis à un enfant"],
    titre: "Calcul des droits de donation et de succession 2026", description: "Lien de parenté, montant, dons déjà faits : l'outil applique l'abattement et le barème de 2026, tranche par tranche. Gratuit et sans compte.",
    chapo: "Choisis le lien de parenté et le montant reçu. L'outil applique l'abattement, puis le barème.",
    champs: [{ type: "choix", id: "mode", nom: "Il s'agit d'une", defaut: "donation", options: [["donation", "Donation"], ["succession", "Succession"]] }, { type: "liste", id: "lien", nom: "La personne qui reçoit est", defaut: "1", options: Object.entries(LIENS).map(([k, [n]]) => [k, n]) }, nb("montant", "Montant reçu par cette personne", 150000, "e"), nb("deja", "Déjà donné par la même personne depuis 15 ans", 0, "e"), { type: "case", id: "argent", nom: "Don d'argent familial, en plus de l'abattement", defaut: false }, { type: "case", id: "handicap", nom: "La personne qui reçoit est en situation de handicap", defaut: false }],
    sortie: (s) => `<div class="pile g8"><p class="txt">Droits estimés</p><p class="geant resultat" ${s("droits")}</p><p class="chapo" ${s("phrase")}</p></div><dl class="lignes"><div><dt>Part sans impôt</dt><dd ${s("abattement")}</dd></div><div><dt>Part imposable</dt><dd ${s("imposable")}</dd></div><div><dt>Reste après les droits</dt><dd ${s("net")}</dd></div></dl><div class="pile g8"><p class="marchet"><span>Tranche</span><span>Montant concerné</span><span>Droits</span></p><ul class="marches" ${s("marches", true)}</ul></div>`,
    explication: "Le calcul suit trois étapes : l'abattement, le barème, puis le total.\n\n| Lien | Abattement en donation | Abattement en succession |\n| --- | --- | --- |\n| Enfant, père ou mère | 100 000 € | 100 000 € |\n| Petit-enfant | 31 865 € | 1 594 € |\n| Époux ou partenaire de PACS | 80 724 € | Exonéré |\n| Frère ou sœur | 15 932 € | 15 932 € |\n| Neveu ou nièce | 7 967 € | 7 967 € |\n\n- Un abattement se reconstitue après 15 ans.\n- Le don d'argent familial, 31 865 €, demande un donateur de moins de 80 ans et un receveur majeur.\n- Un handicap ajoute 159 325 € d'abattement, sous conditions.\n- L'assurance vie suit ses propres règles.\n\nLes cas particuliers sont nombreux : démembrement, entreprise, frère ou sœur vivant sous le même toit. Un notaire fait le calcul définitif.",
    faq: [["Un concubin paie-t-il des droits ?", "Oui, à 60 % après un abattement de 1 594 €. Le PACS ou le mariage change tout, avec un testament pour le PACS."], ["Qui paie les droits de donation ?", "La personne qui reçoit. Le donateur peut les payer à sa place, sans que cela compte comme un nouveau don."], ["Quand déclarer une succession ?", "Dans les 6 mois après le décès en France, dans les 12 mois après un décès à l'étranger."]],
    notions: ["succession", "donation", "assurance-vie"], mention: "Le budget 2027 peut modifier ces montants.", sources: "Service-public, Code général des impôts, calcul Limpide",
  },
  {
    slug: "flat-tax-ou-bareme", nom: "Flat tax ou barème", h1: "Flat tax ou barème : le calcul des deux côtés",
    resume: "L'impôt sur tes placements, calculé des deux façons.", exemple: ["252 €", "au barème, au lieu de 314 € de flat tax"],
    titre: "Flat tax ou barème : comparer les deux impôts en 2026", description: "Dividendes, intérêts, plus-values : compare la flat tax de 31,4 % et le barème de l'impôt selon ta tranche. Calcul gratuit, sans inscription.",
    chapo: "Entre tes revenus de placement de l'année et ta tranche. Les deux impôts s'affichent côte à côte.",
    champs: [nb("dividendes", "Dividendes d'actions", 1000, "e"), nb("interets", "Intérêts imposables", 0, "e", "Hors Livret A, LDDS et LEP."), nb("plusvalues", "Plus-values sur un compte-titres", 0, "e"), { type: "liste", id: "tmi", nom: "Ta tranche marginale", defaut: "11", options: TMI }],
    sortie: (s) => `<div class="pile g8"><p class="txt">Le montant le plus bas</p><p class="geant resultat" ${s("choix")}</p><p class="chapo" ${s("phrase")}</p></div><div class="pile g12" ${s("graphe", true)}</div><dl class="lignes"><div><dt>Avec la flat tax</dt><dd ${s("forfait")}</dd></div><div><dt>Avec le barème</dt><dd ${s("bareme")}</dd></div><div><dt>Impôt en moins l'année suivante, au barème</dt><dd ${s("csg")}</dd></div></dl>`,
    explication: "**Flat tax** : 12,8 % d'impôt et 18,6 % de prélèvements sociaux, soit 31,4 %.\n\n**Barème** : ta tranche s'applique après un abattement de 40 % sur les dividendes. Les prélèvements sociaux de 18,6 % restent dus.\n\n- Au barème, une partie de la CSG se déduit de tes revenus : 6,8 points. L'effet arrive l'année suivante.\n- L'option vaut pour tous tes revenus de placement de l'année.\n- Si ces revenus te font changer de tranche, l'écart réel diffère.\n\nLe service en ligne des impôts teste aussi les deux options avant la signature de ta déclaration.",
    faqDe: "flat-tax", notions: ["flat-tax", "dividendes", "compte-titres"], sources: "Service-public, BOFiP, calcul Limpide",
  },
  {
    slug: "versement-per", nom: "Versement sur un PER", h1: "Versement sur un PER : l'impôt à l'entrée et à la sortie",
    resume: "L'impôt en moins aujourd'hui, celui de la sortie.", exemple: ["600 €", "d'impôt en moins pour 2 000 € versés"],
    titre: "Simulateur PER : impôt économisé et impôt à la sortie", description: "Versement, tranche actuelle, tranche à la retraite : calcule l'impôt en moins cette année, ton plafond et l'impôt payé à la sortie du PER.",
    chapo: "Un PER réduit l'impôt aujourd'hui et le reporte à la retraite. L'outil montre les deux moments.",
    champs: [nb("versement", "Versement prévu", 2000, "e"), nb("revenu", "Revenus professionnels de l'an dernier", 35000, "e", "Nets de frais professionnels. Ils servent à estimer ton plafond."), { type: "liste", id: "tmi", nom: "Ta tranche aujourd'hui", defaut: "30", options: TMI }, { type: "liste", id: "tmiRetraite", nom: "Ta tranche à la retraite, estimée", defaut: "11", options: TMI }, cur("an", "Années avant la retraite", 1, 40, 1, 20, "a"), cur("rendement", "Rendement par an", 0, 8, 0.5, 3, "p")],
    sortie: (s) => `<div class="pile g8"><p class="txt">Impôt en moins cette année</p><p class="geant resultat" ${s("economie")}</p><p class="chapo" ${s("effort")}</p></div><dl class="lignes"><div><dt>Plafond estimé</dt><dd ${s("plafond")}</dd></div><div><dt>Part déduite</dt><dd ${s("deduit")}</dd></div><div><dt>Valeur à la retraite</dt><dd ${s("final")}</dd></div><div><dt>Impôt à la sortie en capital</dt><dd ${s("impotSortie")}</dd></div><div><dt>Reste après impôt</dt><dd ${s("net")}</dd></div><div><dt>Reste sans avoir déduit</dt><dd ${s("sans")}</dd></div><div><dt>Effet de la déduction sur l'impôt</dt><dd ${s("avantage")}</dd></div></dl>`,
    explication: "À l'entrée, la somme déduite baisse ton revenu imposable. À la sortie en capital, elle s'ajoute à tes revenus. Les gains supportent la flat tax de 31,4 %.\n\n- Le plafond vaut 10 % des revenus professionnels de l'an dernier, entre 4 710 € et 37 680 €.\n- La part inutilisée se reporte. Ton avis d'impôt donne le montant exact.\n- Un versement non déduit sort sans impôt : seuls les gains sont taxés.\n\nL'avantage vient de l'écart entre tes deux tranches. Avec la même tranche aux deux moments, l'impôt est seulement décalé dans le temps.\n\nLes frais du contrat ne sont pas comptés. L'argent reste bloqué, sauf cas prévus par la loi.",
    faqDe: "per", notions: ["per", "tranche-marginale", "calcul-retraite"], mention: "Rendement non garanti. Un placement peut perdre de la valeur.", sources: "Service-public, BOFiP, calcul Limpide",
  },
  {
    slug: "patrimoine-net", nom: "Patrimoine net", h1: "Patrimoine net : ce que tu possèdes, moins tes dettes",
    resume: "Une photo de ton patrimoine en deux minutes.", exemple: ["18 000 €", "21 000 € de biens, 3 000 € de dettes"],
    titre: "Calcul du patrimoine net : ce que tu possèdes vraiment", description: "Comptes, placements, logement, crédits : additionne, soustrais et vois ta répartition. Les montants restent dans ton navigateur.",
    chapo: "Additionne ce que tu possèdes, retire ce que tu dois. Les montants restent dans ton navigateur.",
    champs: [nb("comptes", "Comptes et livrets", 8000, "e"), nb("assurance", "Assurance vie, PER, épargne salariale", 5000, "e"), nb("bourse", "PEA, compte-titres, cryptomonnaies", 2000, "e"), nb("logement", "Logement, à sa valeur actuelle", 0, "e"), nb("biens", "Voiture et autres biens", 6000, "e"), nb("creditLogement", "Capital restant dû du crédit immobilier", 0, "e"), nb("autresCredits", "Autres crédits et dettes", 3000, "e")],
    sortie: (s) => `<div class="pile g8"><p class="txt">Ton patrimoine net</p><p class="geant resultat" ${s("net")}</p><p class="chapo" ${s("phrase")}</p></div><div ${s("graphe", true)}</div><dl class="lignes legendees"><div><dt>Disponible tout de suite</dt><dd ${s("disponible")}</dd></div><div><dt>Placements</dt><dd ${s("places")}</dd></div><div><dt>Logement et biens</dt><dd ${s("reel")}</dd></div></dl><dl class="lignes"><div><dt>Total avant dettes</dt><dd ${s("brut")}</dd></div><div><dt>Part disponible tout de suite</dt><dd ${s("part")}</dd></div></dl>`,
    explication: "Le patrimoine net répond à une question simple : que resterait-il si tu vendais tout et remboursais tout ?\n\n1. Note la valeur actuelle de chaque bien, sans l'arrondir vers le haut.\n2. Pour une voiture, regarde le prix d'occasion.\n3. Pour un crédit, prends le capital restant dû.\n4. Refais le calcul une fois par an, à la même date.\n\nLe chiffre d'une seule année dit peu de choses. Son évolution montre si tu avances.",
    faq: [["Un patrimoine négatif est-il grave ?", "Pas toujours. Un étudiant avec un prêt ou un jeune propriétaire peut avoir plus de dettes que de biens."], ["Faut-il compter sa résidence principale ?", "Oui, pour le total. Regarde aussi la part disponible : un logement ne paie pas une panne de voiture."], ["À quelle fréquence refaire ce calcul ?", "Une fois par an suffit. Choisis une date facile à retenir, comme le 1er janvier."]],
    notions: ["epargne-de-precaution", "diversification", "independance-financiere"], sources: "calcul Limpide",
  },
  {
    slug: "comparer-deux-offres", nom: "Comparer deux offres", h1: "Comparer deux offres : l'effet des frais",
    resume: "Deux contrats, le même rendement, deux totaux.", exemple: ["2 135 €", "d'écart en 15 ans entre deux grilles de frais"],
    titre: "Comparateur de frais : deux offres d'épargne face à face", description: "Entre les frais de deux contrats d'épargne et compare les montants à la fin, à rendement égal. Aucune marque, aucun classement, aucun lien payé.",
    chapo: "Recopie les frais de deux contrats. L'outil montre l'écart à la fin, avec le même rendement.",
    champs: [nb("cap", "Versement de départ", 5000, "e"), nb("ver", "Versement chaque mois", 100, "e"), cur("an", "Durée", 1, 30, 1, 15, "a"), cur("rendement", "Rendement par an, avant frais", 0, 8, 0.5, 4, "p"), nb("entreeA", "Offre A : frais sur versement", 3, "p"), nb("gestionA", "Offre A : frais de gestion par an", 1, "p"), nb("fixeA", "Offre A : frais fixes par an", 0, "e"), nb("entreeB", "Offre B : frais sur versement", 0, "p"), nb("gestionB", "Offre B : frais de gestion par an", 0.6, "p"), nb("fixeB", "Offre B : frais fixes par an", 0, "e")],
    sortie: (s) => `<div class="pile g8"><p class="txt">Écart à la fin</p><p class="geant resultat" ${s("ecart")}</p><p class="chapo" ${s("phrase")}</p></div><div ${s("graphe", true)}</div><div class="legendes"><span class="lv">Offre A</span><span class="li2">Offre B</span></div><dl class="lignes"><div><dt>Total avec l'offre A</dt><dd ${s("totalA")}</dd></div><div><dt>Total avec l'offre B</dt><dd ${s("totalB")}</dd></div><div><dt>Coût des frais, offre A</dt><dd ${s("fraisA")}</dd></div><div><dt>Coût des frais, offre B</dt><dd ${s("fraisB")}</dd></div></dl>`,
    explication: "Les deux offres reçoivent le même argent et le même rendement avant frais. L'écart vient donc des frais.\n\n- **Frais sur versement** : prélevés à chaque dépôt.\n- **Frais de gestion** : prélevés chaque année sur la totalité du contrat.\n- **Frais fixes** : abonnement, tenue de compte, droits de garde.\n\nTu trouves ces chiffres dans le document d'information clé et dans la brochure tarifaire.\n\nLimpide ne cite aucune marque et ne touche aucune commission. Pour les tarifs des comptes courants, l'État propose un comparateur gratuit : tarifs-bancaires.gouv.fr.",
    faq: [["Des frais plus bas suffisent-ils pour choisir ?", "Non. Regarde aussi les supports proposés, le service et la solidité de l'établissement."], ["Où trouver tous les frais ?", "Dans le document d'information clé, remis avant la signature, et dans les conditions générales."], ["Les frais se négocient-ils ?", "Souvent, pour les frais sur versement. Demande par écrit avant de verser."]],
    notions: ["assurance-vie", "etf", "frais-bancaires"], mention: "Rendement non garanti.", sources: "calcul Limpide",
  },
];

const fmt = (x, u) => (u === "e" ? `${x} €` : u === "p" ? `${String(x).replace(".", ",")} %` : u === "a" ? `${x} ${x > 1 ? "ans" : "an"}` : u === "m" ? `${x} mois` : String(x));
const brut = (x) => String(x).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, (m, _, i, s) => (s.includes(",") && i > s.indexOf(",") ? "" : " "));
function champ(c, outil) {
  const id = `c-${c.id}`, aide = c.aide ? `<span class="pt" id="${id}-aide">${T(c.aide)}</span>` : "", decrit = c.aide ? ` aria-describedby="${id}-aide"` : "";
  if (c.type === "curseur") return `<label class="pile g4" for="${id}"><span class="entre serree"><span class="demi">${T(c.nom)}</span><output class="t4 uni" for="${id}" data-valeur="${c.unite}">${T(fmt(c.defaut, c.unite))}</output></span><input id="${id}" name="${c.id}" class="curseur" type="range" min="${c.min}" max="${c.max}" step="${c.pas}" value="${c.defaut}"></label>`;
  if (c.type === "nombre") return `<label class="pile g4" for="${id}"><span class="demi">${T(c.nom)}</span><span class="unite" data-u="${{ e: "€", p: "%" }[c.unite] ?? ""}"><input id="${id}" name="${c.id}" class="ch" type="text" inputmode="decimal" autocomplete="off" maxlength="12" value="${c.unite === "" ? c.defaut : T(brut(c.defaut))}" data-nombre${decrit}></span>${aide}</label>`;
  if (c.type === "choix") return `<fieldset class="nu pile g8"><legend class="demi">${T(c.nom)}</legend><div class="rang g8">${c.options.map(([v, n]) => `<label class="puce"><input type="radio" name="${c.id}" value="${v}"${v === c.defaut ? " checked" : ""}><span>${T(n)}</span></label>`).join("")}</div></fieldset>`;
  if (c.type === "liste") return `<label class="pile g4" for="${id}"><span class="demi">${T(c.nom)}</span><select id="${id}" name="${c.id}" class="ch">${c.options.map(([v, n, t]) => `<option value="${v}"${t !== undefined ? ` data-taux="${t}"` : ""}${v === c.defaut ? " selected" : ""}>${T(n)}</option>`).join("")}</select></label>`;
  if (c.type === "case") return `<label class="accord"><input type="checkbox" name="${c.id}" value="1"${c.defaut ? " checked" : ""}><span>${T(c.nom)}</span></label>`;
  throw new Error(`${outil} : type de champ inconnu`);
}
// Valeurs de départ, lues comme le fera le navigateur.
export function valeursDepart(o) {
  const x = {};
  for (const c of [...o.champs, ...(o.avances ?? [])]) {
    if (c.type === "liste" && c.options[0].length === 3) x[c.id] = c.options.find(([v]) => v === c.defaut)[2];
    else x[c.id] = c.type === "liste" ? Number(c.defaut) : c.defaut;
  }
  return x;
}

const blocCalcul = (o, s) => `<div class="boite duo13 debut-grille" data-outil="${o.slug}"><form class="pile g24" autocomplete="off">${o.champs.map((c) => champ(c, o.slug)).join("\n")}${o.avances ? `<details class="avances"><summary class="lien">Changer les hypothèses</summary><div class="pile g16">${o.avances.map((c) => champ(c, o.slug)).join("\n")}</div></details>` : ""}<noscript><p class="pt">${T("Le recalcul demande JavaScript. Le résultat affiché correspond à l'exemple.")}</p></noscript></form>
<div class="pile g24"><div class="pile g24" role="status" aria-live="polite">${o.sortie(s)}</div>
<div class="rang" data-boutons hidden><button type="button" class="bt pe" data-lien>Copier le lien du calcul</button>COMPARER<button type="button" class="bt li pe" data-remise>Remettre à zéro</button></div><p class="pt" data-info hidden></p></div></div>`;
const lecteur = (o) => { const r = calculs[o.slug](valeursDepart(o)); return (cle, html) => { const t = html ? r.html?.[cle] : r.texte[cle]; if (t === undefined) throw new Error(`${o.slug} : sortie « ${cle} » absente`); return `data-${html ? "h" : "t"}="${cle}">${html ? t : T(t)}`; }; };

export function outil(o) {
  const url = `/outils/${o.slug}/`, s = lecteur(o), adresse = `${site.url}/integrer/${o.slug}/`;
  return {
    url, actif: "outils", scripts: ["outils"], partageTexte: o.h1, partageCle: `outil-${o.slug}`,
    ariane: [["/outils/", "Outils"], o.nom], titre: o.titre, titreCourt: o.h1, description: o.description,
    donnees: [{ "@type": "WebApplication", name: o.h1, url: `${site.url}${url}`, description: o.description, applicationCategory: "FinanceApplication", operatingSystem: "Tout navigateur", inLanguage: "fr", isAccessibleForFree: true, offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" } }],
    corps: `<section class="sec tetp"><div class="cad pile g32"><div class="pile g16">${fil([["/", "Accueil"], ["/outils/", "Outils"], o.nom])}<h1 class="t1b">${T(o.h1)}</h1><p class="chapo">${T(o.chapo)}</p></div>
${blocCalcul(o, s).replace("COMPARER", '<button type="button" class="bt li pe" data-comparer>Comparer deux scénarios</button>')}
<div class="pile g16 scenarios" data-scenarios tabindex="-1" hidden><h2 class="t3">Deux scénarios</h2><p class="txt">${T("Le premier est figé. Change un réglage : le second se met à jour, avec les réglages qui diffèrent.")}</p><div class="tab" tabindex="0" role="region" aria-label="Comparaison des deux scénarios"></div></div></div></section>
<section class="sec0"><div class="cad duo13 debut-grille"><h2 class="t2">Comment lire le calcul</h2><div class="corps">${md(o.explication)}</div></div></section>
${o.apres ? modele() : ""}
<section class="sec pan"><div class="cad duo31">${faq(o.faq ?? parSlug[o.faqDe].faq)}<div class="pile g24"><h2 class="t3">Autour de ce calcul</h2><div class="rg">${o.notions.map((k) => ligneLien(parSlug[k].url, parSlug[k].nom, `${parSlug[k].chiffres[0][0]} · ${parSlug[k].chiffres[0][1]}`)).join("")}</div></div></div></section>
<section class="pied-page"><div class="cad pile g24">${actions({ url, titre: o.h1, imprimer: false })}
<details class="avances sans-impression"><summary class="lien">Afficher cet outil sur ton site</summary><div class="pile g12 m640"><p class="txt">${T("Colle ce code dans ta page. L'outil est gratuit, sans traceur, avec un lien vers Limpide.")}</p><label class="vh" for="code-integration">Code à copier</label><textarea id="code-integration" class="ch code" rows="4" readonly data-code>${echapper(`<iframe src="${adresse}" title="${o.h1.replace(/"/g, "")}" width="100%" height="900" loading="lazy"></iframe>`)}</textarea><button type="button" class="bt pe debut" data-copier-code>Copier le code</button></div></details>
${o.mention ? `<p class="pt">${T(o.mention)}</p>` : ""}${sources(o.sources, "décembre 2026")}</div></section>`,
  };
}

// Version à intégrer sur un autre site : le calcul seul, sans menu ni pied de page, hors des moteurs de recherche.
export function outilIntegre(o) {
  return {
    url: `/integrer/${o.slug}/`, indexer: false, nu: true, scripts: ["outils"], titre: `${o.nom} : outil à intégrer`, titreCourt: o.h1,
    description: `Version à intégrer de l'outil « ${o.nom} » de Limpide Finance, sans traceur.`,
    corps: `<section class="tetp"><div class="cad pile g24"><h1 class="t3">${T(o.h1)}</h1>${blocCalcul(o, lecteur(o)).replace("COMPARER", "")}
<p class="pt">${T(`${o.mention ? `${o.mention} ` : ""}${site.mention}`)} <a class="lien" href="${site.url}/outils/${o.slug}/" target="_blank" rel="noopener">${T("Ouvrir l'outil complet sur Limpide Finance")}</a></p></div></section>`,
  };
}

const modele = () => `<section class="sec0" id="modele"><div class="cad duo"><div class="pile g16"><h2 class="t2">${T("Un modèle de budget à emporter")}</h2><p class="chapo">${T("Un tableur prérempli avec la règle 50/30/20. Il s'ouvre dans Excel, Google Sheets et LibreOffice.")}</p></div><div class="pile g16"><a class="bt debut" href="/assets/modeles/budget-50-30-20-limpide.xlsx" download>${T("Télécharger le modèle")}</a><p class="pt">${T("Fichier .xlsx, sans macro, sans inscription.")}</p></div></div></section>`;

const GROUPES = [
  ["Épargner", ["interets-composes", "objectif-epargne", "epargne-de-precaution", "patrimoine-net", "comparer-deux-offres"]],
  ["Gérer le mois", ["budget-50-30-20", "cout-decouvert"]],
  ["Se loger et emprunter", ["mensualite", "capacite-emprunt", "frais-de-notaire", "acheter-ou-louer", "remboursement-anticipe"]],
  ["Impôts et famille", ["impot-revenu", "flat-tax-ou-bareme", "donation-succession"]],
  ["Préparer sa retraite", ["age-depart-retraite", "versement-per"]],
];
if (GROUPES.flatMap(([, l]) => l).sort().join() !== OUTILS.map((o) => o.slug).sort().join()) throw new Error("Page Outils : un outil manque dans les groupes");

export function pageOutils() {
  const r = interets({ cap: 0, ver: 100, tx: 5, an: 30, inf: 2 });
  const ligne = (o) => `<a href="/outils/${o.slug}/" class="rangee milieu"><span class="pile g8"><span class="t3">${T(o.nom)}</span><span class="txt">${T(o.resume)}</span></span><span class="pile g4"><span class="gros petit">${T(o.exemple[0])}</span><span class="pt">${T(o.exemple[1])}</span></span></a>`;
  return {
    url: "/outils/", actif: "outils", ariane: ["Outils"],
    titre: "Simulateurs gratuits : épargne, crédit, impôt, retraite",
    description: `Mensualité, impôt, succession, PER, frais de notaire, budget, retraite : ${OUTILS.length} outils gratuits, sans compte ni donnée envoyée.`,
    corps: `${tetePage(["Outils"], "Tes chiffres, ton calcul", `${OUTILS.length} outils gratuits, sans compte. Tout se calcule dans ton navigateur : aucun montant ne part ailleurs.`, `<nav class="rang g8" aria-label="Thèmes des outils">${GROUPES.map(([g]) => `<a class="fi lienfi" href="#${slug(g)}">${T(g)}</a>`).join("")}</nav>`)}
<section class="sec0"><div class="cad"><a href="/outils/interets-composes/" class="boite duo fin"><div class="pile g24"><h2 class="t2">Intérêts composés</h2><p class="chapo">${T("Ce que deviennent 100 € par mois, avec l'inflation affichée à côté.")}</p><p class="geant">${T("81 500 €")}</p><p class="txt">${T("après 30 ans à 5 % par an, dont 36 000 € versés")}</p><span class="bt or debut">Ouvrir le simulateur</span></div><div class="graphe-haut" role="img" aria-label="${T("Le capital monte de 1 230 € la première année à 81 500 € la trentième")}">${histogramme(r.annees)}</div></a></div></section>
${GROUPES.map(([g, l]) => `<section class="sec0" id="${slug(g)}"><div class="cad duo13 debut-grille"><h2 class="t2">${T(g)}</h2><div class="rg">${l.map((k) => ligne(OUTILS.find((o) => o.slug === k))).join("")}</div></div></section>`).join("\n")}
${modele()}`,
  };
}
