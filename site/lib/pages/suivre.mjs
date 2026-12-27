// Newsletter, archive, application, favoris et messages de confirmation.
import { T, md, fil, faq, inscription, image, tetePage } from "../composants.mjs";
import { lettres, exemple } from "../../contenus/lettres.mjs";
import { dateLongue } from "../dates.mjs";
import { majuscule } from "../texte.mjs";
import { rubriques } from "../donnees.mjs";
import * as site from "../site.mjs";

const numero = (l, titre = "h3") => `<article class="numero pile g32"><div class="entre milieu"><span class="logo">limpide<i>.</i></span><span class="pt">${T(`${l.type === "speciale" ? "Édition spéciale · " : ""}${majuscule(dateLongue(l.date, true))}`)}</span></div>
<${titre} class="t2 lettre-titre">${T(l.titre)}</${titre}><ol class="pile g24">${l.faits.map(([t, d, u], i) => `<li class="fait"><span class="gros petit">${i + 1}</span><span class="pile g4"><a class="t4" href="${u}">${T(t)}</a><span class="txt">${T(d)}</span></span></li>`).join("")}</ol>${l.retenir ? `<p class="chapo">${T(l.retenir)}</p>` : ""}<p class="pt">${T(site.mention)}</p></article>`;

export function newsletter() {
  return {
    url: "/newsletter/", actif: "", scripts: ["inviter"], ariane: ["Newsletter"],
    titre: "Newsletter finance : la semaine en 3 minutes",
    description: "Chaque dimanche, trois faits de la semaine et ce qu'ils changent pour ton argent. Gratuit, désinscription en un clic, une seule adresse demandée.",
    corps: `<section class="sec tetp"><div class="cad pile g32">${fil([["/", "Accueil"], "Newsletter"])}<div class="duo milieu"><div class="pile g24"><h1 class="t1">${T("La semaine de l'argent en 3 minutes.")}</h1><p class="chapo">${T("Chaque dimanche : trois faits, ce qu'ils changent pour toi, une notion à retenir.")}</p></div>
<div class="bande serree">${inscription("newsletter", { classeEtiquette: "t3" })}</div></div></div></section>
<section class="sec pan"><div class="cad duo13 debut-grille"><div class="pile g16"><h2 class="t2">${T("À quoi elle ressemble")}</h2><p class="txt">${T(lettres.length ? "Le dernier numéro envoyé." : "Un numéro type, composé avec les publications de la semaine.")}</p>${lettres.length ? '<a class="lien debut" href="/newsletter/archives/">Tous les numéros</a>' : ""}</div>${numero(lettres[0] ?? exemple)}</div></section>
<section class="sec"><div class="cad duo31 debut-grille">${faq([["À quelle heure arrive-t-elle ?", "Le dimanche matin."], ["Que devient ton adresse ?", "Elle sert à t'envoyer cette lettre. Brevo, une entreprise française, la stocke. Elle est supprimée après trois ans sans ouverture."], ["Y a-t-il de la publicité ?", "Aucune. Si cela change un jour, la mention « Publicité » sera visible."]], "Avant de t'inscrire")}<div class="pile g16"><h2 class="t3">${T("Tu cherches l'application ?")}</h2><p class="txt">${T("Elle a sa propre liste. Les deux inscriptions sont séparées.")}</p><a class="lien debut" href="/application/">${T("Voir l'application")}</a><h2 class="t3">Tu la lis déjà ?</h2><p class="txt">${T("Un lien suffit pour la faire découvrir. Limpide ne te demande l'adresse de personne.")}</p><a class="lien debut" href="/newsletter/inviter/">Inviter un proche</a></div></div></section>`,
  };
}
// L'archive apparaît avec le premier numéro : aucune page vide en ligne.
export function archives() {
  if (!lettres.length) return [];
  return [{
    url: "/newsletter/archives/", actif: "", ariane: [["/newsletter/", "Newsletter"], "Archives"], titre: "Archives de la newsletter Limpide", description: "Tous les numéros de la lettre du dimanche : trois faits par semaine, ce qu'ils changent pour ton argent, et leurs liens.",
    corps: `${tetePage([["/newsletter/", "Newsletter"], "Archives"], "Tous les numéros", "Chaque lettre du dimanche reste lisible ici, du plus récent au plus ancien.")}<section class="sec0"><div class="cad pile g48">${lettres.map((l) => numero(l, "h2")).join("")}</div></section>`,
  }];
}

const ecran = (k, alt) => image(`/assets/img/application/${k}.webp`, alt, { classe: "ecran", l: 640, h: 1385 });
export function application() {
  const blocs = [["bilan", "Ce que tu possèdes, ce que tu dois", "Comptes, placements, logement et crédits réunis dans un bilan. Le patrimoine net se calcule tout seul."], ["trajectoire", "Où tu vas", "Une projection jusqu'à la retraite, avec les hypothèses que tu choisis. Tu peux les changer et voir l'effet."], ["donnees", "Tes données restent chez toi", "Aucun compte à créer. Tu saisis, tu importes, tu exportes, tu effaces."]];
  return {
    url: "/application/", actif: "application", ariane: ["Application"],
    titre: "Limpide Finance, l'application pour voir ton patrimoine",
    description: "Comptes, immobilier, crédits et trajectoire de retraite sur un seul écran. Tes données restent sur ton téléphone. Bientôt sur Google Play.",
    corps: `<section class="sec tetp"><div class="cad pile g32">${fil([["/", "Accueil"], "Application"])}<div class="duo milieu"><div class="pile g32"><h1 class="t1">Ton patrimoine sur un seul écran.</h1><p class="chapo">${T("Limpide Finance réunit tes comptes, ton logement, tes crédits et ta trajectoire de retraite. Tes données restent sur ton téléphone.")}</p>
${site.googlePlay ? '<a class="bt or debut" href="/application/telecharger/">Installer l\'application</a>' : ""}<div class="m520">${inscription("application", { etiquette: "Sois prévenu de la sortie sur Google Play", note: "Un seul e-mail, le jour de la sortie. Adresse supprimée dans les trois mois." })}</div></div>
<div class="deuxecrans"><div>${ecran("synthese", "Écran de synthèse en thème clair, avec des données fictives")}</div><div>${ecran("dark-synthese", "Écran de synthèse en thème sombre, avec des données fictives")}</div></div></div></div></section>
<section class="sec pan"><div class="cad pile g64">${blocs.map(([k, t, d], i) => `<div class="${i % 2 ? "duo31 inv" : "duo13"} milieu"><div class="m300">${ecran(k, `${t} : écran de l'application, données fictives`)}</div><div class="pile g16"><h2 class="t2">${T(t)}</h2><p class="chapo">${T(d)}</p></div></div>`).join("\n")}</div></section>
<section class="sec"><div class="cad duo31 debut-grille">${faq([["Quand sort-elle ?", site.googlePlay ? "Elle est disponible sur Google Play." : "La date reste à fixer. L'inscription ci-dessus te préviendra le jour même."], ["Sera-t-elle sur iPhone ?", "La première version est prévue sur Android."], ["Se connecte-t-elle à ta banque ?", "Tu saisis ou tu importes tes chiffres. Aucun identifiant bancaire n'est demandé."], ["Donne-t-elle des conseils ?", "Elle affiche tes chiffres et tes hypothèses. Elle ne recommande aucun produit."]])}<p class="pt">${T("Une projection dépend de ses hypothèses : la réalité peut s'en écarter. Captures réalisées avec des données fictives.")}</p></div></section>`,
  };
}

export function favoris() {
  const donnees = JSON.stringify(rubriques.map((r) => [r.nom, r.notions.map((n) => n.slug)]));
  return {
    url: "/favoris/", actif: "", indexer: false, ariane: ["Mon espace"], scripts: ["favoris"], titre: "Mon espace | Limpide Finance", description: site.compte ? "Tes favoris, tes notions lues et tes badges, gardés sur cet appareil. Un compte facultatif les retrouve partout." : "Tes favoris, tes notions lues et tes badges, gardés sur cet appareil. Aucun compte, aucune donnée envoyée.",
    corps: `${tetePage(["Mon espace"], "Mon espace", site.compte ? "Tes favoris et ta progression sur cet appareil. Un compte gratuit les garde et les suit partout." : "Tes favoris et ta progression, sans compte. Tout reste dans ce navigateur et disparaît si tu effaces ses données.", site.compte ? '<a class="bt li debut" href="/compte/">Mon compte</a>' : "")}
<section class="sec0"><div class="cad"><div class="boite pile g16" data-reception tabindex="-1" hidden></div></div></section>
<section class="sec0"><div class="cad duo13 debut-grille"><h2 class="t2">Mes favoris</h2><div class="pile g32"><div class="rg" data-liste-favoris></div><div class="boite pile g16" data-aucun><h3 class="t3">Aucune page pour le moment</h3><p class="txt">${T("Sur une notion, un outil ou un carrousel, choisis « Ajouter aux favoris ».")}</p><a class="bt debut" href="/explorer/">Explorer les notions</a></div></div></div></section>
<div data-espace='${donnees}' hidden><section class="sec pan"><div class="cad pile g48"><h2 class="t2">Ma progression</h2><dl class="trio" data-resume></dl><ul class="badges" data-badges></ul><p class="txt">${T("Une série compte des semaines, jamais des jours. Une pause ne coûte rien.")}</p></div></section>
<section class="sec"><div class="cad duo13 debut-grille"><h2 class="t2">${site.compte ? "Changer d'appareil, sans compte" : "Changer d'appareil"}</h2><div class="pile g24"><p class="chapo">${T("Un lien ou un code à scanner emporte tes favoris et ta progression. Rien ne passe par un serveur.")}</p><button type="button" class="bt debut" data-transferer>Préparer le transfert</button><div class="boite pile g16" data-transfert hidden></div></div></div></section></div>`,
  };
}

const message = (url, titre, description, h1, chapo, etape, aide) => ({
  url, actif: "", indexer: false, titre: `${titre} | Limpide Finance`, description,
  corps: `<section class="sec"><div class="cad duo milieu"><div class="pile g32"><h1 class="t1">${T(h1)}</h1><p class="chapo">${T(chapo)}</p>${etape ? `<div class="barre haute m420" role="img" aria-label="Étape ${etape} sur 2"><span class="p"></span><span${etape === 2 ? ' class="p"' : ""}></span></div>` : ""}<div class="rang"><a class="bt or" href="/debuter/">En attendant, commence ici</a><a class="bt li" href="/">${T("Retour à l'accueil")}</a></div></div>
<div class="boite pile g16"><h2 class="t3">${T(aide[0])}</h2><div class="corps">${md(aide[1])}</div></div></div></section>`,
});
const RIEN = ["Rien dans ta boîte ?", "- Regarde dans les courriers indésirables.\n- Vérifie l'adresse saisie, puis recommence.\n- Ajoute Limpide à tes contacts pour les prochains envois."];
export const messages = () => [
  message("/newsletter/merci/", "Confirme ton inscription", "Un e-mail de confirmation vient de partir pour la lettre du dimanche.", "Plus qu'un clic.", "Un e-mail vient de partir. Ouvre-le et confirme ton adresse : la première lettre arrive dimanche.", 1, RIEN),
  message("/newsletter/confirmee/", "Inscription confirmée", "Ton inscription à la lettre du dimanche est confirmée.", "C'est confirmé.", "La prochaine lettre arrive dimanche matin. Un lien de désinscription figure dans chaque envoi.", 2, ["Tu veux de l'avance ?", "- Lis les carrousels de la semaine.\n- Fais le parcours Débuter, en cinq étapes.\n- Teste un outil avec tes chiffres."]),
  message("/application/merci/", "Tu es sur la liste", "Ton adresse attend ta confirmation pour la liste de l'application.", "Plus qu'un clic.", "Confirme ton adresse dans l'e-mail reçu. Limpide t'écrira le jour de la sortie de l'application.", 1, RIEN),
  message("/calendrier/merci/", "Confirme tes rappels", "Un e-mail de confirmation vient de partir pour les rappels du calendrier.", "Plus qu'un clic.", "Confirme ton adresse dans l'e-mail reçu. Tu recevras un message avant chaque date du calendrier.", 1, RIEN),
];
