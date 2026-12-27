// À propos, méthode, contact, pages légales, plan du site, hors ligne et page introuvable.
import { T, md, fil, tetePage, image, echapper } from "../composants.mjs";
import { rubriques, episodes, carrousels, notions } from "../donnees.mjs";
import { corrections } from "../../contenus/corrections.mjs";
import { OUTILS } from "./outils.mjs";
import { dateLongue } from "../dates.mjs";
import * as site from "../site.mjs";
import { guides } from "../../contenus/guides.mjs";
import { lettresTypes } from "../../contenus/lettres-types.mjs";
import { listes } from "../../contenus/listes.mjs";
import { parcours } from "../../contenus/parcours.mjs";
import { dossiers } from "../../contenus/dossiers.mjs";

const apercu = site.mode !== "production";
const objet = (k, alt, classe = "r20 r1079") => image(`/assets/img/objets/${k}.webp`, alt, { classe, l: 1080, h: 790 });
const lienContact = site.contact ? `<a href="mailto:${echapper(site.contact)}">${echapper(site.contact)}</a>` : `message privé sur <a href="${site.reseaux[0].url}" rel="noopener">Instagram</a>`;
const afaire = (t) => (apercu ? `<p class="afaire">${T(t)}</p>` : "");

export function apropos() {
  return {
    url: "/a-propos/", actif: "", ariane: ["À propos"], titre: "À propos de Limpide Finance",
    description: "Qui édite Limpide, pourquoi ce média existe, comment il se finance et ce qu'il s'interdit : la page pour savoir à qui tu fais confiance.",
    corps: `${tetePage(["À propos"], "L'argent s'explique. Alors on l'explique.", "Limpide Finance est un média français d'éducation financière. Il traduit l'argent du quotidien en formats courts, avec des chiffres vérifiables.")}
<section class="sec0"><div class="cad">${objet("bougie", "Une bougie allumée sous la pluie, à l'abri d'un parapluie : l'image de l'épisode sur le fonds en euros", "r20 r168")}</div></section>
<section class="sec0"><div class="cad duo13 debut-grille"><h2 class="t2">Ce que fait Limpide</h2><div class="pile g24"><p class="chapo">${T("Un carrousel chaque jour sur l'actualité de l'argent. Trois vidéos par semaine, une notion par vidéo. Des outils pour refaire les calculs.")}</p><p class="txt">${T("Limpide parle d'une seule voix, sans visage. Tu juges chaque information sur ses sources, affichées avec leur mois.")}</p></div></div></section>
<section class="sec pan"><div class="cad duo13 debut-grille"><h2 class="t2">${T("Ce que Limpide s'interdit")}</h2><ul class="rg listeT3">${["Recommander un produit, une banque ou une application.", "Prédire un cours ou un taux.", "Publier un lien d'affiliation ou un contenu sponsorisé caché.", "Donner un avis sur ta situation personnelle."].map((x) => `<li>${T(x)}</li>`).join("")}</ul></div></section>
<section class="sec"><div class="cad duo13 debut-grille"><h2 class="t2">Comment sont faits les contenus</h2><div class="pile g24"><p class="chapo">${T("Des outils d'intelligence artificielle préparent la recherche, les textes et les visuels. Une personne relit et valide chaque publication.")}</p><p class="txt">${T("Les vidéos utilisent une voix de synthèse (elevenlabs.io) et des images générées par IA. Léa et Tom sont des personnages fictifs.")}</p><a class="lien debut" href="/methode/">Lire la méthode complète</a></div></div></section>
<section class="sec0"><div class="cad"><div class="boite duo milieu"><div class="pile g12"><h2 class="t2">${T("Qui paie Limpide ?")}</h2><p class="chapo">${T("L'éditeur, pour l'instant. Le jour où une source de revenus apparaît, elle est annoncée ici.")}</p></div><div class="rang"><a class="bt" href="/contact/">Écrire à Limpide</a><a class="bt li" href="/mentions-legales/">Mentions légales</a></div></div></div></section>`,
  };
}

const ETAPES = [["Chercher", "Chaque fait part d'une source officielle quand elle existe : Insee, Banque de France, BCE, AMF, Service-public, impots.gouv.fr, Légifrance."], ["Recouper", "Une seconde source indépendante confirme le chiffre. Sans elle, le chiffre ne sort pas."], ["Écrire", "Des phrases courtes, un exemple en euros, le risque au même niveau que le gain."], ["Contrôler", "Un contrôle séparé reprend chaque nombre et chaque règle."], ["Valider", "Une personne relit et donne son accord avant la publication."], ["Dater", "La source et le mois restent affichés. Une mesure en discussion porte la mention « en projet »."]];
export function methode() {
  return {
    url: "/methode/", actif: "", ariane: ["Méthode et sources"], titre: "Méthode, sources et corrections de Limpide Finance",
    description: "Deux sources vérifiées par chiffre, une date de vérification, des corrections publiques : comment Limpide prépare chaque page et chaque vidéo.",
    corps: `${tetePage(["Méthode et sources"], "Deux sources par chiffre, une date à côté", "Les mêmes règles s'appliquent à chaque vidéo, à chaque carrousel et à chaque page de ce site.")}
<section class="sec0"><div class="cad"><ol class="grille330">${ETAPES.map(([t, d], i) => `<li class="pile g16"><span class="barre" aria-hidden="true">${ETAPES.map((_, j) => `<span${j <= i ? ' class="p"' : ""}></span>`).join("")}</span><h2 class="t2 moyen2">${T(t)}</h2><p class="txt">${T(d)}</p></li>`).join("")}</ol></div></section>
<section class="sec pan" id="corrections"><div class="cad duo13 debut-grille"><div class="pile g16"><h2 class="t2">Journal des corrections</h2><p class="txt">${T("Une erreur corrigée reste visible ici, avec sa date.")}</p></div><div class="pile g24"><div class="rg">${corrections.length ? corrections.map((c) => `<div class="pile g8 lg"><span class="pt">${T(dateLongue(c.date))}</span><a class="t4" href="${c.page}">${T(c.titre)}</a><span class="txt">${T(`Avant : ${c.avant}`)}</span><span class="txt">${T(`Maintenant : ${c.apres}`)}</span><span class="pt">${T(`Source : ${c.source}`)}</span></div>`).join("") : `<div class="pile g8 lg"><span class="t4">Aucune correction pour le moment</span><span class="txt">${T("Chaque entrée indiquera ce qui était écrit, ce qui est écrit maintenant, et la source.")}</span></div>`}</div><a class="bt debut" href="/contact/#erreur">Signaler une erreur</a></div></div></section>
<section class="sec"><div class="cad duo13 debut-grille"><h2 class="t2">Les cas particuliers</h2><div class="faq"><details open><summary>Cryptomonnaies</summary><p class="txt">${T("Chaque mention porte un avertissement. Le prix peut varier fortement en quelques heures, et une perte est possible.")}</p></details><details><summary>Intelligence artificielle</summary><p class="txt">${T("Voix de synthèse et images générées sont signalées sur les vidéos et en bas de ce site.")}</p></details><details><summary>${T("Publicité et partenariats")}</summary><p class="txt">${T("Aucun aujourd'hui. Si cela change, la mention « Publicité » ou « Collaboration commerciale » restera visible, comme le demande la loi du 9 juin 2023.")}</p></details><details><summary>Question personnelle</summary><p class="txt">${T("Limpide répond par la règle générale. Pour ta situation, un conseiller inscrit à l'Orias peut t'aider.")}</p></details></div></div></section>`,
  };
}

const MOTIFS = [["question", "Une question", "Ta question, en une ou deux phrases"], ["erreur", "Signaler une erreur", "Ce qui est écrit, et ce qui devrait l'être"], ["sujet", "Proposer un sujet", "La notion ou le mot que tu voudrais comprendre"], ["partenariat", "Partenariat ou presse", "Ton projet et ton média"]];
export function contact() {
  return {
    url: "/contact/", actif: "", ariane: ["Contact"], scripts: site.contact ? ["contact"] : [], titre: "Contacter Limpide Finance",
    description: "Une erreur à signaler, un sujet à proposer, une question sur le site ou un partenariat : écris à Limpide avec le formulaire ou par e-mail.",
    corps: `<section class="sec tetp"><div class="cad pile g32">${fil([["/", "Accueil"], "Contact"])}<div class="duo13 debut-grille"><div class="pile g24"><h1 class="t1b">Écris à Limpide</h1><p class="chapo">${T("Choisis un motif : ton message arrive au bon endroit.")}</p><p class="t4 large-mot">${site.contact ? lienContact : `Par ${lienContact}`}</p>${site.contact ? "" : afaire("À compléter : adresse e-mail de contact, variable LIMPIDE_CONTACT_EMAIL. Le formulaire s'active avec elle.")}<p class="pt">${T("Limpide ne traite aucune question sur ton compte, ton contrat ou ta déclaration. N'envoie ni document, ni numéro de compte.")}</p></div>
<form class="boite pile g24" data-contact="${site.contact ? echapper(site.contact) : ""}"><fieldset class="nu pile g24"${site.contact ? "" : " disabled"}><legend class="vh">Ton message</legend>
<fieldset class="nu pile g12"><legend class="fort">Motif</legend><div class="rang g8">${MOTIFS.map(([k, n, aide], i) => `<label class="puce"><input type="radio" name="motif" value="${k}" data-aide="${T(aide)}"${i === 0 ? " checked" : ""}><span>${T(n)}</span></label>`).join("")}</div></fieldset>
<label class="pile g8" for="page" data-page><span class="fort">Page ou vidéo concernée</span><input id="page" name="page" class="ch" type="text" maxlength="200" placeholder="${T("Livret A, épisode 15…")}"></label>
<label class="pile g8" for="message"><span class="fort">Ton message</span><textarea id="message" name="message" class="ch" rows="6" maxlength="3000" required placeholder="${T(MOTIFS[0][2])}"></textarea></label>
<div class="pile g12"><button type="submit" class="bt or debut">Préparer le message</button><p class="pt">${T("Ton application d'e-mail s'ouvre avec le message prêt. Tu relis, puis tu envoies.")}</p></div></fieldset></form></div></div></section>
<section class="sec pan"><div class="cad duo13 debut-grille"><h2 class="t2">${T("Peut-être déjà répondu")}</h2><div class="rg">${[["/retraite/releve-de-carriere/", "Comment lire un relevé de carrière ?", "Retraite"], ["/quotidien/arnaques/", "Un site promet 12 % garantis : est-ce une arnaque ?", "Argent du quotidien"], ["/application/", "Quand sort l'application ?", "Application"], ["/methode/", "D'où viennent les chiffres ?", "Méthode"]].map(([u, t, p]) => `<a href="${u}" class="pile g4 lg"><span class="t4">${T(t)}</span><span class="pt">${T(p)}</span></a>`).join("")}</div></div></section>`,
  };
}

// ---------- Textes légaux. Contenu à faire valider par un juriste avant la mise en ligne (validations.json).
export const texteLegal = ({ url, nom, titre, description, note, parties, scripts, ariane = [nom] }) => ({
  url, actif: "", ariane, titre, description, scripts,
  corps: `<section class="sec tetp"><div class="cad pile g48"><div class="pile g16">${fil([["/", "Accueil"], ...ariane])}<h1 class="t1b">${T(nom)}</h1><p class="pt">${T(note)}</p>${afaire("À valider par un juriste avant la mise en ligne.")}</div>
<div class="duo13 debut-grille"><nav aria-label="Sommaire" class="pile sommaire"><h2 class="t4">Dans cette page</h2>${parties.map(([t], i) => `<a href="#partie-${i + 1}">${T(t)}</a>`).join("")}</nav>
<div class="pile g48">${parties.map(([t, corps, plus = ""], i) => `<section id="partie-${i + 1}" class="pile g16"><h2 class="t3">${T(t)}</h2><div class="corps">${corps.startsWith("<") ? corps : md(corps).replaceAll('aria-label="Tableau"', `aria-label="Tableau : ${T(t)}"`)}</div>${plus}</section>`).join("\n")}<p class="pt">${T(site.mention)}</p></div></div></div></section>`,
});
const valeur = (v, variable) => (v ? echapper(v) : `<span class="afaire">À renseigner : variable ${variable}</span>`);
const definitions = (lignes) => `<dl class="fiche">${lignes.map(([a, b]) => `<div><dt>${T(a)}</dt><dd>${b}</dd></div>`).join("")}</dl>`;

export function mentions() {
  const e = site.editeur, h = site.hebergeur;
  return texteLegal({
    url: "/mentions-legales/", nom: "Mentions légales", titre: "Mentions légales de Limpide Finance", description: "Éditeur, directeur de la publication, hébergeur et propriété intellectuelle du site Limpide Finance.",
    note: "Cette page identifie l'éditeur et l'hébergeur du site, comme le prévoit la loi.",
    parties: [
      ["Éditeur", definitions([["Nom du média", "Limpide Finance"], ["Éditeur", `${valeur(e.nom, "LIMPIDE_EDITEUR_NOM")}, entrepreneur individuel`], ["Adresse", valeur(e.adresse, "LIMPIDE_EDITEUR_ADRESSE")], ["Téléphone", valeur(e.telephone, "LIMPIDE_EDITEUR_TELEPHONE")], ["Numéro SIREN", `${valeur(e.siren, "LIMPIDE_EDITEUR_SIREN")}, registre national des entreprises`], ["Directeur de la publication", valeur(e.directeur, "LIMPIDE_DIRECTEUR_PUBLICATION")], ["Contact", lienContact]])],
      ["Hébergeur", h ? definitions([["Raison sociale", T(h.nom)], ["Service", T(h.service)], ["Adresse", T(h.adresse)], ["Téléphone", T(h.telephone)]]) : `<p class="afaire">${T("À renseigner : variable LIMPIDE_HEBERGEUR, avec cloudflare, ovh ou github.")}</p>`, h ? afaire("À confirmer sur le site de l'hébergeur : adresse et téléphone.") : ""],
      ["Propriété intellectuelle", "Les textes, visuels et vidéos de Limpide sont protégés par le droit d'auteur. Leur reproduction demande un accord préalable.\n\nUne courte citation reste possible avec la mention de la source et un lien vers la page.\n\nLa police Inter est utilisée sous licence SIL Open Font License 1.1."],
      ["Contenus et responsabilité", "Limpide informe sur des règles générales. Ses contenus ne remplacent ni un conseil financier, ni un conseil fiscal, ni un conseil juridique.\n\nChaque page affiche son mois de vérification. Une règle peut avoir changé depuis."],
    ],
  });
}

export function confidentialite() {
  const h = site.hebergeur;
  return texteLegal({
    url: "/confidentialite/", nom: "Confidentialité", titre: "Confidentialité : les données que Limpide traite", scripts: site.mesure ? [] : undefined,
    description: "Aucun cookie de suivi, une adresse e-mail pour la newsletter, des outils qui calculent dans ton navigateur : le détail des données et de tes droits.",
    note: "Mise à jour : décembre 2026",
    parties: [
      ["En résumé", `Le site ne dépose aucun cookie de suivi. ${site.mesure ? "Il compte ses visites sans t'identifier, et tu peux refuser. " : ""}Il reçoit ton adresse e-mail seulement si tu t'inscris${site.compte ? ", si tu crées un compte" : ""} ou si tu écris. Les outils calculent dans ton navigateur.`],
      ["Qui traite tes données", `<p>${T("L'éditeur de Limpide, identifié dans les")} <a href="/mentions-legales/">mentions légales</a>.</p><p>${T("Pour toute question :")} ${lienContact}.</p>`],
      ["Newsletter, application et rappels", "| Point | Réponse |\n| --- | --- |\n| Données | Adresse e-mail, dates d'inscription et de confirmation. Un code tiré au sort s'y ajoute si un proche t'a envoyé son lien |\n| Raison | T'envoyer la lettre, les rappels, ou te prévenir de la sortie de l'application |\n| Base légale | Ton consentement, que tu retires quand tu veux |\n| Prestataire | Brevo (Sendinblue SAS, Paris) |\n| Durée, lettre et rappels | Jusqu'à ta désinscription, ou trois ans sans ouverture |\n| Durée, application | Jusqu'à l'annonce de la sortie, puis trois mois au plus |\n\nLes trois listes sont séparées. T'inscrire à l'une ne t'inscrit pas aux autres.\n\nBrevo mesure l'ouverture des e-mails et les clics sur leurs liens. Ces statistiques servent seulement à suivre la diffusion."],
      ["Contact", "Le formulaire prépare un e-mail dans ton application de messagerie. Le site n'enregistre rien.\n\nTon adresse et ton message servent à te répondre. Ils sont supprimés après un an."],
      ["Outils, lettres et question", "Les montants saisis restent dans ton navigateur. Un lien de calcul contient tes réglages : tu choisis à qui tu l'envoies.\n\nLa page « Pose ta question » cherche dans ton navigateur. Ta question ne part nulle part.\n\nLes lettres types se remplissent sur ton appareil. Elles disparaissent quand tu quittes la page."],
      ["Mon espace", "Ces éléments restent sur ton appareil :\n\n- le thème et les réglages de lecture ;\n- les favoris, les notions lues et les badges ;\n- les cases cochées, et le bilan si tu choisis de le garder ;\n- ton code d'invitation.\n\nLe lien de transfert contient tes favoris et ta progression. Il se lit sans passer par un serveur de Limpide : garde-le pour toi.\n\nTu effaces tout depuis les réglages du navigateur."],
      ...(site.compte ? [["Compte", "Le compte est facultatif. Il garde une copie de ton espace, pour la retrouver sur chaque appareil.\n\n| Point | Réponse |\n| --- | --- |\n| Données nécessaires | Ton adresse e-mail et tes dates de visite |\n| Données de ton choix | Prénom, thèmes, favoris, progression, listes cochées. Ton bilan, seulement si tu le demandes |\n| Raison | Te connecter et retrouver ton espace |\n| Base légale | Le service que tu demandes, décrit dans les conditions du compte |\n| Cookie | Un seul, nécessaire à la connexion. Il dure 90 jours |\n| Prestataires | Cloudflare, Inc. garde la base. Brevo (Sendinblue SAS, Paris) envoie les codes |\n| Durée | Jusqu'à la suppression du compte, ou deux ans sans visite |\n\nAucun mot de passe n'existe. Les codes et les connexions sont enregistrés sous forme de signatures illisibles.\n\nTon adresse IP sert à bloquer les demandes abusives. Sa signature est effacée en deux jours au plus.\n\nTu modifies, exportes ou supprimes tout depuis la page Mon compte."]] : []),
      ...(site.assistant ? [["Assistant", "L'assistant est facultatif. Ta question part seulement après ton accord, avec des extraits des pages de Limpide.\n\n| Point | Réponse |\n| --- | --- |\n| Données | Le texte de ta question. N'y mets ni nom, ni numéro de compte |\n| Raison | Rédiger une réponse à partir des pages du site |\n| Base légale | Ton consentement |\n| Prestataires | Cloudflare, Inc. et Anthropic, PBC, aux États-Unis |\n| Ce que Limpide garde | Le nombre de questions du jour, sans leur texte |"]] : []),
      ["Lecture hors ligne", "Le site garde une copie des pages déjà lues, pour les afficher sans connexion. Cette copie reste sur ton appareil."],
      ["Mesure d'audience", site.mesure ? "| Point | Réponse |\n| --- | --- |\n| Ce qui est compté | Pages vues, site d'origine, pays, type d'appareil |\n| Raison | Savoir quelles pages sont utiles |\n| Cookie | Aucun |\n| Prestataire | Cloudflare, Inc. |\n\nCes statistiques servent à Limpide seulement. Elles ne contiennent ni nom, ni profil, et ne sont jamais revendues." : "Aucune mesure n'est active pour le moment. Si elle arrive, elle fonctionnera sans cookie, avec un bouton de refus sur cette page.", site.mesure ? '<div class="rang"><button type="button" class="bt li" data-mesure hidden>Refuser la mesure</button></div><p class="pt" aria-live="polite" data-mesure-note></p>' : afaire("À relier : variable LIMPIDE_MESURE_AUDIENCE. Le bouton de refus apparaît avec elle.")],
      ["Vidéos", "Une vidéo YouTube se charge seulement après ton clic. YouTube applique alors ses propres règles."],
      ["Partage", "Les boutons de partage sont de simples liens. Aucune plateforme n'est contactée avant ton clic."],
      ["Hébergeur", h ? `Le site est hébergé par ${h.nom}, ${h.pays}. L'hébergeur reçoit l'adresse IP des visiteurs pour afficher les pages et protéger le service.` : `<p class="afaire">${T("À compléter selon l'hébergeur retenu : variable LIMPIDE_HEBERGEUR.")}</p>`],
      ["Tes droits", "- Accéder à tes données, les corriger ou les effacer.\n- Retirer ton accord en un clic, dans chaque e-mail.\n- Adresser une réclamation à la CNIL, sur cnil.fr."],
    ],
  });
}

export function accessibilite() {
  return texteLegal({
    url: "/accessibilite/", nom: "Accessibilité", titre: "Accessibilité du site Limpide Finance", description: "Niveau visé, contrôles déjà faits, limites connues et moyen de signaler une difficulté : la déclaration d'accessibilité du site Limpide Finance.",
    note: "Mise à jour : décembre 2026",
    parties: [
      ["Le niveau visé", "Limpide vise le niveau AA des règles internationales WCAG 2.2. Aucun audit extérieur n'a encore été mené : le site n'annonce donc aucun taux de conformité."],
      ["Ce qui est contrôlé", "- Les contrastes des textes, dans les deux thèmes.\n- La navigation au clavier et l'ordre des titres.\n- Les textes de remplacement des images.\n- La lecture sans JavaScript de toutes les notions et de tous les carrousels.\n- L'affichage sur téléphone, tablette et ordinateur."],
      ["Ce qui aide à lire", "- Un thème clair et un thème sombre.\n- Le texte complet de chaque carrousel et de chaque vidéo.\n- La lecture à voix haute, avec la voix de ton appareil.\n- Une version à imprimer pour chaque notion."],
      ["Les limites connues", "- Les images des carrousels contiennent du texte. Il est repris à côté de chaque image.\n- Les vidéos YouTube dépendent du lecteur de YouTube.\n- La voix de lecture varie selon l'appareil."],
      ["Signaler une difficulté", `<p>${T("Décris la page et la difficulté depuis la page")} <a href="/contact/">Contact</a>. ${T("Limpide te répond et cherche une solution.")}</p>`],
    ],
  });
}

export function plan(pages) {
  const bloc = (t, u, liens) => `<section class="pile g12 bloc"><h2 class="t3"><a href="${u}">${T(t)}</a></h2><ul class="pile">${liens.map(([x, n]) => `<li><a href="${x}">${T(n)}</a></li>`).join("")}</ul></section>`;
  return {
    url: "/plan-du-site/", actif: "", ariane: ["Plan du site"], titre: "Plan du site Limpide Finance",
    description: "Toutes les pages du site Limpide Finance classées par rubrique : notions, outils, épisodes, carrousels et informations pratiques.",
    corps: `${tetePage(["Plan du site"], "Toutes les pages", `${pages} pages : ${notions.length} notions, ${OUTILS.length} outils, ${carrousels.length} carrousels et les pages pratiques.`)}<section class="sec0"><div class="cad colonnes">${[
      ...rubriques.map((r) => bloc(r.nom, r.url, r.notions.map((x) => [x.url, x.nom]))),
      bloc("Outils", "/outils/", OUTILS.map((o) => [`/outils/${o.slug}/`, o.nom])),
      bloc("Guides", "/guides/", [...guides.map((g) => [`/guides/${g.slug}/`, g.nom]), ["/bilan/", "Bilan en 10 questions"], ["/verifier-une-offre/", "Vérifier une offre"], ["/aide/", "Où trouver de l'aide"], ["/alertes/", "Alertes arnaques"], ["/parler-d-argent/", "Parler d'argent"]]),
      bloc("Lettres types", "/lettres/", lettresTypes.map((l) => [`/lettres/${l.slug}/`, l.nom])),
      bloc("Listes à cocher", "/listes/", listes.map((l) => [`/listes/${l.slug}/`, l.nom])),
      bloc("Parcours", "/parcours/", [...parcours.map((x) => [`/parcours/${x.slug}/`, x.nom]), ["/debuter/", "Débuter"], ["/quiz/", "Quiz de niveau"], ["/portefeuille-fictif/", "Portefeuille fictif"], ["/parents/", "Parents et enseignants"]]),
      bloc("Dossiers", "/dossiers/", dossiers.map((d) => [`/dossiers/${d.slug}/`, d.nom])),
      bloc("Repères", "/explorer/", [["/question/", "Pose ta question"], ["/glossaire/", "Glossaire"], ["/chiffres-cles/", "Chiffres clés"], ["/courbes/", "Courbes des taux"], ["/ce-qui-change/", "Ce qui change"], ["/calendrier/", "Calendrier"]]),
      bloc("Regarder", "/episodes/", [["/episodes/", `Les ${episodes.length} épisodes`], ["/carrousels/", "Tous les carrousels"], ...carrousels.map((c) => [c.page, c.titre])]),
      bloc("Limpide", "/a-propos/", [["/a-propos/", "À propos"], ["/methode/", "Méthode et sources"], ["/newsletter/", "Newsletter"], ["/application/", "Application"], ["/contact/", "Contact"]]),
      bloc("Informations", "/mentions-legales/", [["/mentions-legales/", "Mentions légales"], ["/confidentialite/", "Confidentialité"], ["/accessibilite/", "Accessibilité"], ["/flux.xml", "Flux RSS"]]),
    ].join("")}</div></section>`,
  };
}

const chercheur = `<form class="chercheur" role="search" action="/explorer/" method="get"><label class="vh" for="q">Chercher une notion</label><input id="q" name="q" class="ch rond" type="search" placeholder="${T("PEA, impôt…")}"><button class="bt or" type="submit">Chercher</button></form>`;
export const introuvable = () => ({
  url: "/404.html", actif: "", indexer: false, titre: "Page introuvable | Limpide Finance", description: "Cette page n'existe plus ou a changé d'adresse. Cherche une notion ou repars de l'accueil.",
  corps: `<section class="sec"><div class="cad duo milieu"><div class="pile g32"><h1 class="t1">Cette page a fondu.</h1><p class="chapo">${T("L'adresse a changé, ou contient une faute de frappe. La notion que tu cherches existe sûrement ailleurs.")}</p>${chercheur}<a class="lien debut" href="/">${T("Retour à l'accueil")}</a></div>${objet("bougie", "Une bougie allumée sous la pluie, à l'abri d'un parapluie")}</div></section>`,
});
export const horsLigne = () => ({
  url: "/hors-ligne/", actif: "", indexer: false, titre: "Hors ligne | Limpide Finance", description: "La connexion est coupée. Les pages déjà lues sur cet appareil restent disponibles.", scripts: ["favoris"],
  corps: `<section class="sec"><div class="cad duo milieu"><div class="pile g32"><h1 class="t1">${T("Pas de réseau ici.")}</h1><p class="chapo">${T("Les pages déjà lues sur cet appareil restent disponibles. Le reste revient avec la connexion.")}</p><a class="bt or debut" href="/">${T("Retour à l'accueil")}</a></div>${objet("phare", "Un feu de détresse allumé sous la pluie")}</div></section>`,
});
