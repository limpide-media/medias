// Morceaux de page réutilisés partout : en-tête, pied, listes, formulaires, boutons d'action.
import { T, echapper, md } from "./texte.mjs";
import { rubriques } from "./donnees.mjs";
import * as site from "./site.mjs";

export { T, md, echapper };

const svg = (taille, dessin, plus = "") => `<svg width="${taille}" height="${taille}" viewBox="0 0 ${taille} ${taille}" aria-hidden="true" focusable="false"${plus}>${dessin}</svg>`;
const trait = ' fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
export const ico = {
  loupe: svg(20, '<circle cx="9" cy="9" r="6"/><path d="M13.6 13.6 18 18"/>', trait),
  menu: svg(20, '<path d="M2 6.5h16M2 13.5h16"/>', trait),
  croix: svg(20, '<path d="M4 4l12 12M16 4 4 16"/>', trait),
  jour: svg(20, '<circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M10 2.5a7.5 7.5 0 0 1 0 15z" fill="currentColor"/>'),
  lire: svg(22, '<path d="M6 3.5v15l13-7.5z" fill="currentColor"/>'),
  compte: svg(20, '<circle cx="10" cy="6.5" r="3.8"/><path d="M2.8 18c.6-4 3.4-6 7.2-6s6.6 2 7.2 6"/>', trait),
  fleche: svg(22, '<path d="M3 11h16M12 4l7 7-7 7"/>', trait),
};

const MENU = [
  ["/explorer/", "Comprendre", "explorer"],
  ["/episodes/", "Regarder", "episodes"],
  ["/outils/", "Outils", "outils"],
  ["/guides/", "Guides", "guides"],
  ["/glossaire/", "Glossaire", "glossaire"],
  ["/application/", "Application", "application"],
];

export const tete = (actif) => `<header class="tete"><div class="cad">
<a class="logo" href="/" aria-label="Limpide, accueil"><span>limpide</span><i>.</i></a>
<nav class="nav" aria-label="Navigation principale">${MENU.map(([u, n, k]) => `<a href="${u}"${actif === k ? ' aria-current="page"' : ""}>${n}</a>`).join("")}</nav>
<div class="outi">
<a class="bt li pe bur" href="/newsletter/">Newsletter</a>
<a class="ic" href="/explorer/#recherche" aria-label="Chercher">${ico.loupe}</a>
${site.compte ? `<a class="ic compte-b" href="/compte/" aria-label="Mon compte">${ico.compte}</a>\n` : ""}<button type="button" class="ic lecture-b" data-reglages aria-label="Réglages de lecture" hidden><span aria-hidden="true">Aa</span></button>
<button type="button" class="ic" id="bouton-theme" aria-label="Thème sombre" aria-pressed="false" hidden>${ico.jour}</button>
<button type="button" class="ic mob" id="bouton-menu" aria-label="Menu" aria-expanded="false" aria-controls="menu-mobile" hidden><span class="ouvert">${ico.croix}</span><span class="ferme">${ico.menu}</span></button>
</div></div>
<nav class="cad menu" id="menu-mobile" aria-label="Menu" hidden>${[...MENU, ["/parcours/", "Parcours"], ["/question/", "Pose ta question"], ["/newsletter/", "Newsletter"], ["/favoris/", "Mon espace"], ...(site.compte ? [["/compte/", "Mon compte"]] : []), ["/contact/", "Contact"]].map(([u, n]) => `<a href="${u}">${n}${ico.fleche}</a>`).join("")}<button type="button" class="nu" data-reglages hidden>Réglages de lecture${ico.fleche}</button></nav>
</header>`;

const colonne = (titre, liens) => `<div><h2>${T(titre)}</h2>${liens.map(([u, n]) => `<a href="${u}">${T(n)}</a>`).join("")}</div>`;
export const pied = () => `<footer class="pied"><div class="cad pile g48">
<div class="entre haut"><div class="pile g8"><a class="logo grand" href="/" aria-label="Limpide, accueil"><span>limpide</span><i>.</i></a><p class="txt">${T(site.promesse)}</p></div>
<div class="rang">${site.reseaux.map((r) => `<a class="bt li pe" href="${r.url}" rel="noopener">${r.nom}</a>`).join("")}</div></div>
<nav class="col" aria-label="Pied de page">
${colonne("Comprendre", rubriques.map((r) => [r.url, r.nom]))}
${colonne("Apprendre", [["/debuter/", "Débuter"], ["/parcours/", "Parcours"], ["/quiz/", "Quiz de niveau"], ["/portefeuille-fictif/", "Portefeuille fictif"], ["/parents/", "Parents et enseignants"], ["/question/", "Pose ta question"], ["/glossaire/", "Glossaire"]])}
${colonne("Agir", [["/bilan/", "Bilan en 10 questions"], ["/guides/", "Guides de vie"], ["/lettres/", "Lettres types"], ["/listes/", "Listes à cocher"], ["/verifier-une-offre/", "Vérifier une offre"], ["/aide/", "Trouver de l'aide"], ["/outils/", "Outils"]])}
${colonne("Suivre", [["/carrousels/", "Carrousels"], ["/dossiers/", "Dossiers"], ["/ce-qui-change/", "Ce qui change"], ["/chiffres-cles/", "Chiffres clés"], ["/courbes/", "Courbes des taux"], ["/calendrier/", "Calendrier"], ["/alertes/", "Alertes arnaques"]])}
${colonne("Limpide", [["/a-propos/", "À propos"], ["/methode/", "Méthode et sources"], ["/newsletter/", "Newsletter"], ["/application/", "Application"], ["/contact/", "Contact"], ["/favoris/", "Mon espace"], ...(site.compte ? [["/compte/", "Mon compte"]] : [])])}
${colonne("Informations", [["/mentions-legales/", "Mentions légales"], ["/confidentialite/", "Confidentialité"], ["/accessibilite/", "Accessibilité"], ["/plan-du-site/", "Plan du site"], ["/flux.xml", "Flux RSS"]])}
</nav>
<p class="pt">${T(`${site.mention} Voix de synthèse (elevenlabs.io) et images générées par IA. © ${new Date().getFullYear()} Limpide Finance.`)}</p>
</div></footer>`;

// Fil d'Ariane : [[url, nom], …, nom de la page]
export const fil = (chemin) => `<nav class="fil" aria-label="Fil d'Ariane">${chemin.map((e) => (Array.isArray(e) ? `<a href="${e[0]}">${T(e[1])}</a><span aria-hidden="true">/</span>` : `<span class="ici" aria-current="page">${T(e)}</span>`)).join("")}</nav>`;

export const tetePage = (chemin, h1, chapo, plus = "") => `<section class="sec tetp"><div class="cad pile g24">${fil([["/", "Accueil"], ...chemin])}<h1 class="t1b">${T(h1)}</h1><p class="chapo">${T(chapo)}</p>${plus}</div></section>`;

export const faq = (questions, titre = "Questions fréquentes") => `<div class="pile g24"><h2 class="t2">${T(titre)}</h2><div class="faq">${questions.map(([q, r], i) => `<details${i ? "" : " open"}><summary>${T(q)}</summary><p class="txt">${T(r)}</p></details>`).join("")}</div></div>`;

// Image avec dimensions, pour que la page ne bouge pas pendant le chargement.
export const image = (src, alt, { classe = "", srcset = "", sizes = "", l = 1080, h = 790, vite = false } = {}) =>
  `<img src="${src}"${srcset ? ` srcset="${srcset}"` : ""}${sizes ? ` sizes="${sizes}"` : ""} alt="${T(alt)}" width="${l}" height="${h}"${classe ? ` class="${classe}"` : ""}${vite ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;

export const couvertureEpisode = (e, classe = "r16 r916", sizes = "(min-width: 700px) 250px, 45vw", alt = "") =>
  image(e.couverture.src, alt, { srcset: e.couverture.srcset, sizes, classe, l: 720, h: 1280 });

export const couvertureCarrousel = (p, classe = "r16 r45", sizes = "(min-width: 700px) 300px, 45vw", alt = "") =>
  image(p.couverture.src, alt, { srcset: p.couverture.srcset, sizes, classe, l: 800, h: 1000 });

// Lien de liste « titre + précision »
export const ligneLien = (url, titre, precision) => `<a href="${url}" class="pile g8 lg"><span class="t4">${T(titre)}</span><span class="pt">${T(precision)}</span></a>`;

// Formulaire d'inscription relié à Brevo. L'adresse d'envoi vient d'une variable du dépôt, jamais d'un fichier.
// Les noms de champs suivent le code « HTML simple » de Brevo.
const LISTES = {
  newsletter: { legende: "Inscription à la lettre du dimanche", bouton: "Recevoir la prochaine", accord: "Tu acceptes de recevoir la lettre de Limpide, chaque dimanche.", variable: "LIMPIDE_FORMULAIRE_NEWSLETTER" },
  application: { legende: "Être prévenu de la sortie de l'application", bouton: "Me prévenir", accord: "Tu acceptes que Limpide t'écrive le jour de la sortie.", variable: "LIMPIDE_FORMULAIRE_APPLICATION" },
  rappels: { legende: "Recevoir un rappel avant chaque date", bouton: "Recevoir les rappels", accord: "Tu acceptes de recevoir un e-mail avant chaque date de ce calendrier.", variable: "LIMPIDE_FORMULAIRE_RAPPELS" },
};
export function inscription(liste, { etiquette = "Ton adresse e-mail", classeEtiquette = "fort", note = "Un e-mail te demande de confirmer. Désinscription en un clic, dans chaque envoi.", suffixe = "" } = {}) {
  const l = LISTES[liste], cible = site.formulaires[liste], id = `email-${liste}${suffixe}`;
  return `<form class="pile g12 inscription" method="post"${cible ? ` action="${echapper(cible.action)}"` : ""}>
<fieldset class="nu pile g12"${cible ? "" : " disabled"}><legend class="vh">${T(l.legende)}</legend>
<label class="${classeEtiquette}" for="${id}">${T(etiquette)}</label>
<input id="${id}" class="ch" name="EMAIL" type="email" autocomplete="email" inputmode="email" placeholder="prenom@exemple.fr" required maxlength="254">
<label class="accord"><input type="checkbox" name="OPT_IN" value="1" required><span>${T(l.accord)} <a href="/confidentialite/">Voir la page Confidentialité</a></span></label>
<div class="vh" aria-hidden="true"><label for="${id}-verif">Laisse ce champ vide</label><input id="${id}-verif" type="text" name="email_address_check" value="" tabindex="-1" autocomplete="off"></div>
${liste === "newsletter" ? '<input type="hidden" name="PARRAIN" value="">' : ""}<input type="hidden" name="locale" value="fr"><input type="hidden" name="html_type" value="simple">
<button type="submit" class="bt">${T(l.bouton)}</button>
<p class="pt">${T(note)}</p></fieldset>
${!cible && site.mode !== "production" ? `<p class="afaire">À relier : variable ${l.variable}.</p>` : ""}</form>`;
}

export const bandeLettre = (titre = "La semaine de l'argent, chaque dimanche") => `<section class="sec sans-impression"><div class="cad"><div class="bande duo milieu"><div class="pile g16"><h2 class="t2">${T(titre)}</h2><p class="chapo">${T("Trois faits, ce qu'ils changent pour toi, trois minutes de lecture. Gratuit.")}</p></div>
${inscription("newsletter")}</div></div></section>`;

// Actions d'une page : favoris, partage sans traceur, impression, écoute, signalement.
// `partie` : « haut » pour lire et ranger, « bas » pour partager, les deux par défaut.
export const actions = ({ url, titre, ecoute = false, imprimer = true, partie = "" }) => {
  const haut = partie !== "bas", bas = partie !== "haut";
  const adresse = `${site.url}${url}`;
  const texte = encodeURIComponent(`${titre} : ${adresse}`);
  return `<div class="rang actions sans-impression" data-actions data-url="${url}" data-titre="${T(titre)}">
${haut ? '<button type="button" class="bt li pe" data-favori aria-pressed="false" hidden>Ajouter aux favoris</button>' : ""}
${haut && ecoute ? '<button type="button" class="bt li pe" data-ecouter hidden>Écouter la page</button>' : ""}
${haut && imprimer ? '<button type="button" class="bt li pe" data-imprimer hidden>Imprimer le mémo</button>' : ""}
${bas ? `<button type="button" class="bt li pe" data-partager hidden>Partager</button>
<button type="button" class="bt li pe" data-copier hidden>Copier le lien</button>
<a class="bt li pe" href="https://wa.me/?text=${texte}" rel="noopener nofollow">WhatsApp</a>
<a class="bt li pe" href="mailto:?subject=${encodeURIComponent(titre)}&amp;body=${encodeURIComponent(adresse)}">E-mail</a>
<a class="bt li pe" href="/contact/#erreur=${encodeURIComponent(url)}">Signaler une erreur</a>` : ""}
<span class="vh" role="status" data-annonce></span></div>`;
};

export const sources = (liste, mois) => `<p class="pt">${T(`${site.mention} Sources : ${liste} · ${mois}.`)}</p>`;

// Liste à cocher : utilisable sans JavaScript, mémorisée sur l'appareil quand il est là.
// Chaque point : "texte" ou ["texte", "précision"].
export const listeACocher = (cle, points, titre = "Ta liste à cocher") => `<div class="pile g24" data-cocher="${cle}"><div class="entre milieu"><h2 class="t2">${T(titre)}</h2><p class="fort" role="status" data-cochees></p></div>
<ol class="cases">${points.map((p, i) => { const [t, d] = Array.isArray(p) ? p : [p]; return `<li><label class="accord"><input type="checkbox" value="${i}"><span class="pile g4"><span class="t4 t18">${T(t)}</span>${d ? `<span class="txt t16">${T(d)}</span>` : ""}</span></label></li>`; }).join("")}</ol>
<div class="rang sans-impression" data-boutons-liste hidden><button type="button" class="bt pe" data-imprimer-liste>Imprimer la liste</button><button type="button" class="bt li pe" data-decocher>Tout décocher</button></div></div>`;

const objets = { verre: "Un verre qui se remplit sous une ampoule", robinet: "Un robinet de cuivre d'où coule un filet d'eau", oranges: "Une orange qui tombe dans un bol", tarte: "Une tarte découpée en parts inégales", bougie: "Une bougie allumée sous la pluie, à l'abri d'un parapluie", phare: "Un feu de détresse allumé sous la pluie", leurre: "Un leurre de pêche brillant au bout d'un fil",
  pousses: "Une petite pousse à côté d'une plus grande", source: "Un filet d'eau qui coule entre des rochers", immeuble: "Un immeuble de bureaux aux fenêtres éclairées", cadenas: "Un cadenas de laiton sur la porte d'une petite maison en bois", pieces: "Des pièces éparpillées sur une table en bois", cloche: "Une maison miniature éclairée, sous une cloche de verre", maison: "Une porte d'entrée entre deux fenêtres éclairées, sous la pluie", bocaux: "Trois bocaux remplis de pièces à des niveaux différents", pierres: "Une grosse pierre polie posée sur des petites, dans un panier", fauteuil: "Un fauteuil à bascule en bois sur une terrasse", puzzle: "Un puzzle auquel il manque une pièce", quartiers: "Une orange ouverte en quartiers" };
export const objet = (cle, vite = false) => image(`/assets/img/objets/${cle}.webp`, objets[cle], { classe: "r20 r1079 sans-impression", l: 1080, h: 790, vite });

export const chiffres3 = (liste) => `<section class="pan enbref"><div class="cad"><h2 class="vh">En bref</h2><dl class="trio">${liste.map(([c, l]) => `<div class="pile g8"><dt class="txt">${T(l.replace(/^./u, (x) => x.toUpperCase()))}</dt><dd class="geant chiffre">${T(c)}</dd></div>`).join("")}</dl></div></section>`;
export const faqLd = (questions) => ({ "@type": "FAQPage", mainEntity: questions.map(([q, r]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: r } })) });
export const impressionTete = (url) => `<p class="impression cad" aria-hidden="true"><span class="logo">limpide<i>.</i></span><span>${T(`${site.url}${url}`.replace(/^https?:\/\//, ""))}</span></p>`;
