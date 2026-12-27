// Compte facultatif : page « Mon compte » et ses conditions. Construites seulement avec la variable LIMPIDE_COMPTE.
// Les conditions sont à faire valider par un juriste avant l'ouverture du service.
import { T, tetePage, echapper } from "../composants.mjs";
import { rubriques } from "../donnees.mjs";
import * as site from "../site.mjs";
import { texteLegal } from "./confiance.mjs";

const GARDE = [
  ["favoris", "Mes favoris", "Les pages que tu ajoutes."],
  ["progres", "Ma progression", "Notions lues, outils ouverts, badges et niveau au quiz."],
  ["listes", "Mes listes à cocher", "Les cases cochées et les étapes du parcours Débuter."],
  ["bilan", "Mon bilan", "Tes dix réponses. Elles parlent de ton argent : ce choix est décoché au départ."],
];
const champ = (id, nom, type, plus) => `<label class="pile g8" for="${id}"><span class="fort">${T(nom)}</span><input id="${id}" class="ch" type="${type}" ${plus}></label>`;
const dire = (cle) => `<p class="pt annonce" data-dire="${cle}" role="status"></p>`;
const CODE = 'inputmode="numeric" autocomplete="one-time-code" maxlength="7" pattern="[0-9 ]{6,7}"';
const bloc = (titre, aide, corps, classe = "") => `<section class="sec${classe}"><div class="cad duo13 debut-grille"><div class="pile g16"><h2 class="t2">${T(titre)}</h2><p class="txt">${T(aide)}</p></div><div class="pile g24">${corps}</div></div></section>`;

function page() {
  const donnees = echapper(JSON.stringify(rubriques.map((r) => [r.url.replaceAll("/", ""), r.nom, r.notions.map((n) => [n.slug, n.nom, n.url])])));
  return {
    url: "/compte/", actif: "", scripts: ["compte"], ariane: ["Mon compte"], titre: "Mon compte Limpide : tes favoris sur chaque appareil", titreCourt: "Mon compte",
    description: "Un compte gratuit et facultatif, sans mot de passe : retrouve tes favoris et ta progression partout, modifie tes informations, exporte ou efface tout.",
    corps: `${tetePage(["Mon compte"], "Mon compte", "Gratuit, facultatif, sans mot de passe. Un code reçu par e-mail suffit.")}
<noscript><section class="sec0"><div class="cad"><p class="boite">${T("Le compte demande JavaScript. Tout le reste du site se lit sans lui.")}</p></div></section></noscript>
<div data-compte-page="${donnees}" hidden>
<section class="sec0" data-vue="adresse" hidden><div class="cad duo milieu"><form class="boite pile g16" data-form="adresse" novalidate>
<h2 class="t3">${T("Se connecter ou créer un compte")}</h2>${champ("c-email", "Ton adresse e-mail", "email", 'name="email" autocomplete="email" inputmode="email" placeholder="prenom@exemple.fr" required maxlength="254"')}
<div class="vh" aria-hidden="true"><label for="c-verif">Laisse ce champ vide</label><input id="c-verif" type="text" name="site" tabindex="-1" autocomplete="off"></div>
<button type="submit" class="bt or debut">Recevoir mon code</button>${dire("adresse")}
<p class="pt">${T("En continuant, tu confirmes avoir 15 ans ou plus et tu acceptes les")} <a href="/compte/conditions/">conditions du compte</a>. ${T("Tes données :")} <a href="/confidentialite/">Confidentialité</a>.</p></form>
<div class="pile g24"><div class="pile g8"><h2 class="t3">Avec un compte</h2><ul class="corps points"><li>${T("Tes favoris et ta progression te suivent sur chaque appareil.")}</li><li>${T("Tu choisis ce que ton compte garde.")}</li><li>${T("Tu modifies, exportes ou effaces tout, quand tu veux.")}</li></ul></div>
<div class="pile g8"><h2 class="t3">Sans compte</h2><ul class="corps points"><li>${T("Tout le site reste ouvert.")}</li><li>${T("Ta progression reste sur cet appareil.")}</li><li>${T("Un lien la transfère, depuis la page")} <a href="/favoris/">Mon espace</a>.</li></ul></div></div></div></section>
<section class="sec0" data-vue="code" hidden><div class="cad duo milieu"><form class="boite pile g16" data-form="code" novalidate><h2 class="t3">${T("Regarde ta boîte e-mail")}</h2><p class="txt">${T("Un code à six chiffres vient de partir à")} <strong data-email></strong>.</p>
${champ("c-code", "Ton code", "text", `name="code" ${CODE} required`)}<button type="submit" class="bt or debut">Me connecter</button>${dire("code")}
<div class="rang"><button type="button" class="lien nu" data-renvoyer>Renvoyer un code</button><button type="button" class="lien nu" data-autre-adresse>${T("Changer d'adresse")}</button></div></form>
<div class="pile g16"><h2 class="t3">Rien reçu ?</h2><ul class="corps points"><li>${T("Regarde dans les courriers indésirables.")}</li><li>${T("Vérifie l'adresse saisie.")}</li><li>${T("Le code est valable dix minutes.")}</li></ul><p class="pt">${T("Limpide ne te demandera jamais ce code par téléphone ou par message.")}</p></div></div></section>
<section class="sec0" data-vue="panne" hidden><div class="cad"><div class="boite pile g16"><h2 class="t3">${T("Le compte ne répond pas")}</h2><p class="txt">${T("Tes données sont en sécurité. Le reste du site fonctionne.")}</p><button type="button" class="bt debut" data-reessayer>Réessayer</button></div></div></section>
<div data-vue="espace" hidden>
<section class="sec0"><div class="cad duo13 debut-grille"><div class="pile g12"><h2 class="t2" data-bonjour tabindex="-1">Bonjour</h2>${dire("espace")}<a class="lien debut" href="/favoris/">Voir mes favoris et mes badges</a></div><div class="pile g16"><h3 class="t4">À lire ensuite</h3><div class="rg" data-a-lire></div></div></div></section>
${bloc("Mes informations", "Seule l'adresse e-mail est nécessaire. Le prénom sert à te saluer ici.", `<form class="pile g12" data-form="prenom">${champ("c-prenom", "Prénom (facultatif)", "text", 'name="prenom" autocomplete="given-name" maxlength="40"')}<button type="submit" class="bt li pe debut">Enregistrer le prénom</button>${dire("prenom")}</form>
<form class="pile g12" data-form="email"><p class="txt">${T("Adresse actuelle :")} <strong data-email-compte></strong></p>${champ("c-nouvelle", "Nouvelle adresse e-mail", "email", 'name="nouvelle" autocomplete="email" inputmode="email" required maxlength="254"')}<div data-etape-code hidden>${champ("c-code-email", "Code reçu à cette adresse", "text", `name="code" ${CODE}`)}</div><button type="submit" class="bt li pe debut">Recevoir un code</button>${dire("email")}</form>`, " pan")}
${bloc("Mes thèmes", "Ils choisissent les notions proposées en haut de cette page. Sans choix, tout est proposé.", `<fieldset class="nu"><legend class="vh">Thèmes suivis</legend><div class="rang g8">${rubriques.map((r) => `<label class="puce grise"><input type="checkbox" value="${r.url.replaceAll("/", "")}" data-theme-suivi><span>${T(r.nom)}</span></label>`).join("")}</div></fieldset>${dire("themes")}`)}
${bloc("Ce que mon compte garde", "Une partie décochée est effacée du compte aussitôt. Elle reste sur cet appareil.", `<ul class="reglages">${GARDE.map(([k, n, d]) => `<li><label class="accord"><input type="checkbox" data-garder="${k}"><span class="pile g4"><span class="t4">${T(n)}</span><span class="txt">${T(d)}</span><span class="pt" data-detail="${k}"></span></span></label></li>`).join("")}</ul>${dire("choix")}`, " pan")}
${bloc("Mes données", "Tu peux tout récupérer ou tout effacer, sans écrire à personne.", `<dl class="lignes"><div><dt>Compte créé le</dt><dd data-depuis></dd></div><div><dt>Connexions</dt><dd data-appareils></dd></div></dl>
<div class="rang"><button type="button" class="bt li pe" data-exporter>Exporter mes données</button><button type="button" class="bt li pe" data-autres hidden>Déconnecter mes autres appareils</button><button type="button" class="bt pe" data-sortir>Me déconnecter</button></div>${dire("espace-fin")}
<button type="button" class="lien nu debut" data-supprimer>Supprimer mon compte</button>
<div class="boite pile g16" data-confirmation tabindex="-1" hidden><h3 class="t4">Supprimer ton compte ?</h3><p class="txt">${T("Ton adresse, ton prénom et ta copie en ligne sont effacés aussitôt. Personne ne pourra les retrouver.")}</p><div class="rang"><button type="button" class="bt or pe" data-supprimer-oui>Oui, tout effacer</button><button type="button" class="bt li pe" data-garder-compte>Garder mon compte</button></div></div>`)}
</div></div>`,
  };
}

const conditions = () => texteLegal({
  url: "/compte/conditions/", nom: "Conditions du compte", titre: "Conditions du compte Limpide", ariane: [["/compte/", "Mon compte"], "Conditions"],
  description: "Le compte Limpide est gratuit et facultatif. Âge, connexion, durée, suppression : les règles du service tiennent sur une page.",
  note: "Version du 27 décembre 2026",
  parties: [
    ["Le service", "Le compte est gratuit et facultatif. Il garde tes favoris, ta progression et tes listes, pour les retrouver sur chaque appareil.\n\nTout le site reste ouvert sans compte."],
    ["Qui peut l'ouvrir", "Tu as 15 ans ou plus, et tu utilises ta propre adresse e-mail."],
    ["Ta connexion", "Un code reçu par e-mail ouvre ton compte. Protège ta boîte : la personne qui la lit peut entrer.\n\nLimpide ne te demande jamais ce code."],
    ["Tes choix", "Depuis la page Mon compte, tu peux à tout moment :\n\n- modifier ton adresse, ton prénom et tes thèmes ;\n- décider de ce que le compte garde ;\n- exporter tes données ;\n- supprimer le compte."],
    ["La fin du compte", "Un compte sans visite pendant deux ans est supprimé. Un e-mail te prévient un mois avant.\n\nSi le service s'arrête, un e-mail te prévient à l'avance. Tu gardes le temps d'exporter tes données."],
    ["Le bon usage", "Limpide peut fermer un compte qui sert à perturber le service."],
    ["Aucun conseil personnel", "Le compte ne donne aucun conseil financier. Les notions proposées suivent tes thèmes, sans lien avec tes chiffres."],
    ["Une question", '<p>Écris depuis la page <a href="/contact/">Contact</a>. Le détail des données figure sur la page <a href="/confidentialite/">Confidentialité</a>.</p>'],
  ],
});

export const toutes = () => (site.compte ? [page(), conditions()] : []);
