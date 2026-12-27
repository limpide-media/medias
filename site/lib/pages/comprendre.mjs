// Accueil, Explorer, Débuter, Pose ta question, rubriques et notions.
import { T, md, ico, fil, tetePage, faq, bandeLettre, image, couvertureEpisode, couvertureCarrousel, ligneLien, actions, sources } from "../composants.mjs";
import { creerDefinisseur, majuscule, cherchable } from "../texte.mjs";
import { rubriques, notions, parSlug, episodes, carrousels, glossaire } from "../donnees.mjs";
import { OUTILS } from "./outils.mjs";
import * as site from "../site.mjs";
import { editeurLd } from "../gabarit.mjs";
import { dateCourte } from "../dates.mjs";
import { cheminResume } from "../partage.mjs";
import { audios } from "../../contenus/audio.mjs";

const n = (s) => parSlug[s];
const N = notions.length;

// ---------- Mot du jour : celui de la construction, relu dans le navigateur si le jour a changé
export function motDuJour(titre = "Le mot du jour") {
  const jour = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris" }).format(new Date()), mots = glossaire.filter(([, , s]) => s), [m, d, s] = mots[Math.floor(Date.parse(jour) / 864e5) % mots.length];
  return `<div class="boite pile g12 mot-jour" data-mot="${jour}"><p class="pt">${T(titre)}</p><p class="t2" data-mot-nom>${T(m)}</p><p class="chapo" data-mot-def>${T(d)}</p><a class="lien debut" href="${n(s).url}" data-mot-lien>Lire la notion</a></div>`;
}

// ---------- Accueil
const OBJETS = [
  ["verre", "Le verre", "tranche-marginale", "Tranche à 30 % : combien paies-tu vraiment ?", "Un verre qui se remplit sous une ampoule"],
  ["robinet", "Le robinet", "taux-directeurs", "Pourquoi ton crédit dépend d'une réunion à Francfort ?", "Un robinet de cuivre d'où coule un filet d'eau"],
  ["oranges", "Les oranges", "dividendes", "300 € de dividende : qui est le plus riche ?", "Une orange qui tombe dans un bol"],
  ["tarte", "La tarte", "quotient-familial", "Même revenu, deux impôts : pourquoi ?", "Une tarte découpée en parts inégales"],
  ["bougie", "La bougie", "fonds-en-euros", "Capital garanti, 2,6 % : parfait ?", "Une bougie allumée sous la pluie, à l'abri d'un parapluie"],
  ["phare", "Le phare", "epargne-de-precaution", "Même panne : 1 500 € ou 1 637 € ?", "Un feu de détresse allumé sous la pluie"],
  ["leurre", "Le leurre", "arnaques", "Comment se déroule une arnaque au placement ?", "Un leurre de pêche brillant au bout d'un fil"],
];
export const SITUATIONS = [
  ["Tu commences à épargner", "L'ordre des étapes, du budget au premier placement", ["epargne-de-precaution", "livret-a", "lep"]],
  ["Tu veux un logement", "Mensualité, apport, frais : les trois calculs avant la visite", ["capacite-emprunt", "apport-personnel", "frais-de-notaire"]],
  ["Tu veux comprendre la Bourse", "Les mots, les frais, l'impôt et le risque", ["etf", "pea", "indices-boursiers"]],
  ["Tu prépares ta retraite", "Les trimestres d'abord, l'épargne ensuite", ["releve-de-carriere", "calcul-retraite", "per"]],
  ["Tu finis le mois à découvert", "Les frais, les crédits et les aides à connaître", ["regle-50-30-20", "frais-bancaires", "fichage-bancaire"]],
];
const objetImg = (k, alt, vite) => image(`/assets/img/objets/${k}.webp`, alt, { classe: "r20 r1079", l: 1080, h: 790, vite });

export function accueil() {
  const derniers = carrousels.slice(0, 6), vedette = derniers[0];
  const recents = episodes.slice(0, 6);
  return {
    url: "/", gabarit: "accueil", scripts: ["accueil", "recherche", "mot"],
    titre: "Limpide Finance : l'argent expliqué en une minute", titreCourt: site.promesse,
    description: "Épargne, Bourse, impôts, crédit, retraite : chaque notion expliquée en moins d'une minute, avec des exemples chiffrés, des sources et des outils gratuits.",
    donnees: [editeurLd, { "@type": "WebSite", name: site.nom, url: `${site.url}/`, inLanguage: "fr", potentialAction: { "@type": "SearchAction", target: `${site.url}/explorer/?q={search_term_string}`, "query-input": "required name=search_term_string" } }],
    corps: `<section class="sec tetp large"><div class="cad duo milieu">
<div class="pile g32"><h1 class="t1">${T(site.promesse)}</h1>
<p class="chapo">${T(`${N} notions, des exemples chiffrés, des sources à côté de chaque nombre.`)}</p>
<form class="chercheur" role="search" action="/explorer/" method="get" data-recherche><label class="vh" for="q">Chercher une notion</label><input id="q" name="q" class="ch rond" type="search" placeholder="${T("PEA, impôt…")}" autocomplete="off"><button class="bt or" type="submit">Chercher</button><div class="propositions" data-propositions hidden></div></form>
<a class="lien debut" href="/debuter/">${T("Tu débutes ? Commence ici")}</a></div>
<div class="pile g24" data-objets><ul class="objets">${OBJETS.map(([k, , s, q, alt], i) => `<li${i ? " hidden" : ""}><a href="${n(s).url}" class="pile g16">${objetImg(k, alt, i === 0)}<span class="t3 deuxl">${T(q)}</span><span class="pt">${T(n(s).nom + (n(s).episode ? ` · épisode ${n(s).episode.n}` : ""))}</span></a></li>`).join("")}</ul>
<div role="group" aria-label="Choisir une image" class="barre choix" hidden>${OBJETS.map(([, nom], i) => `<button type="button" aria-pressed="${i === 0}" aria-label="${T(nom)}"><span></span></button>`).join("")}</div></div>
</div></section>
${vedette ? `<section class="sec pan"><div class="cad duo13">
<a href="${vedette.page}" class="pile g16">${couvertureCarrousel(vedette, "r20 r45 m480", "(min-width: 700px) 480px, 90vw", `Carrousel : ${vedette.titre}`)}<span class="lien">Lire les ${vedette.slides.length} images</span></a>
<div class="pile g24"><h2 class="t2">${T("L'actualité de ton argent")}</h2><div class="rg">${derniers.slice(1).map((c) => `<a href="${c.page}" class="datee"><span class="pt">${T(dateCourte(c.jour, false))}</span><span class="t4">${T(c.titre)}</span></a>`).join("")}</div><a class="lien debut" href="/carrousels/">Tous les carrousels</a></div>
</div></section>` : ""}
<section class="sec"><div class="cad pile g48"><h2 class="t2">Pars de ta situation</h2><div class="rg situations">${SITUATIONS.map(([nom, note, pistes], i) => `<details name="situation"${i ? "" : " open"}><summary><span class="situ">${T(nom)}</span><span class="pt fonce">${T(note)}</span></summary><div class="trio serre">${pistes.map((s) => `<a href="${n(s).url}" class="pile g8 tuile"><span class="gros">${T(n(s).chiffres[0][0])}</span><span class="t4">${T(n(s).nom)}</span></a>`).join("")}</div></details>`).join("")}</div></div></section>
${recents.length ? `<section class="sec0"><div class="cad pile g48"><div class="entre"><h2 class="t2">Une notion, un épisode</h2><a class="lien" href="/episodes/">${T(`Voir les ${episodes.length} épisodes`)}</a></div>
<div class="bande6">${recents.map((e) => `<a href="${e.notion.url}" class="pile g12">${couvertureEpisode(e, "r16 r916", "(min-width: 700px) 200px, 45vw")}<span class="legende">${T(e.notion.nom)}</span></a>`).join("")}</div></div></section>` : ""}
<section class="sec0"><div class="cad"><div class="boite duo milieu"><div class="pile g16"><h2 class="t2">Pose ta question</h2><p class="chapo">${T(site.assistant ? "La réponse vient des pages de Limpide, avec sa source." : "La réponse vient des pages de Limpide, avec sa source. Aucune IA, aucune donnée envoyée.")}</p><a class="bt debut" href="/question/">Poser une question</a></div>
<div class="bulles" aria-hidden="true"><p>${T("Faut-il un apport pour devenir propriétaire ?")}</p><p>${T("Aucune loi ne l'exige. Ta banque, elle, en demande souvent 10 %.")}</p><p>${T("Et ça paie quoi ?")}</p></div></div></div></section>
<section class="sec pan"><div class="cad duo milieu"><div class="pile g32"><h2 class="t2">Teste avec tes chiffres</h2><p class="chapo">${T(`${OUTILS.length} outils gratuits. Le calcul reste dans ton navigateur : aucun chiffre ne part ailleurs.`)}</p>
<label class="pile g12" for="mv"><span class="entre bas"><span class="fort">Versement chaque mois</span><output class="t4" for="mv" data-mv>${T("100 €")}</output></span><input id="mv" class="curseur" type="range" min="25" max="500" step="25" value="100"></label></div>
<div class="pile g16"><span class="pt">${T("Après 20 ans à 5 % par an, hors frais et impôts")}</span><span class="geant" data-total role="status">${T("40 600 €")}</span><p class="txt" data-detail>${T("Tu as versé 24 000 €. Les intérêts ajoutent 16 600 €.")}</p><p class="pt">Rendement non garanti.</p><a class="lien debut" href="/outils/interets-composes/">Ouvrir le simulateur complet</a></div></div></section>
<section class="sec"><div class="cad duo debut-grille"><div class="pile g24"><h2 class="t2">Et maintenant ?</h2><div class="rg">${[["/bilan/", "Fais ton bilan", "Dix questions pour voir par quoi commencer"], ["/quiz/", "Teste ton niveau", "Douze affirmations, vrai ou faux"], ["/guides/", "Suis un guide", "Premier emploi, achat, naissance, retraite"], ["/ce-qui-change/", "Regarde ce qui change", "Les nouveautés du mois, triées"], ["/aide/", "Trouve de l'aide", "Dettes, arnaque, litige : les services gratuits"]].map((x) => ligneLien(...x)).join("")}</div></div>${motDuJour()}</div></section>
${bandeLettre()}
<section class="sec0"><div class="cad duo31 milieu"><div class="pile g24"><h2 class="t2">Ton patrimoine sur un seul écran</h2><p class="chapo">${T("Limpide Finance, l'application, arrive sur Google Play. Tes données restent sur ton téléphone.")}</p><a class="bt li debut" href="/application/">${T("Découvrir l'application")}</a></div>
<div class="vitrine">${image("/assets/img/application/synthese.webp", "Écran de synthèse de l'application, avec des données fictives", { classe: "ecran", l: 640, h: 1385 })}</div></div></section>`,
  };
}

// ---------- Explorer
const cles = (x) => cherchable([x.nom, x.motCle, ...x.motsCles, x.rubriqueNom].join(" "));
export function explorer() {
  return {
    url: "/explorer/", actif: "explorer", ariane: ["Comprendre"], scripts: ["recherche"],
    titre: "Toutes les notions de finance, classées et expliquées",
    description: "Cherche une notion, un épisode ou un outil : plus de 50 sujets de finance personnelle expliqués simplement, avec leurs sources et leur date de vérification.",
    corps: `<section class="sec tetp large"><div class="cad pile g48">
<div class="pile g24"><h1 class="t1b">Que <span class="uni">veux-tu</span> ${T("comprendre ?")}</h1>
<form role="search" action="/explorer/" method="get" id="recherche" data-explorer><label class="vh" for="q">Chercher une notion</label><input id="q" name="q" class="ch rond geante" type="search" placeholder="${T("PEA, impôt…")}" autocomplete="off"></form>
<div class="rang g8" role="group" aria-label="Filtrer par rubrique" data-filtres hidden><button type="button" class="fi on" aria-pressed="true" data-r="">Tout</button>${rubriques.map((r) => `<button type="button" class="fi" aria-pressed="false" data-r="${r.slug}">${T(r.nom)}</button>`).join("")}</div></div>
<p class="pt" role="status" data-compte>${N} notions</p>
<div data-autres hidden></div>
${rubriques.map((r) => `<section class="duo13 groupe" data-groupe="${r.slug}"><h2 class="t3"><a href="${r.url}">${T(r.nom)}</a></h2><ul class="grille260">${r.notions.map((x) => `<li data-cherche="${cles(x)}"><a href="${x.url}" class="lnotion"><span class="t4">${T(x.nom)}</span><span class="pt">${T([x.episode ? `Épisode ${x.episode.n}` : "", x.outil ? "Outil" : ""].filter(Boolean).join(" · ") || "Fiche")}</span></a></li>`).join("")}</ul></section>`).join("\n")}
<div class="boite pile g16" data-vide hidden><h2 class="t3">Aucune notion avec ce mot</h2><p class="txt">${T("Propose le sujet : les demandes les plus fréquentes deviennent des épisodes.")}</p><a class="bt debut" href="/contact/#sujet">Proposer un sujet</a></div>
</div></section>${bandeLettre()}`,
  };
}

// ---------- Débuter
const ETAPES = [
  ["Regarde où part ton argent", "Trois mois de relevés suffisent pour voir la répartition réelle.", ["regle-50-30-20", "frais-bancaires"], "budget-50-30-20", "tarte"],
  ["Construis ta réserve", "De 2 à 6 mois de revenus sur un livret disponible.", ["epargne-de-precaution", "livret-a", "lep"], null, "phare"],
  ["Lis ton avis d'impôt", "Ta tranche, ton revenu fiscal, ton taux : trois lignes à connaître.", ["tranche-marginale", "prelevement-a-la-source"], "impot-revenu", "verre"],
  ["Comprends les placements", "Le temps, les frais et le risque, avant tout versement.", ["interets-composes", "etf", "pea", "assurance-vie"], "interets-composes", "oranges"],
  ["Prépare tes projets", "Un logement, une retraite : les calculs avant la décision.", ["capacite-emprunt", "releve-de-carriere"], "capacite-emprunt", "robinet"],
];
export function debuter() {
  return {
    url: "/debuter/", actif: "explorer", ariane: [["/explorer/", "Comprendre"], "Débuter"], scripts: ["debuter"],
    titre: "Débuter en finance personnelle : 5 étapes dans l'ordre",
    description: "Budget, réserve, impôt, placements, projets : un parcours en 5 étapes pour comprendre ton argent, à ton rythme, sans vocabulaire compliqué.",
    corps: `<section class="sec tetp"><div class="cad pile g64">
<div class="pile g24">${fil([["/", "Accueil"], ["/explorer/", "Comprendre"], "Débuter"])}<h1 class="t1">${T("Commence ici, dans l'ordre.")}</h1><p class="chapo">${T("Cinq étapes, à ton rythme. Coche ce que tu as compris : la progression reste dans ton navigateur.")}</p>
<div class="pile g12 m640" data-avancement hidden><div class="barre haute" aria-hidden="true">${ETAPES.map(() => "<span></span>").join("")}</div><p class="fort" role="status">Aucune étape cochée</p></div></div>
<ol class="rg etapes">${ETAPES.map(([titre, texte, liens, outil, img], i) => `<li><div class="duo13"><div class="pile g24"><div class="geant" aria-hidden="true">${i + 1}</div>${image(`/assets/img/objets/${img}.webp`, "", { classe: "r20 r1610 m420" })}</div><div class="pile g24"><div class="pile g12"><h2 class="t2">${T(titre)}</h2><p class="chapo">${T(texte)}</p></div>
<div class="rang">${liens.map((s) => `<a class="fi lienfi" href="${n(s).url}">${T(n(s).nom)}</a>`).join("")}${outil ? `<a class="lien" href="/outils/${outil}/">${T(`Outil : ${OUTILS.find((o) => o.slug === outil).nom}`)}</a>` : ""}</div>
<button type="button" class="bt li debut" aria-pressed="false" data-etape="${i}" hidden>Marquer comme compris</button></div></div></li>`).join("")}</ol></div></section>${bandeLettre("La suite arrive le dimanche")}`,
  };
}

// ---------- Pose ta question
const EXEMPLES = ["Le Livret A est-il imposable ?", "Peut-on emprunter sans apport ?", "Qui déclare un don d'argent ?", "Que veut dire TAEG ?"];
export function question() {
  return {
    url: "/question/", actif: "explorer", ariane: [["/explorer/", "Comprendre"], "Pose ta question"], scripts: ["question"],
    titre: "Pose ta question sur l'argent : réponses sourcées",
    description: "Pose une question sur l'épargne, l'impôt, le crédit ou la retraite. La réponse vient des pages vérifiées de Limpide, avec sa source et son lien.",
    corps: `<section class="sec tetp"><div class="cad pile g32">${fil([["/", "Accueil"], ["/explorer/", "Comprendre"], "Pose ta question"])}
<div class="pile g24"><h1 class="t1b">Pose ta question</h1><p class="chapo">${T("Limpide cherche dans ses pages déjà vérifiées et t'affiche la réponse, avec son lien.")}</p>
<form class="chercheur" role="search" data-question><label class="vh" for="question">Ta question</label><input id="question" class="ch rond geante" type="text" maxlength="200" placeholder="${T("Peut-on avoir deux Livrets A ?")}" autocomplete="off"><button class="bt or" type="submit">Chercher</button></form>
<div class="rang g8" data-exemples hidden>${EXEMPLES.map((q) => `<button type="button" class="fi">${T(q)}</button>`).join("")}</div></div>
<div class="pile g24" data-reponses role="status" aria-live="polite"></div>
<noscript><p class="boite">${T("Cette page a besoin de JavaScript. Toutes les notions restent accessibles depuis la page Comprendre.")}</p></noscript></div></section>
<section class="sec pan"><div class="cad duo13"><h2 class="t2">Comment ça marche</h2><ul class="rg listeT3"><li>${T(`Les réponses sont écrites et relues par Limpide.${site.assistant ? "" : " Aucune IA ne rédige ici."}`)}</li><li>${T(site.assistant ? "La recherche se fait dans ton navigateur. L'assistant, facultatif, demande ton accord avant tout envoi." : "La recherche se fait dans ton navigateur. Ta question ne part nulle part.")}</li><li>${T("Une question sur ta situation demande un professionnel. Son inscription se vérifie sur orias.fr.")}</li></ul></div></section>`,
  };
}

// ---------- Rubriques
const IMG_RUBRIQUE = { epargne: ["phare", "Un feu de détresse allumé sous la pluie : l'image de l'épargne de précaution"], bourse: ["oranges", "Une orange qui tombe dans un bol : l'image des dividendes"], impots: ["verre", "Un verre qui se remplit : l'image de la tranche marginale"], "credit-logement": ["robinet", "Un robinet de cuivre : l'image des taux directeurs"], retraite: ["bougie", "Une bougie à l'abri de la pluie"], quotidien: ["leurre", "Un leurre de pêche : l'image des arnaques financières"] };
export function rubrique(r) {
  const [p1, p2, p3] = r.intro.split("\n\n");
  const lies = carrousels.filter((c) => c.proches.some((x) => x.rubrique === r.slug)).slice(0, 4);
  const [img, alt] = IMG_RUBRIQUE[r.slug];
  return {
    url: r.url, actif: "explorer", ariane: [["/explorer/", "Comprendre"], r.nom], partageTexte: r.nom,
    titre: r.titreSeo, titreCourt: r.nom, description: r.description,
    donnees: [{ "@type": "CollectionPage", name: r.titreSeo, description: r.description, url: `${site.url}${r.url}`, inLanguage: "fr", hasPart: r.notions.map((x) => ({ "@type": "Article", name: x.nom, url: `${site.url}${x.url}` })) }],
    corps: `<section class="sec tetp"><div class="cad pile g48">${fil([["/", "Accueil"], ["/explorer/", "Comprendre"], r.nom])}
<div class="duo fin"><div class="pile g24"><h1 class="t1">${T(r.h1)}</h1><p class="chapo">${T(p1)}</p></div>${objetImg(img, alt, true)}</div>
<div class="duo"><p class="txt">${T(p2)}</p><p class="txt">${T(p3)}</p></div></div></section>
<section class="sec pan"><div class="cad pile g48"><h2 class="t2">Pour commencer</h2><ol class="trio">${r.depart.map((s, i) => `<li><a href="${n(s).url}" class="pile g16"><span class="barre fonce" aria-hidden="true">${[0, 1, 2].map((j) => `<span${j <= i ? ' class="p"' : ""}></span>`).join("")}</span><span class="geant moyen">${T(n(s).chiffres[0][0])}</span><span class="t3">${T(n(s).nom)}</span><span class="txt">${T(majuscule(n(s).chiffres[0][1]))}</span></a></li>`).join("")}</ol></div></section>
<section class="sec"><div class="cad pile g48"><h2 class="t2">${T(`Les ${r.notions.length} notions`)}</h2><div class="rg">${r.notions.map((x) => `<a href="${x.url}" class="rangee"><span class="t3">${T(x.nom)}</span><span class="txt">${T(x.description.split(/(?<=[.?]) /)[0])}</span></a>`).join("")}</div></div></section>
${lies.length > 1 ? `<section class="sec0"><div class="cad pile g48"><h2 class="t2">Dans les carrousels</h2><ul class="grilleC">${lies.map((c) => `<li><a href="${c.page}" class="pile g12">${couvertureCarrousel(c)}<span class="pt">${T(dateCourte(c.jour, false))}</span><span class="t4">${T(c.titre)}</span></a></li>`).join("")}</ul></div></section>` : ""}
${bandeLettre()}`,
  };
}

// ---------- Notions
const LECTURE = 210; // mots par minute
export function notion(x) {
  const e = x.episode, definir = creerDefinisseur(glossaire, x);
  const mots = [x.definition, ...x.sections.map((s) => s[1]), x.aSavoir].join(" ").split(/\s+/).length;
  const minutes = Math.max(1, Math.round(mots / LECTURE));
  const outil = x.outil && OUTILS.find((o) => o.slug === x.outil);
  const suite = e?.suivant?.notion;
  const liees = x.liees.map(n).filter((y) => y !== suite).slice(0, suite ? 4 : 5);
  const crypto = x.slug === "cryptomonnaies";
  const adresse = `${site.url}${x.url}`;
  const video = e?.video, resume = cheminResume(x), audio = audios.find((a) => a.notion === x.slug);
  const lecteur = e ? `<div class="pile g16"><div class="video" data-video="${video?.id ?? ""}" data-titre="${T(`Épisode ${e.n} : ${x.nom}`)}">${couvertureEpisode(e, "r20 r916", "320px", `Couverture de l'épisode ${e.n} : ${x.nom}`)}${video ? `<a class="bt or" href="${video.url}" rel="noopener">${ico.lire}<span>${T("Regarder l'épisode")}</span></a>` : `<a class="bt or" href="${site.reseaux[0].url}" rel="noopener"><span>Voir sur Instagram</span></a>`}</div>
<p class="pt">${T(video ? "La lecture charge YouTube : rien n'est chargé avant ton clic." : `Épisode ${e.n}, déjà sur Instagram. Il arrive bientôt sur YouTube.`)}</p></div>` : "";
  return {
    url: x.url, actif: "explorer", article: true, scripts: ["notion"], partageTexte: x.h1, partageCle: x.slug,
    ariane: [["/explorer/", "Comprendre"], [`/${x.rubrique}/`, x.rubriqueNom], x.nom],
    titre: x.titreSeo, titreCourt: x.h1, description: x.description, notion: x,
    donnees: [
      { "@type": "Article", headline: x.h1, description: x.description, url: adresse, inLanguage: "fr", isAccessibleForFree: true, articleSection: x.rubriqueNom, author: { "@type": "Organization", name: site.nom, url: `${site.url}/` }, publisher: editeurLd },
      { "@type": "FAQPage", mainEntity: x.faq.map(([q, r]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: r } })) },
      ...(video ? [{ "@type": "VideoObject", name: video.titre, description: x.description, thumbnailUrl: `${site.url}${e.couverture.src}`, uploadDate: video.horodatage, embedUrl: `https://www.youtube-nocookie.com/embed/${video.id}`, transcript: e.texte }] : []),
    ],
    corps: `<article data-notion="${x.slug}">
<p class="impression cad" aria-hidden="true"><span class="logo">limpide<i>.</i></span><span>${T(adresse.replace(/^https?:\/\//, ""))}</span></p>
<section class="sec tetp court"><div class="cad pile g32">${fil([["/", "Accueil"], [`/${x.rubrique}/`, x.rubriqueNom], x.nom])}
<div class="duo fin"><div class="pile g24"><h1 class="t1b">${T(x.h1)}</h1><p class="chapo">${T(x.definition)}</p><p class="pt">${T([`Vérifié en ${x.verifie}`, `${minutes} ${minutes > 1 ? "minutes" : "minute"} de lecture`, e ? `épisode ${e.n}` : ""].filter(Boolean).join(" · "))}</p></div>
${e?.cadre ? image(e.couverture.objet.src, `${e.alt} : l'image de l'épisode ${e.n}`, { srcset: e.couverture.objet.srcset, sizes: "(min-width: 700px) 600px, 92vw", classe: "r20 r1079 sans-impression", vite: true }) : `<div class="affiche sans-impression" aria-hidden="true"><span class="geant">${T(x.chiffres[0][0])}</span><span class="t4">${T(majuscule(x.chiffres[0][1]))}</span></div>`}</div>
${audio ? `<div class="pile g8 sans-impression"><p class="demi">${T(`Écouter, ${Math.max(1, Math.round(audio.duree / 60))} min`)}</p><audio controls preload="none" src="${audio.fichier}"></audio></div>` : ""}${actions({ url: x.url, titre: x.h1, ecoute: !audio, partie: "haut" })}</div></section>
<section class="pan enbref"><div class="cad"><h2 class="vh">En bref</h2><dl class="trio">${x.chiffres.map(([c, l]) => `<div class="pile g8"><dt class="txt">${T(majuscule(l))}</dt><dd class="geant chiffre">${T(c)}</dd></div>`).join("")}</dl></div></section>
<section class="sec"><div class="cad duo13 debut-grille">
<aside class="pile g32 sans-impression"><nav aria-label="Sommaire" class="pile sommaire"><h2 class="t4">Dans cette page</h2>${x.sections.map((s, i) => `<a href="#partie-${i + 1}">${T(s[0])}</a>`).join("")}<a href="#quiz">${T("Vrai ou faux ?")}</a><a href="#questions">Questions fréquentes</a></nav>
${lecteur}${resume ? `<div class="pile g12 resume"><h2 class="t4">${T("Le résumé en image")}</h2><a href="${resume}" download="limpide-${x.slug}.jpg">${image(resume, `Résumé de la notion ${x.nom} : la définition, trois chiffres et la phrase à retenir.`, { classe: "r16", l: 1080, h: 1350 })}</a><a class="lien debut t16" href="${resume}" download="limpide-${x.slug}.jpg">${T("Télécharger l'image")}</a></div>` : ""}</aside>
<div class="pile g48" data-lecture>${x.sections.map((s, i) => `<section id="partie-${i + 1}" class="pile g16"><h2 class="t3 titre">${T(s[0])}</h2><div class="corps">${definir(md(s[1]))}</div></section>`).join("\n")}
<section class="boite pile g12"><h2 class="t4">À savoir</h2><p class="txt">${T(x.aSavoir)}</p>${crypto ? `<p class="txt fort">${T(site.risqueCrypto)}</p>` : ""}</section>
${outil ? `<a class="boite entre milieu sans-impression" href="/outils/${outil.slug}/"><span class="pile g8"><span class="t3">${T(outil.nom)}</span><span class="txt">${T(outil.resume)}</span></span><span class="bt">${T("Ouvrir l'outil")}</span></a>` : ""}
${e ? `<section class="pile g16 sans-impression"><h2 class="t3">${T("Transcription de l'épisode")}</h2><details class="trans"><summary class="lien">Lire le texte</summary><div class="corps" data-verif="source">${paragraphes(e.texte)}</div></details></section>` : ""}</div></div></section>
<section class="sec pan sans-impression" id="quiz"><div class="cad pile g32"><h2 class="t2">${T("Vrai ou faux ?")}</h2><div class="faq" data-quiz>${x.quiz.map(([a, v, r]) => `<details data-vrai="${v}"><summary>${T(a)}</summary><p class="txt"><strong>${v ? "Vrai." : "Faux."}</strong> ${T(r)}</p></details>`).join("")}</div></div></section>
<section class="sec sans-impression" id="questions"><div class="cad duo31">${faq(x.faq)}
<div class="pile g24"><h2 class="t3">Continuer</h2><div class="rg">${suite ? ligneLien(suite.url, suite.nom, `Épisode suivant · ${e.suivant.n}`) : ""}${liees.map((y) => ligneLien(y.url, y.nom, `${y.chiffres[0][0]} · ${y.chiffres[0][1]}`)).join("")}</div></div></div></section>
<section class="sec0"><div class="cad pile g24"><button type="button" class="bt debut sans-impression" data-lu aria-pressed="false" hidden>Marquer comme lue</button>${actions({ url: x.url, titre: x.h1, partie: "bas" })}${sources(x.sources, x.verifie)}</div></section></article>`,
  };
}

// Transcription découpée aux articulations du script.
export const paragraphes = (texte) =>
  texte.replace(/ (?=(?:Un|Deux|Trois|Quatre|Cinq)(?:\.| :)|Retiens|Ton score|Envoie|Abonne-toi|Et abonne-toi|Enregistre|Le revers)/g, "\n").split("\n").map((p) => `<p>${T(p)}</p>`).join("");
