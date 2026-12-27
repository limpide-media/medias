// Page Outils et un gabarit commun aux huit calculateurs.
import { T, md, fil, tetePage, faq, ligneLien, actions, sources } from "../composants.mjs";
import { parSlug } from "../donnees.mjs";
import { outils as calculs, GENERATIONS, histogramme, interets } from "../../src/assets/js/calculs.js";
import { DEPARTEMENTS } from "../../contenus/departements.mjs";
import * as site from "../site.mjs";

const MOIS = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];
// Champs : curseur (avec valeur affichée), nombre (saisie libre), choix (liste ou boutons), case.
const cur = (id, nom, min, max, pas, defaut, unite) => ({ type: "curseur", id, nom, min, max, pas, defaut, unite });
const nb = (id, nom, defaut, unite, aide = "") => ({ type: "nombre", id, nom, defaut, unite, aide });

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
];

const fmt = (x, u) => (u === "e" ? `${x} €` : u === "p" ? `${String(x).replace(".", ",")} %` : u === "a" ? `${x} ${x > 1 ? "ans" : "an"}` : String(x));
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

export function outil(o) {
  const r = calculs[o.slug](valeursDepart(o)), url = `/outils/${o.slug}/`;
  const s = (cle, html) => { const t = html ? r.html?.[cle] : r.texte[cle]; if (t === undefined) throw new Error(`${o.slug} : sortie « ${cle} » absente`); return `data-${html ? "h" : "t"}="${cle}">${html ? t : T(t)}`; };
  return {
    url, actif: "outils", scripts: ["outils"], partageTexte: o.h1, partageCle: `outil-${o.slug}`,
    ariane: [["/outils/", "Outils"], o.nom], titre: o.titre, titreCourt: o.h1, description: o.description,
    donnees: [{ "@type": "WebApplication", name: o.h1, url: `${site.url}${url}`, description: o.description, applicationCategory: "FinanceApplication", operatingSystem: "Tout navigateur", inLanguage: "fr", isAccessibleForFree: true, offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" } }],
    corps: `<section class="sec tetp"><div class="cad pile g32"><div class="pile g16">${fil([["/", "Accueil"], ["/outils/", "Outils"], o.nom])}<h1 class="t1b">${T(o.h1)}</h1><p class="chapo">${T(o.chapo)}</p></div>
<div class="boite duo13 debut-grille" data-outil="${o.slug}"><form class="pile g24" autocomplete="off">${o.champs.map((c) => champ(c, o.slug)).join("\n")}${o.avances ? `<details class="avances"><summary class="lien">Changer les hypothèses</summary><div class="pile g16">${o.avances.map((c) => champ(c, o.slug)).join("\n")}</div></details>` : ""}<noscript><p class="pt">${T("Le recalcul demande JavaScript. Le résultat affiché correspond à l'exemple.")}</p></noscript></form>
<div class="pile g24"><div class="pile g24" role="status" aria-live="polite">${o.sortie(s)}</div>
<div class="rang" data-boutons hidden><button type="button" class="bt pe" data-lien>Copier le lien du calcul</button><button type="button" class="bt li pe" data-remise>Remettre à zéro</button></div><p class="pt" data-info hidden></p></div></div></div></section>
<section class="sec0"><div class="cad duo13 debut-grille"><h2 class="t2">Comment lire le calcul</h2><div class="corps">${md(o.explication)}</div></div></section>
${o.apres ? modele() : ""}
<section class="sec pan"><div class="cad duo31">${faq(parSlug[o.faqDe].faq)}<div class="pile g24"><h2 class="t3">Autour de ce calcul</h2><div class="rg">${o.notions.map((k) => ligneLien(parSlug[k].url, parSlug[k].nom, `${parSlug[k].chiffres[0][0]} · ${parSlug[k].chiffres[0][1]}`)).join("")}</div></div></div></section>
<section class="pied-page"><div class="cad pile g24">${actions({ url, titre: o.h1, imprimer: false })}${o.mention ? `<p class="pt">${T(o.mention)}</p>` : ""}${sources(o.sources, "décembre 2026")}</div></section>`,
  };
}

const modele = () => `<section class="sec0" id="modele"><div class="cad duo"><div class="pile g16"><h2 class="t2">${T("Un modèle de budget à emporter")}</h2><p class="chapo">${T("Un tableur prérempli avec la règle 50/30/20. Il s'ouvre dans Excel, Google Sheets et LibreOffice.")}</p></div><div class="pile g16"><a class="bt debut" href="/assets/modeles/budget-50-30-20-limpide.xlsx" download>${T("Télécharger le modèle")}</a><p class="pt">${T("Fichier .xlsx, sans macro, sans inscription.")}</p></div></div></section>`;

export function pageOutils() {
  const r = interets({ cap: 0, ver: 100, tx: 5, an: 30, inf: 2 });
  return {
    url: "/outils/", actif: "outils", ariane: ["Outils"],
    titre: "Simulateurs gratuits : épargne, crédit, impôt, retraite",
    description: "Intérêts composés, mensualité, capacité d'emprunt, impôt, frais de notaire, budget, retraite : des outils gratuits, sans compte ni donnée envoyée.",
    corps: `${tetePage(["Outils"], "Tes chiffres, ton calcul", `${OUTILS.length} outils gratuits, sans compte. Tout se calcule dans ton navigateur : aucun montant ne part ailleurs.`)}
<section class="sec0"><div class="cad"><a href="/outils/interets-composes/" class="boite duo fin"><div class="pile g24"><h2 class="t2">Intérêts composés</h2><p class="chapo">${T("Ce que deviennent 100 € par mois, avec l'inflation affichée à côté.")}</p><p class="geant">${T("81 500 €")}</p><p class="txt">${T("après 30 ans à 5 % par an, dont 36 000 € versés")}</p><span class="bt or debut">Ouvrir le simulateur</span></div><div class="graphe-haut" role="img" aria-label="${T("Le capital monte de 1 230 € la première année à 81 500 € la trentième")}">${histogramme(r.annees)}</div></a></div></section>
<section class="sec0"><div class="cad"><div class="rg">${OUTILS.slice(1).map((o) => `<a href="/outils/${o.slug}/" class="rangee milieu"><span class="pile g8"><span class="t3">${T(o.nom)}</span><span class="txt">${T(o.resume)}</span></span><span class="pile g4"><span class="gros">${T(o.exemple[0])}</span><span class="pt">${T(o.exemple[1])}</span></span></a>`).join("")}</div></div></section>
${modele()}`,
  };
}
