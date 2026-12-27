// Émission longue, dossiers par sujet, courbes de taux, questions de lecteurs, téléchargement de l'application, invitation à la newsletter.
import { T, md, fil, tetePage, bandeLettre, ligneLien, actions, sources, objet, chiffres3, couvertureCarrousel, couvertureEpisode, image } from "../composants.mjs";
import { parSlug, carrousels, episodes } from "../donnees.mjs";
import { OUTILS } from "./outils.mjs";
import { emission, numeros } from "../../contenus/emission.mjs";
import { dossiers } from "../../contenus/dossiers.mjs";
import { questionsLecteurs } from "../../contenus/questions-lecteurs.mjs";
import * as series from "../../contenus/courbes.mjs";
import { grapheEpargne, grapheBce, taux as fmtTaux } from "../graphiques.mjs";
import { qrSvg } from "../../src/assets/js/qr.js";
import { dateCourte, dateLongue } from "../dates.mjs";
import { cherchable, majuscule } from "../texte.mjs";
import * as site from "../site.mjs";
import { editeurLd } from "../gabarit.mjs";

const notionLigne = (s) => { const n = parSlug[s]; if (!n) throw new Error(`notion inconnue « ${s} »`); return ligneLien(n.url, n.nom, `${n.chiffres[0][0]} · ${n.chiffres[0][1]}`); };
const outilLigne = (s) => { const o = OUTILS.find((x) => x.slug === s); if (!o) throw new Error(`outil inconnu « ${s} »`); return ligneLien(`/outils/${o.slug}/`, `Outil : ${o.nom}`, o.resume); };

// ---------- L'émission : visible en ligne dès qu'un épisode a son identifiant YouTube ; toujours visible dans l'aperçu de travail.
for (const x of numeros) if (x.video && !/^[A-Za-z0-9_-]{11}$/.test(x.video)) throw new Error(`émission ${x.n} : identifiant YouTube invalide`);
export const numerosVisibles = numeros.filter((x) => x.video || site.mode !== "production").sort((a, b) => b.n - a.n);
const EMISSION = ["/emission/", "L'émission"];
export function pageEmission() {
  if (!numerosVisibles.length) return [];
  return [{
    url: "/emission/", actif: "episodes", ariane: [["/episodes/", "Regarder"], "L'émission"], partageTexte: emission.nom, indexer: numerosVisibles.some((x) => x.video), titre: "« Et pour moi, ça change quoi ? » : l'émission Limpide", titreCourt: emission.nom, description: "L'émission longue de Limpide : une décision économique, une question simple et la réponse en quelques minutes, avec exemples, calculs et sources.",
    corps: `${tetePage([["/episodes/", "Regarder"], "L'émission"], emission.nom, emission.chapo)}<section class="sec0"><div class="cad"><div class="rg">${numerosVisibles.map((x) => `<a href="/emission/${x.slug}/" class="rangee milieu"><span class="pile g8"><span class="pt">${T(`Épisode ${x.n}${x.sortie ? ` · ${dateLongue(x.sortie)}` : ""}`)}</span><span class="t3">${T(x.titre)}</span></span><span class="txt">${T(x.reponse)}</span></a>`).join("")}</div></div></section>${bandeLettre()}`,
  }, ...numerosVisibles.map((x) => {
    const url = `/emission/${x.slug}/`;
    return {
      url, actif: "episodes", article: true, scripts: ["notion"], indexer: Boolean(x.video), partageTexte: x.titre, partageCle: `emission-${x.n}`, ariane: [["/episodes/", "Regarder"], EMISSION, `Épisode ${x.n}`], titre: x.titreSeo, titreCourt: x.titre, description: x.description,
      donnees: x.video ? [{ "@type": "VideoObject", name: x.titre, description: x.description, uploadDate: x.sortie, thumbnailUrl: `https://i.ytimg.com/vi/${x.video}/hqdefault.jpg`, embedUrl: `https://www.youtube-nocookie.com/embed/${x.video}`, publisher: editeurLd }] : [],
      corps: `<section class="sec tetp"><div class="cad pile g32">${fil([["/", "Accueil"], ["/episodes/", "Regarder"], EMISSION, `Épisode ${x.n}`])}<div class="duo milieu"><div class="pile g24"><h1 class="t1b">${T(x.titre)}</h1><p class="chapo">${T(x.reponse)}</p></div>${x.video ? `<div class="video large" data-video="${x.video}" data-titre="${T(x.titre)}">${objet("robinet", true)}<a class="bt or" href="https://www.youtube.com/watch?v=${x.video}" rel="noopener"><span>${T("Regarder l'épisode")}</span></a></div>` : objet("robinet", true)}</div>${x.video ? `<p class="pt">${T("La lecture charge YouTube : rien n'est chargé avant ton clic.")}</p>` : `<p class="afaire">${T("Vidéo à relier : cette page reste invisible en ligne jusqu'à sa sortie.")}</p>`}</div></section>
${chiffres3(x.chiffres)}
<section class="sec"><div class="cad duo13 debut-grille"><h2 class="t2">${T("Dans l'épisode")}</h2><ol class="rg">${x.chapitres.map(([min, t, d], i) => `<li class="pile g8 lg"><h3 class="t4">${T(`${min ? `${min} · ` : `${i + 1}. `}${t}`)}</h3><p class="txt">${T(d)}</p></li>`).join("")}</ol></div></section>
<section class="sec pan"><div class="cad duo13 debut-grille"><h2 class="t2">Pour aller plus loin</h2><div class="rg">${x.outils.map(outilLigne).join("")}${x.notions.map(notionLigne).join("")}</div></div></section>
<section class="pied-page"><div class="cad pile g24">${actions({ url, titre: x.titre, imprimer: false })}<p class="pt">${T(x.mention)}</p>${sources(x.sources, x.mois)}</div></section>`,
    };
  })];
}

// ---------- Dossiers : les carrousels et les épisodes rejoignent leur dossier par mots-clés.
const DOSSIERS = ["/dossiers/", "Dossiers"];
const contenuDossier = (d) => {
  const motifs = d.mots.map((m) => ` ${cherchable(m)}`);
  const note = (c) => { const t = ` ${cherchable(c.titre)} `, x = ` ${cherchable(c.images.map((i) => `${i.surtitre ?? ""} ${i.titre}`).join(" "))} `; return motifs.reduce((s, m) => s + (t.includes(m) ? 3 : 0) + (x.includes(m) ? 1 : 0), 0); };
  return { carrousels: carrousels.filter((c) => note(c) >= 2).slice(0, 12), episodes: episodes.filter((e) => d.notions.includes(e.notion.slug) || e.notion.liees.slice(0, 2).some((l) => d.notions.includes(l))).slice(0, 6) };
};
export function pageDossiers() {
  return {
    url: "/dossiers/", actif: "episodes", ariane: ["Dossiers"], partageTexte: "Les dossiers Limpide", titre: "Dossiers finance : BCE, budget, livrets, logement", description: "BCE, budget 2027, livrets, immobilier, retraite, Bourse : chaque dossier réunit l'actualité, les explications et les outils sur un même sujet.",
    corps: `${tetePage(["Dossiers"], "Un sujet, tout au même endroit", "L'actualité, les notions et les outils réunis. Un nouveau carrousel rejoint son dossier tout seul.")}<section class="sec0"><div class="cad"><ul class="grilleG">${dossiers.map((d) => `<li><a href="/dossiers/${d.slug}/" class="pile g16">${objet(d.couleur)}<span class="t3">${T(d.nom)}</span><span class="txt">${T(d.intro.split("\n\n")[0].split(/(?<=[.]) /)[0])}</span></a></li>`).join("")}</ul></div></section>${bandeLettre()}`,
  };
}
export function dossier(d) {
  const url = `/dossiers/${d.slug}/`, c = contenuDossier(d);
  return {
    url, actif: "episodes", partageTexte: `Dossier : ${d.nom}`, partageCle: `dossier-${d.slug}`, ariane: [DOSSIERS, d.nom], titre: d.titreSeo, titreCourt: d.nom, description: d.description,
    donnees: [{ "@type": "CollectionPage", name: d.nom, description: d.description, url: `${site.url}${url}`, inLanguage: "fr" }],
    corps: `<section class="sec tetp"><div class="cad pile g32">${fil([["/", "Accueil"], DOSSIERS, d.nom])}<div class="duo fin"><div class="pile g24"><h1 class="t1b">${T(d.nom)}</h1><div class="corps grand">${md(d.intro)}</div>${d.courbes ? `<a class="lien debut" href="/courbes/">${T("Voir les courbes depuis 2015")}</a>` : ""}</div>${objet(d.couleur, true)}</div></div></section>
<section class="sec pan"><div class="cad duo debut-grille"><div class="pile g24"><h2 class="t3">Les explications</h2><div class="rg">${d.notions.map(notionLigne).join("")}</div></div><div class="pile g24"><h2 class="t3">Les outils</h2><div class="rg">${d.outils.map(outilLigne).join("")}</div></div></div></section>
${c.carrousels.length ? `<section class="sec"><div class="cad pile g48"><h2 class="t2">${T("L'actualité du dossier")}</h2><ul class="grilleC">${c.carrousels.map((x) => `<li><a href="${x.page}" class="pile g12">${couvertureCarrousel(x)}<span class="pt">${T(dateCourte(x.jour, false))}</span><span class="t4 t18">${T(x.titre)}</span></a></li>`).join("")}</ul></div></section>` : ""}
${c.episodes.length ? `<section class="sec0"><div class="cad pile g48"><h2 class="t2">En vidéo</h2><div class="bande6">${c.episodes.map((e) => `<a href="${e.notion.url}" class="pile g12">${couvertureEpisode(e, "r16 r916", "(min-width: 700px) 200px, 45vw")}<span class="legende">${T(e.notion.nom)}</span></a>`).join("")}</div></div></section>` : ""}
<section class="pied-page"><div class="cad pile g24">${actions({ url, titre: `Dossier : ${d.nom}`, imprimer: false })}<p class="pt">${T(site.mention)}</p></div></section>${bandeLettre()}`,
  };
}

// ---------- Courbes
export function courbes() {
  const { livretA, bce, inflation, majCourbes } = series, der = (l) => l.at(-1);
  const annees = [...new Set([...inflation.map(([a]) => a), 2026])].reverse(), aLa = (s, jour) => s.filter(([j]) => j <= jour).at(-1)?.[1];
  const tableau = `<div class="tab" tabindex="0" role="region" aria-label="Taux année par année"><table><thead><tr><th scope="col">${T("Au 31 décembre")}</th><th scope="col">Livret A</th><th scope="col">${T("Dépôt BCE")}</th><th scope="col">${T("Inflation de l'année")}</th></tr></thead><tbody>${annees.map((a) => `<tr><th scope="row">${a}</th><td>${T(fmtTaux(aLa(livretA, `${a}-12-31`)))}</td><td>${T(fmtTaux(aLa(bce, `${a}-12-31`)))}</td><td>${T(inflation.find(([x]) => x === a) ? fmtTaux(inflation.find(([x]) => x === a)[1]) : "à venir")}</td></tr>`).join("")}</tbody></table></div>`;
  return {
    url: "/courbes/", actif: "", scripts: ["courbes"], ariane: [["/chiffres-cles/", "Chiffres clés"], "Courbes"], partageTexte: "Livret A, inflation, BCE : les courbes depuis 2015", titre: "Taux du Livret A, inflation et BCE : les courbes", titreCourt: "Les taux en courbes, depuis 2015", description: "Le Livret A bat-il l'inflation ? Les taux du Livret A et de la BCE et l'inflation depuis 2015, en courbes et en tableau, avec leurs sources.",
    corps: `${tetePage([["/chiffres-cles/", "Chiffres clés"], "Courbes"], "Les taux, depuis 2015", "Trois séries officielles pour situer ton épargne et ton crédit. Le tableau reprend chaque valeur.", `<p class="fort">${T(`Dernière mise à jour : ${dateLongue(majCourbes)}`)}</p>`)}
<section class="sec0"><div class="cad pile g24"><h2 class="t2">${T("Le Livret A face à l'inflation")}</h2><p class="chapo">${T("En 2022 et 2023, les prix ont monté plus vite que le Livret A. En 2025, le livret est repassé devant.")}</p>
<figure class="figure pile g12" data-courbe='${JSON.stringify({ debut: series.debut, fin: series.fin, lignes: [["Livret A", livretA]], annees: [["Inflation de l’année", inflation]] })}'><div class="legendes"><span class="li2">Taux du Livret A</span><span class="lv">${T("Inflation, moyenne de l'année")}</span></div>${grapheEpargne(series)}<p class="lecture fort" data-lecture-courbe>${T(`Aujourd'hui : Livret A à ${fmtTaux(der(livretA)[1])}.`)}</p></figure></div></section>
<section class="sec pan"><div class="cad pile g24"><h2 class="t2">Le taux de la BCE</h2><p class="chapo">${T("Négatif jusqu'en 2022, à 4 % fin 2023, puis en baisse. Il remonte depuis juin 2026.")}</p>
<figure class="figure pile g12" data-courbe='${JSON.stringify({ debut: series.debut, fin: series.fin, lignes: [["Taux de dépôt", bce]], annees: [] })}'>${grapheBce(series)}<p class="lecture fort" data-lecture-courbe>${T(`Aujourd'hui : ${fmtTaux(der(bce)[1])}, depuis le ${dateLongue(der(bce)[0])}.`)}</p></figure></div></section>
<section class="sec"><div class="cad duo13 debut-grille"><h2 class="t2">Les valeurs</h2>${tableau}</div></section>
<section class="sec0"><div class="cad duo13 debut-grille"><h2 class="t2">Comprendre</h2><div class="rg">${["livret-a", "inflation", "taux-directeurs"].map(notionLigne).join("")}</div></div></section>
<section class="pied-page"><div class="cad pile g24">${actions({ url: "/courbes/", titre: "Les taux en courbes, depuis 2015", imprimer: false })}${sources("Banque de France, BCE, Insee (indice des prix, moyenne annuelle)", "décembre 2026")}</div></section>`,
  };
}

// ---------- Questions de lecteurs : la page naît avec la première vraie question.
export function pageQuestionsLecteurs() {
  if (!questionsLecteurs.length) return [];
  return [{
    url: "/questions-de-lecteurs/", actif: "explorer", ariane: [["/explorer/", "Comprendre"], "Questions de lecteurs"], partageTexte: "Vos questions, nos réponses", titre: "Questions de lecteurs sur l'argent, réponses sourcées", description: "Chaque semaine, une vraie question reçue par Limpide et sa réponse générale, avec les sources. Les prénoms sont publiés avec accord.",
    corps: `${tetePage([["/explorer/", "Comprendre"], "Questions de lecteurs"], "Tu demandes, Limpide répond", "De vraies questions, reprises avec accord. La réponse donne la règle générale.", '<a class="bt or debut" href="/contact/#sujet">Envoyer une question</a>')}<section class="sec0"><div class="cad"><ol class="rg etapes">${questionsLecteurs.map((q) => `<li><article class="duo13"><div class="pile g8"><p class="fort">${T(q.prenom || "Question anonyme")}</p><p class="pt">${T(dateLongue(q.jour))}</p></div><div class="pile g16"><h2 class="t3">${T(q.question)}</h2><div class="corps">${md(q.reponse)}</div><div class="rg">${notionLigne(q.notion)}</div><p class="pt">${T(`Sources : ${q.sources}`)}</p></div></article></li>`).join("")}</ol></div></section>`,
  }];
}

// ---------- Télécharger l'application : la page existe en ligne quand l'adresse Google Play est renseignée.
export function telecharger() {
  if (!site.googlePlay && site.mode === "production") return [];
  const adresse = site.googlePlay ?? `${site.url}/application/`;
  return [{
    url: "/application/telecharger/", actif: "application", indexer: Boolean(site.googlePlay), ariane: [["/application/", "Application"], "Télécharger"], partageTexte: "Télécharge Limpide Finance", titre: "Télécharger Limpide Finance sur Google Play", description: "Installe Limpide Finance sur ton téléphone Android : scanne le code ou ouvre Google Play. Tes données restent sur ton appareil.",
    corps: `<section class="sec tetp"><div class="cad pile g32">${fil([["/", "Accueil"], ["/application/", "Application"], "Télécharger"])}<div class="duo milieu"><div class="pile g32"><h1 class="t1b">${T("Installe Limpide Finance")}</h1><p class="chapo">${T("Sur ordinateur, scanne le code avec ton téléphone. Sur Android, ouvre directement Google Play.")}</p><a class="bt or debut" href="${adresse}" rel="noopener">Ouvrir Google Play</a>${site.googlePlay ? "" : '<p class="afaire">À relier : variable LIMPIDE_GOOGLE_PLAY.</p>'}<p class="pt">${T("Android seulement pour le moment. Aucun compte à créer.")}</p></div><div class="boite qr m420" role="img" aria-label="${T("Code à scanner pour ouvrir la page Google Play de l'application")}">${qrSvg(adresse)}</div></div></div></section>
<section class="sec pan"><div class="cad duo milieu"><div class="m300">${image("/assets/img/application/synthese.webp", "Écran de synthèse de l'application, avec des données fictives", { classe: "ecran", l: 640, h: 1385 })}</div><div class="pile g24"><h2 class="t2">Les trois premiers gestes</h2><div class="corps">${md("1. Ajoute un compte et son solde.\n2. Ajoute ce que tu dois : crédit, découvert.\n3. Regarde ton patrimoine net, puis reviens une fois par mois.")}</div></div></div></section><section class="pied-page"><div class="cad"><p class="pt">${T(site.mention)}</p></div></section>`,
  }];
}

// ---------- Inviter un proche à la newsletter : sans récompense, sans adresse saisie.
export function inviter() {
  return {
    url: "/newsletter/inviter/", actif: "", indexer: false, scripts: ["inviter"], ariane: [["/newsletter/", "Newsletter"], "Inviter un proche"], titre: "Inviter un proche à la newsletter | Limpide Finance", description: "Un lien à partager pour faire découvrir la lettre du dimanche. Aucune adresse à donner, aucune récompense, aucune publicité.",
    corps: `${tetePage([["/newsletter/", "Newsletter"], "Inviter un proche"], "Fais découvrir la lettre", "Partage le lien toi-même. Limpide ne te demande l'adresse de personne.")}
<section class="sec0"><div class="cad duo milieu"><div class="boite pile g24" data-inviter><p class="t4">Ton lien</p><p class="lien-long" data-lien-invitation>${T(`${site.url}/newsletter/`)}</p><div class="rang" data-boutons-invitation hidden><button type="button" class="bt or" data-partager-invitation>Partager</button><button type="button" class="bt li" data-copier-invitation>Copier le lien</button></div><noscript><p class="pt">${T("Copie simplement cette adresse.")}</p></noscript></div>
<div class="pile g16"><h2 class="t3">Comment ça marche</h2><div class="corps">${md("- Le lien contient un code tiré au sort sur ton appareil. Il ne dit pas qui tu es.\n- Si la personne s'inscrit, le code rejoint son inscription. Il sert à compter les invitations.\n- Aucune récompense : ta recommandation reste sincère.")}</div></div></div></section><section class="pied-page"><div class="cad"><p class="pt">${T(site.mention)}</p></div></section>`,
  };
}

export const toutes = () => [...pageEmission(), pageDossiers(), ...dossiers.map(dossier), courbes(), ...pageQuestionsLecteurs(), ...telecharger(), inviter()];
export { dossiers, majuscule };
