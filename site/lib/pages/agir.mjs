// Pages pour agir : guides de vie, lettres types, listes à cocher, vérification d'une offre, aide, alertes, bilan, changements du mois.
import { T, md, fil, tetePage, faq, bandeLettre, ligneLien, actions, sources, listeACocher, objet, chiffres3, faqLd, impressionTete } from "../composants.mjs";
import { parSlug } from "../donnees.mjs";
import { OUTILS } from "./outils.mjs";
import { guides } from "../../contenus/guides.mjs";
import { lettresTypes } from "../../contenus/lettres-types.mjs";
import { listes, questionsOffre } from "../../contenus/listes.mjs";
import { situations, urgence, verifie as aideVerifiee } from "../../contenus/aide.mjs";
import { alertes } from "../../contenus/alertes.mjs";
import { questionsBilan } from "../../contenus/bilan.mjs";
import { mois as changements } from "../../contenus/changements.mjs";
import { dateLongue } from "../dates.mjs";
import { slug as ancre } from "../texte.mjs";
import * as site from "../site.mjs";

const GUIDES = ["/guides/", "Guides"];
const notionLigne = (s) => { const n = parSlug[s]; if (!n) throw new Error(`notion inconnue « ${s} »`); return ligneLien(n.url, n.nom, `${n.chiffres[0][0]} · ${n.chiffres[0][1]}`); };
const outilLigne = (s) => { const o = OUTILS.find((x) => x.slug === s); if (!o) throw new Error(`outil inconnu « ${s} »`); return ligneLien(`/outils/${o.slug}/`, `Outil : ${o.nom}`, o.resume); };
const liens = (l) => (l.length ? `<div class="rang g8 sans-impression">${l.map(([u, t]) => `<a class="fi lienfi" href="${u}">${T(t)}</a>`).join("")}</div>` : "");
const howTo = (nom, description, etapes) => ({ "@type": "HowTo", name: nom, description, inLanguage: "fr", step: etapes.map(([titre, texte], i) => ({ "@type": "HowToStep", position: i + 1, name: titre, text: texte })) });

// ---------- Accueil des guides
export function pageGuides() {
  const carte = (u, t, d) => `<li><a href="${u}" class="pile g8 tuile"><span class="t3">${T(t)}</span><span class="txt">${T(d)}</span></a></li>`;
  return {
    url: "/guides/", actif: "guides", ariane: ["Guides"], partageTexte: "Les guides Limpide pour passer à l'action",
    titre: "Guides pratiques : l'argent aux grands moments de la vie", description: "Premier emploi, achat, naissance, séparation, décès, retraite : six guides pas à pas, des lettres types, des listes à cocher et les numéros utiles.",
    corps: `${tetePage(["Guides"], "Passe à l'action", "Des étapes dans l'ordre, des lettres prêtes, des listes à cocher. Rien n'est envoyé : tout reste dans ton navigateur.", '<div class="rang"><a class="bt or" href="/bilan/">Faire ton bilan en 10 questions</a><a class="bt li" href="/aide/">Trouver de l\'aide</a></div>')}
<section class="sec0"><div class="cad pile g48"><h2 class="t2">Les moments de la vie</h2><ul class="grilleG">${guides.map((g) => `<li><a href="/guides/${g.slug}/" class="pile g16">${objet(g.couleur)}<span class="t3">${T(g.nom)}</span><span class="txt">${T(g.chapo)}</span></a></li>`).join("")}</ul></div></section>
<section class="sec pan"><div class="cad duo13 debut-grille"><div class="pile g16"><h2 class="t2">Lettres types</h2><p class="txt">${T("Complète, copie, envoie.")}</p><a class="lien debut" href="/lettres/">Toutes les lettres</a></div><div class="rg">${lettresTypes.slice(0, 5).map((l) => ligneLien(`/lettres/${l.slug}/`, l.nom, l.quand)).join("")}</div></div></section>
<section class="sec"><div class="cad duo13 debut-grille"><div class="pile g16"><h2 class="t2">Avant de signer</h2><p class="txt">${T("Des listes courtes, à garder à côté du contrat.")}</p><a class="lien debut" href="/listes/">Toutes les listes</a></div><div class="rg">${listes.map((l) => ligneLien(`/listes/${l.slug}/`, l.nom, `${l.points.length} points à vérifier`)).join("")}</div></div></section>
<section class="sec0"><div class="cad"><ul class="trio serre">${[["/verifier-une-offre/", "Vérifier une offre", "Huit questions pour repérer un piège."], ["/alertes/", "Alertes arnaques", "Les mises en garde récentes des autorités."], ["/ce-qui-change/", "Ce qui change", `Les nouveautés de ${changements[0].nom}.`]].map(([u, t, d]) => carte(u, t, d)).join("")}</ul></div></section>${bandeLettre()}`,
  };
}

export function guide(g) {
  const url = `/guides/${g.slug}/`;
  return {
    url, actif: "guides", article: true, scripts: ["listes"], partageTexte: g.h1, partageCle: `guide-${g.slug}`, ariane: [GUIDES, g.nom], titre: g.titreSeo, titreCourt: g.h1, description: g.description,
    donnees: [howTo(g.h1, g.description, g.etapes.map(([, t, d]) => [t, d.replace(/\n+/g, " ").replace(/- /g, "")])), faqLd(g.faq)],
    corps: `<article>${impressionTete(url)}<section class="sec tetp court"><div class="cad pile g32">${fil([["/", "Accueil"], GUIDES, g.nom])}<div class="duo fin"><div class="pile g24"><h1 class="t1b">${T(g.h1)}</h1><p class="chapo">${T(g.chapo)}</p><p class="pt">${T(`${g.etapes.length} étapes · vérifié en ${g.verifie}`)}</p></div>${objet(g.couleur, true)}</div>${actions({ url, titre: g.h1, ecoute: true, partie: "haut" })}</div></section>
${chiffres3(g.chiffres)}
<section class="sec"><div class="cad" data-lecture><ol class="rg etapes frise">${g.etapes.map(([quand, titre, texte, l], i) => `<li id="etape-${i + 1}"><div class="duo13"><div class="pile g8"><span class="gros" aria-hidden="true">${i + 1}</span><span class="fort">${T(quand)}</span></div><div class="pile g16"><h2 class="t3">${T(titre)}</h2><div class="corps">${md(texte)}</div>${liens(l)}</div></div></li>`).join("\n")}</ol></div></section>
<section class="sec pan"><div class="cad duo debut-grille">${listeACocher(`guide-${g.slug}`, g.liste)}<div class="boite pile g16"><h2 class="t3">${T("Trois pièges fréquents")}</h2><div class="corps"><ul>${g.pieges.map((p) => `<li>${T(p)}</li>`).join("")}</ul></div></div></div></section>
<section class="sec sans-impression"><div class="cad duo31">${faq(g.faq)}<div class="pile g24"><h2 class="t3">Pour comprendre</h2><div class="rg">${g.notions.map(notionLigne).join("")}</div></div></div></section>
<section class="sec0"><div class="cad pile g24">${actions({ url, titre: g.h1, partie: "bas" })}${sources(g.sources, g.verifie)}</div></section></article>`,
  };
}

// ---------- Listes à cocher
export function pageListes() {
  return {
    url: "/listes/", actif: "guides", ariane: [GUIDES, "Listes à cocher"], partageTexte: "Les listes à cocher avant de signer", titre: "Listes à cocher avant de signer un contrat", description: "Crédit, bail, placement, location de voiture : des listes courtes à cocher avant de signer, à lire sur téléphone ou à imprimer.",
    corps: `${tetePage([GUIDES, "Listes à cocher"], "Avant de signer, coche", "Un contrat engage. Ces listes prennent dix minutes et tes coches restent sur ton appareil.")}<section class="sec0"><div class="cad"><div class="rg">${listes.map((l) => `<a href="/listes/${l.slug}/" class="rangee milieu"><span class="pile g8"><span class="t3">${T(l.nom)}</span><span class="txt">${T(l.chapo)}</span></span><span class="gros petit">${T(`${l.points.length} points`)}</span></a>`).join("")}</div></div></section>${bandeLettre()}`,
  };
}
export function liste(l) {
  const url = `/listes/${l.slug}/`;
  return {
    url, actif: "guides", scripts: ["listes"], partageTexte: l.nom, partageCle: `liste-${l.slug}`, ariane: [GUIDES, ["/listes/", "Listes"], l.nom], titre: l.titreSeo, titreCourt: l.nom, description: l.description,
    corps: `${impressionTete(url)}${tetePage([GUIDES, ["/listes/", "Listes"], l.nom], `${l.nom} : ${l.points.length} points`, l.chapo)}
<section class="sec0"><div class="cad duo31 debut-grille">${listeACocher(`liste-${l.slug}`, l.points, "À vérifier")}<div class="pile g24 sans-impression"><h2 class="t3">Pour aller plus loin</h2><div class="rg">${l.outils.map(outilLigne).join("")}${l.notions.map(notionLigne).join("")}</div></div></div></section>
<section class="pied-page"><div class="cad pile g24">${actions({ url, titre: l.nom, partie: "bas" })}${sources(l.sources, "décembre 2026")}</div></section>`,
  };
}

// ---------- Lettres types
export function pageLettres() {
  return {
    url: "/lettres/", actif: "guides", ariane: [GUIDES, "Lettres types"], partageTexte: "Neuf lettres types pour ta banque", titre: "Lettres types gratuites pour la banque et le crédit", description: "Contester un prélèvement, clôturer un compte, changer d'assurance, saisir le médiateur : des lettres à compléter en ligne, sans rien envoyer.",
    corps: `${tetePage([GUIDES, "Lettres types"], "La lettre est prête", "Complète les champs : le texte se remplit sous tes yeux. Rien n'est envoyé ni enregistré.")}<section class="sec0"><div class="cad"><div class="rg">${lettresTypes.map((l) => `<a href="/lettres/${l.slug}/" class="rangee milieu"><span class="t3">${T(l.nom)}</span><span class="txt">${T(l.quand)}</span></a>`).join("")}</div></div></section>${bandeLettre()}`,
  };
}
// Dans la lettre, c'est la personne qui écrit : « ta pièce » devient « ma pièce », et les conseils entre virgules disparaissent.
const enLettre = (l) => l.map((x) => x.replace(/, si .*$/, "").replace(/\b([Tt])(a|on|es) /g, (_, t, f) => `${t === "T" ? "M" : "m"}${f} `)).join(" ; ");
const COMMUNS = [["expediteur", "Ton nom et ton adresse", "Prénom Nom\n1 rue de l'Exemple\n75000 Paris", "zone"], ["lieu", "Ville", "Paris", "text"], ["date", "Date", "27 décembre 2026", "text"]];
export function lettre(l) {
  const url = `/lettres/${l.slug}/`;
  const champ = ([cle, libelle, exemple, type]) => `<label class="pile g4" for="l-${cle}"><span class="demi">${T(libelle)}</span>${type === "zone" ? `<textarea id="l-${cle}" class="ch courte" rows="3" data-champ="${cle}" autocomplete="off" placeholder="${T(exemple)}"></textarea>` : `<input id="l-${cle}" class="ch" type="text" maxlength="200" data-champ="${cle}" autocomplete="off" placeholder="${T(exemple)}">`}</label>`;
  const valeur = ([cle, , exemple]) => `<span class="blanc" data-v="${cle}" data-exemple="${T(exemple)}">${T(exemple)}</span>`;
  const tous = [...COMMUNS, ...l.champs], parCle = Object.fromEntries(tous.map((c) => [c[0], c]));
  const texte = l.texte.split("\n\n").map((p) => `<p>${T(p).replace(/\{(\w+)\}/g, (_, k) => { if (!parCle[k]) throw new Error(`${l.slug} : champ « ${k} » inconnu`); return valeur(parCle[k]); })}</p>`).join("");
  return {
    url, actif: "guides", scripts: ["lettres"], partageTexte: `Lettre type : ${l.nom.toLowerCase()}`, partageCle: `lettre-${l.slug}`, ariane: [GUIDES, ["/lettres/", "Lettres"], l.nom], titre: l.titreSeo, titreCourt: l.nom, description: l.description,
    corps: `<div class="sans-impression">${tetePage([GUIDES, ["/lettres/", "Lettres"], l.nom], l.nom, l.quand)}</div>
<section class="sec0"><div class="cad duo13 debut-grille" data-lettre>
<form class="pile g16 sans-impression" autocomplete="off"><h2 class="t3">Complète</h2>${[...l.champs, ...COMMUNS].map(champ).join("")}<noscript><p class="boite">${T("Le remplissage automatique demande JavaScript. Tu peux copier le texte et remplacer les exemples.")}</p></noscript></form>
<div class="pile g16"><h2 class="t3 sans-impression">Ta lettre</h2><!--lettre--><div class="papier" data-papier><p class="pre">${valeur(COMMUNS[0])}</p><p class="droite">${T(l.destinataire)}</p><p class="droite">${T("À")} ${valeur(COMMUNS[1])}, le ${valeur(COMMUNS[2])}</p><p><strong>${T(`Objet : ${l.objet}`)}</strong></p>${texte}<p>${T("Je vous prie d'agréer, Madame, Monsieur, mes salutations distinguées.")}</p><p>Signature</p><p>${T(`Pièces jointes : ${enLettre(l.joindre)}.`)}</p></div><!--/lettre-->
<div class="rang sans-impression" data-boutons-lettre hidden><button type="button" class="bt pe" data-copier-lettre>Copier la lettre</button><button type="button" class="bt li pe" data-imprimer-lettre>Imprimer</button><button type="button" class="bt li pe" data-effacer>Tout effacer</button></div></div></div></section>
<section class="sec pan sans-impression"><div class="cad duo debut-grille"><div class="pile g16"><p class="geant moyen">${T(l.delai[0])}</p><p class="chapo">${T(l.delai[1].replace(/^./u, (c) => c.toUpperCase()))}</p></div><div class="pile g24"><h2 class="t3">Avant d'envoyer</h2><div class="corps"><ul>${l.conseils.map((c) => `<li>${T(c)}</li>`).join("")}</ul></div><h2 class="t3">À joindre</h2><div class="corps"><ul>${l.joindre.map((c) => `<li>${T(c)}</li>`).join("")}</ul></div></div></div></section>
<section class="sec sans-impression"><div class="cad duo31 debut-grille"><div class="pile g24"><h2 class="t2">Si la réponse ne vient pas</h2><p class="chapo">${T("Relance par écrit après quinze jours. Après deux mois, ou en cas de refus, le médiateur peut intervenir gratuitement.")}</p><div class="rang"><a class="bt pe" href="${l.slug === "saisir-le-mediateur" ? "/aide/" : "/lettres/saisir-le-mediateur/"}">${T(l.slug === "saisir-le-mediateur" ? "Trouver de l'aide" : "Lettre au médiateur")}</a></div></div><div class="pile g24"><h2 class="t3">Pour comprendre</h2><div class="rg">${l.notions.map(notionLigne).join("")}</div></div></div></section>
<section class="pied-page sans-impression"><div class="cad pile g24">${actions({ url, titre: `Lettre type : ${l.nom}`, imprimer: false })}<p class="pt">${T("Modèle général, à adapter à ta situation. Un professionnel du droit peut te conseiller.")}</p>${sources(l.sources, "décembre 2026")}</div></section>`,
  };
}

// ---------- Vérifier une offre
export function verifierOffre() {
  return {
    url: "/verifier-une-offre/", actif: "guides", scripts: ["offre"], ariane: [GUIDES, "Vérifier une offre"], partageTexte: "Vérifie une offre en 8 questions", titre: "Arnaque ou offre sérieuse ? Vérifie en 8 questions", titreCourt: "Vérifie une offre en 8 questions", description: "Placement, livret, crédit : huit questions pour repérer une arnaque avant de payer, puis les vérifications à faire sur les listes officielles.",
    corps: `${tetePage([GUIDES, "Vérifier une offre"], "Une offre te fait hésiter ?", "Huit questions pour la passer au crible. Tes réponses restent dans ton navigateur.")}
<section class="sec0"><div class="cad duo31 debut-grille" data-offre><form class="pile g32"><ol class="rg questions">${questionsOffre.map(([q, alerte, pourquoi, poids], i) => `<li><fieldset class="nu pile g12" data-alerte="${alerte}" data-poids="${poids}"><legend class="t4">${T(q)}</legend><div class="rang g8">${[["oui", "Oui"], ["non", "Non"], ["doute", "Pas sûr"]].map(([v, n]) => `<label class="puce"><input type="radio" name="q${i + 1}" value="${v}"><span>${n}</span></label>`).join("")}</div><p class="txt t16" data-pourquoi>${T(pourquoi)}</p></fieldset></li>`).join("")}</ol></form>
<div class="boite pile g16 collant" role="status" aria-live="polite" data-verdict><h2 class="t3">Ton résultat</h2><p class="geant moyen" data-score>0 / 8</p><p class="chapo" data-message>${T("Réponds aux questions : le niveau d'alerte s'affiche ici.")}</p><div class="rang"><a class="bt pe" href="https://www.amf-france.org/fr/espace-epargnants/proteger-son-epargne/listes-noires-et-mises-en-garde" rel="noopener">${T("Listes noires de l'AMF")}</a><a class="bt li pe" href="https://www.regafi.fr/" rel="noopener">REGAFI</a><a class="bt li pe" href="https://www.orias.fr/" rel="noopener">Orias</a></div></div></div></section>
<section class="sec pan"><div class="cad duo13 debut-grille"><h2 class="t2">${T("Tu as déjà payé ?")}</h2><div class="corps">${md("1. Préviens ta banque tout de suite et fais opposition.\n2. Garde les messages, les adresses et les relevés.\n3. Porte plainte, en ligne ou sur place.\n4. Refuse toute aide payante pour récupérer l'argent.")}<div class="rang"><a class="bt" href="/aide/#arnaque">Les numéros à appeler</a></div></div></div></section>
<section class="pied-page"><div class="cad pile g24">${actions({ url: "/verifier-une-offre/", titre: "Vérifie une offre en 8 questions", imprimer: false })}<p class="pt">${T("Ce test repère des signaux courants. Un score bas ne prouve pas qu'une offre est sérieuse.")}</p>${sources("AMF, ACPR, Banque de France", "décembre 2026")}</div></section>`,
  };
}

// ---------- Aide
export function aide() {
  return {
    url: "/aide/", actif: "guides", ariane: [GUIDES, "Où trouver de l'aide"], partageTexte: "Où trouver de l'aide pour l'argent", titre: "Dettes, arnaque, litige : où trouver de l'aide gratuite", titreCourt: "Où trouver de l'aide", description: "Point conseil budget, 3414, 17Cyber, médiateur, Caf : les services publics gratuits selon ta situation, avec leurs numéros et leurs horaires.",
    corps: `${tetePage([GUIDES, "Où trouver de l'aide"], "Tu n'es pas seul face à ça", "Des services publics répondent gratuitement. Choisis ta situation.", `<nav class="rang g8" aria-label="Situations">${situations.map(([k, t]) => `<a class="fi lienfi" href="#${k}">${T(t)}</a>`).join("")}</nav>`)}
<section class="sec0"><div class="cad"><p class="boite orange t4">${T(urgence)}</p></div></section>
${situations.map(([k, t, intro, services, l], i) => `<section class="${i % 2 ? "sec" : "sec pan"}" id="${k}"><div class="cad duo13 debut-grille"><div class="pile g16"><h2 class="t2">${T(t)}</h2><p class="chapo">${T(intro)}</p></div><div class="pile g24"><div class="rg">${services.map(([nom, contact, role, u]) => `<div class="service pile g4"><h3 class="t4">${T(nom)}</h3><p class="fort">${T(contact)}</p><p class="txt">${T(role)}</p>${u ? `<a class="lien t16 debut" href="${u}" rel="noopener">${T(new URL(u).hostname.replace(/^www\./, ""))}</a>` : ""}</div>`).join("")}</div>${liens(l)}</div></div></section>`).join("\n")}
<section class="pied-page"><div class="cad pile g24">${actions({ url: "/aide/", titre: "Où trouver de l'aide" })}${sources("Banque de France, AMF, Caf, Service-public", aideVerifiee)}</div></section>`,
  };
}

// ---------- Alertes
export function pageAlertes() {
  return {
    url: "/alertes/", actif: "guides", ariane: [GUIDES, "Alertes arnaques"], partageTexte: "Les alertes arnaques du moment", titre: "Alertes arnaques : les mises en garde récentes", description: "Faux livrets, sociétés usurpées, faux agents de l'AMF : les alertes récentes des autorités, résumées, datées, avec le bon réflexe pour chacune.",
    corps: `${tetePage([GUIDES, "Alertes arnaques"], "Les pièges du moment", "Chaque alerte vient d'une autorité publique. Elle est datée, résumée et suivie d'un réflexe.", `<p class="fort">${T(`Dernière alerte : ${dateLongue(alertes[0].jour)}`)}</p><a class="bt or debut" href="/verifier-une-offre/">Vérifier une offre en 8 questions</a>`)}
<section class="sec0"><div class="cad"><ol class="rg etapes">${alertes.map((a) => `<li><article class="duo13"><div class="pile g8"><p class="fort">${T(dateLongue(a.jour))}</p><p class="pt">${T(a.source)}</p></div><div class="pile g12"><h2 class="t3">${T(a.titre)}</h2><p class="txt">${T(a.texte)}</p><p class="txt"><strong>${T("Le réflexe :")}</strong> ${T(a.reflexe)}</p><a class="lien debut t16" href="${a.lien}" rel="noopener">${T("Lire la source officielle")}</a></div></article></li>`).join("")}</ol></div></section>
<section class="pied-page"><div class="cad pile g24">${actions({ url: "/alertes/", titre: "Alertes arnaques", imprimer: false })}${sources("AMF, ACPR, Banque de France", "décembre 2026")}</div></section>`,
  };
}

// ---------- Bilan
export function bilan() {
  return {
    url: "/bilan/", actif: "guides", scripts: ["bilan"], ariane: [GUIDES, "Bilan"], partageTexte: "Ton bilan d'argent en 10 questions", titre: "Bilan financier personnel gratuit en 10 questions", titreCourt: "Ton bilan en 10 questions", description: "Réserve, budget, crédits, impôt, retraite : dix questions pour voir ce qui est en place et par quoi commencer. Sans compte, sans donnée envoyée.",
    corps: `<div class="sans-impression">${tetePage([GUIDES, "Bilan"], "Ton bilan en 10 questions", "Trois minutes pour voir ce qui est en place et par quoi commencer. Tes réponses ne quittent pas ton navigateur.")}</div>${impressionTete("/bilan/")}
<section class="sec0"><div class="cad" data-bilan><form class="pile g48 sans-impression"><ol class="rg questions">${questionsBilan.map(([cle, q, reponses, textes, l]) => `<li><fieldset class="nu pile g16" data-cle="${cle}"><legend class="t3">${T(q)}</legend><div class="rang g8">${reponses.map(([r, note]) => `<label class="puce grise"><input type="radio" name="${cle}" value="${note}"><span>${T(r)}</span></label>`).join("")}</div><div class="textes">${textes.map((t, i) => `<p class="txt" data-note="${i}">${T(t)}</p>`).join("")}<div class="rang g8">${l.map(([u, n]) => `<a class="fi lienfi" href="${u}">${T(n)}</a>`).join("")}</div></div></fieldset></li>`).join("")}</ol><div class="rang"><button type="submit" class="bt or" data-voir hidden>Voir mon bilan</button><p class="pt" role="status" data-reste></p></div><noscript><p class="boite">${T("Le bilan demande JavaScript. Chaque question garde ses conseils et ses liens juste en dessous.")}</p></noscript></form>
<div class="pile g48" data-resultat hidden tabindex="-1"></div></div></section>
<section class="sec pan sans-impression"><div class="cad duo13"><h2 class="t2">Ce que ce bilan fait</h2><ul class="rg listeT3"><li>${T("Il range dix points du plus urgent au plus calme.")}</li><li>${T("Il renvoie vers une explication, un outil ou une lettre.")}</li><li>${T("Il reste général : un professionnel peut étudier ton cas.")}</li></ul></div></section>
<section class="pied-page sans-impression"><div class="cad pile g24">${actions({ url: "/bilan/", titre: "Ton bilan en 10 questions", imprimer: false })}${sources("Banque de France, La finance pour tous, Service-public", "décembre 2026")}</div></section>`,
  };
}

// ---------- Ce qui change
const STATUT = { "sûr": "Confirmé", "à confirmer": "À confirmer" };
function pageMois(m, url, courant) {
  return {
    url, actif: "", ariane: courant ? [["/calendrier/", "Calendrier"], "Ce qui change"] : [["/ce-qui-change/", "Ce qui change"], m.nom], partageTexte: m.titre, partageCle: `mois-${m.cle}`,
    titre: courant ? m.titre : `${m.titre} | Archives`, titreCourt: m.titre, description: courant ? m.description : `Archive. ${m.description}`.slice(0, 160),
    corps: `${tetePage(courant ? [["/calendrier/", "Calendrier"], "Ce qui change"] : [["/ce-qui-change/", "Ce qui change"], m.nom], m.titre, m.chapo, `<p class="fort">${T(`Mis à jour le ${dateLongue(m.publie)}`)}</p>`)}
<section class="sec0"><div class="cad"><div class="rg">${m.lignes.map(([quoi, val, detail, statut, u]) => `<div class="rangee changement"><div class="pile g4"><h2 class="t4">${T(quoi)}</h2><p class="statut${statut === "sûr" ? " sur" : ""}">${STATUT[statut]}</p></div><p class="gros petit">${T(val)}</p><div class="pile g4"><p class="txt">${T(detail)}</p>${u ? `<a class="lien t16 debut" href="${u}" aria-label="${T(`Comprendre : ${quoi}`)}">Comprendre</a>` : ""}</div></div>`).join("")}</div></div></section>
${courant && changements.length > 1 ? `<section class="sec pan"><div class="cad duo13"><h2 class="t2">Les mois passés</h2><div class="rg">${changements.slice(1).map((x) => ligneLien(`/ce-qui-change/${x.cle}/`, x.titre, x.nom)).join("")}</div></div></section>` : ""}
<section class="pied-page"><div class="cad pile g24">${actions({ url, titre: m.titre })}${sources(m.sources, m.nom)}</div></section>${bandeLettre()}`,
  };
}
export const pagesChangements = () => changements.map((m, i) => pageMois(m, i ? `/ce-qui-change/${m.cle}/` : "/ce-qui-change/", i === 0));

export const toutes = () => [pageGuides(), ...guides.map(guide), bilan(), pageLettres(), ...lettresTypes.map(lettre), pageListes(), ...listes.map(liste), verifierOffre(), aide(), pageAlertes(), ...pagesChangements()];
export { guides, lettresTypes, listes, changements, ancre };
