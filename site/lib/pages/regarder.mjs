// Épisodes et carrousels.
import { T, fil, tetePage, bandeLettre, image, couvertureEpisode, couvertureCarrousel, ligneLien, actions } from "../composants.mjs";
import { episodes, carrousels, FORMATS } from "../donnees.mjs";
import { majuscule } from "../texte.mjs";
import { dateCourte, dateLongue, moisAnnee } from "../dates.mjs";
import * as site from "../site.mjs";
import { editeurLd } from "../gabarit.mjs";

export function pageEpisodes() {
  return {
    url: "/episodes/", actif: "episodes", ariane: ["Épisodes"], scripts: ["filtre"],
    titre: "Vidéos de finance : une notion par épisode, en 45 s",
    description: "Tous les épisodes Limpide : vrai ou faux, duel, schéma ou 3 choses à savoir. Une notion de finance en vidéo, avec transcription et sources.",
    corps: `${tetePage(["Épisodes"], "Une notion, 45 secondes", `${episodes.length} épisodes sortis, trois nouveaux par semaine. Chacun a sa transcription et ses sources.`, `<div class="rang g8" role="group" aria-label="Filtrer par format" data-filtre="format" hidden><button type="button" class="fi on" aria-pressed="true" data-v="">Tous</button>${Object.entries(FORMATS).map(([k, n]) => `<button type="button" class="fi" aria-pressed="false" data-v="${k}">${T(n)}</button>`).join("")}</div><p class="vh" role="status" data-compte></p>`)}
<section class="sec0"><div class="cad"><ul class="grilleE">${episodes.map((e) => `<li data-format="${e.format}"><a href="${e.notion.url}" class="pile g12">${couvertureEpisode(e)}<span class="pile g4"><span class="t4 t18">${T(e.notion.nom)}</span><span class="pt">${T(`Épisode ${e.n} · ${e.formatNom}`)}</span></span></a></li>`).join("")}</ul></div></section>
<section class="sec0"><div class="cad"><div class="boite entre milieu"><p class="t3">${T("Tu préfères l'actualité ?")}</p><a class="bt li" href="/carrousels/">Voir les carrousels</a></div></div></section>${bandeLettre()}`,
  };
}

export function pageCarrousels() {
  const [premier, ...autres] = carrousels;
  const parMois = {};
  for (const c of autres) (parMois[c.jour.slice(0, 7)] ??= []).push(c);
  return {
    url: "/carrousels/", actif: "episodes", ariane: ["Carrousels"],
    titre: "Actualité économique : les carrousels du jour",
    description: "L'actualité de l'argent en 7 images : décision, chiffre, effet pour toi. Un carrousel par jour, avec le texte complet et les sources.",
    corps: `${tetePage(["Carrousels"], "L'argent du jour, en 7 images", "Un carrousel chaque jour : la décision, le chiffre, l'effet pour toi. Le texte complet accompagne les images.")}
<section class="sec0"><div class="cad duo milieu"><a href="${premier.page}">${couvertureCarrousel(premier, "r20 r45 m560", "(min-width: 700px) 560px, 92vw", `Couverture : ${premier.titre}`)}</a><div class="pile g24"><p class="pt">${T(majuscule(dateLongue(premier.jour, true)))}</p><h2 class="t2">${T(premier.titre)}</h2><a class="bt or debut" href="${premier.page}">Lire les ${premier.slides.length} images</a></div></div></section>
${Object.entries(parMois).map(([m, liste], i) => `<section class="${i % 2 ? "sec" : "sec pan"}"><div class="cad pile g48"><h2 class="t2">${T(majuscule(moisAnnee(`${m}-01`)))}</h2><ul class="grilleC">${liste.map((c) => `<li><a href="${c.page}" class="pile g12">${couvertureCarrousel(c)}<span class="pile g4"><span class="pt">${T(dateCourte(c.jour, false))}</span><span class="t4 t18">${T(c.titre)}</span></span></a></li>`).join("")}</ul></div></section>`).join("\n")}${bandeLettre()}`,
  };
}

// Texte d'une image : titre, explication, repère (exemple ou « pour toi »), points du mémo.
function texteImage(x) {
  if (!x) return "";
  return `${x.surtitre ? `<p class="pt">${T(x.surtitre)}</p>` : ""}<h2 class="t2 diapo">${T(x.titre)}</h2>${x.texte ? `<p class="chapo">${T(x.texte)}</p>` : ""}${x.points ? `<ul class="corps points">${x.points.map((p) => `<li>${T(p)}</li>`).join("")}</ul>` : ""}${x.exemple ? `<p class="txt"><strong>${T(`${x.repere} : `)}</strong>${T(x.exemple)}</p>` : ""}${x.sources ? `<p class="pt">${T(`Sources : ${x.sources}`)}</p>` : ""}`;
}

export function carrousel(c, i) {
  const veille = carrousels[i + 1], lendemain = carrousels[i - 1], n = c.slides.length;
  const avecTexte = c.images.length === n - 1;
  const premier = c.images[0]?.texte ?? "";
  const resume = avecTexte ? `${c.titre} : ${c.images.slice(0, 3).map((x) => x.titre).join(" ; ")}.` : `${c.titre}. Le carrousel Limpide du ${dateLongue(c.jour)}, en ${n} images, avec ses sources.`;
  const description = resume.length > 158 ? `${resume.slice(0, 155).replace(/\s+\S*$/, "")}…` : resume;
  const adresse = `${site.url}${c.page}`;
  return {
    url: c.page, actif: "episodes", article: true, scripts: ["carrousel"], partageTexte: `Le carrousel du ${dateLongue(c.jour).replace(/ \d{4}$/, "")}`, partageCle: c.id, couvertureFichier: c.couverture.srcset.split(", ").at(-1).split(" ")[0],
    ariane: [["/carrousels/", "Carrousels"], dateLongue(c.jour)],
    titre: `${c.titre} | Limpide`, titreCourt: c.titre, description,
    donnees: [{ "@type": "Article", headline: c.titre, description, url: adresse, datePublished: c.horodatage, inLanguage: "fr", isAccessibleForFree: true, image: c.slides.map((s) => `${site.url}${s.src}`), author: { "@type": "Organization", name: site.nom, url: `${site.url}/` }, publisher: editeurLd }],
    corps: `<article><section class="sec tetp"><div class="cad pile g32"><div class="pile g16">${fil([["/", "Accueil"], ["/carrousels/", "Carrousels"], dateLongue(c.jour)])}<h1 class="t1b">${T(c.titre)}</h1><p class="pt">${T(`${majuscule(dateLongue(c.jour, true))} · ${n} images`)}</p>${c.crypto ? `<p class="txt fort">${T(site.risqueCrypto)}</p>` : ""}</div>
<div class="lecteur" data-carrousel><ol class="diapos" data-verif="source">${c.slides.map((s, k) => `<li id="image-${k + 1}">${image(s.src, s.alt || (k === 0 ? `Couverture : ${c.titre}` : `Image ${k + 1}${avecTexte ? ` : ${c.images[k - 1].titre}. Le texte se trouve à côté.` : ` du carrousel « ${c.titre} »`}`), { srcset: s.srcset, sizes: "(min-width: 700px) 600px, 92vw", classe: "r20 r45", l: 1080, h: 1350, vite: k === 0 })}<div class="pile g16 cote">${k === 0 ? `<p class="pt">${T(`Image 1 sur ${n}`)}</p><h2 class="t2 diapo">${T(c.titre)}</h2>${avecTexte ? `<ul class="corps points">${c.images.slice(0, -1).map((x) => `<li>${T(x.titre)}</li>`).join("")}</ul>` : `<p class="chapo">${T("Le texte de ce carrousel se lit sur les images.")}</p>`}` : avecTexte ? texteImage(c.images[k - 1]) : ""}</div></li>`).join("\n")}</ol>
<div class="commandes" data-commandes hidden><div class="barre" aria-hidden="true">${c.slides.map(() => "<span></span>").join("")}</div><div class="rang"><button type="button" class="bt li" data-avant>${T("Précédente")}</button><button type="button" class="bt or" data-apres>Suivante</button><button type="button" class="lien nu" data-tout aria-pressed="false">Tout afficher</button><p class="pt" role="status" data-position></p></div></div></div>
${actions({ url: c.page, titre: c.titre, imprimer: false })}</div></section>
<section class="sec pan"><div class="cad duo"><div class="pile g24"><h2 class="t3">Pour aller plus loin</h2><div class="rg">${(c.proches.length ? c.proches.map((x) => ligneLien(x.url, x.nom, `${x.chiffres[0][0]} · ${x.chiffres[0][1]}`)) : [ligneLien("/explorer/", "Toutes les notions", "Cherche un mot, un sujet, un outil")]).join("")}</div></div>
<div class="pile g24"><h2 class="t3">Les carrousels voisins</h2><div class="paire">${[[veille, "Avant"], [lendemain, "Après"]].filter(([x]) => x).map(([x, m]) => `<a href="${x.page}" class="pile g12">${couvertureCarrousel(x)}<span class="pt">${T(`${m} · ${dateCourte(x.jour, false)}`)}</span><span class="t4 t18">${T(x.titre)}</span></a>`).join("")}</div></div></div></section>
<section class="pied-page"><div class="cad pile g12"><p class="pt">${T(`${site.mention} Contenu publié le ${dateLongue(c.jour)} : les chiffres et les règles peuvent avoir changé depuis.`)}</p><p class="pt"><a class="lien" href="${c.url}" rel="noopener">Voir la publication sur Instagram</a></p></div></section></article>`,
  };
}
