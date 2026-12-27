// Pages pour apprendre : parcours, quiz de niveau, parents et enseignants, conversations, portefeuille fictif.
import * as jeu from "../../contenus/bourse-jeu.mjs";
import { T, md, fil, tetePage, bandeLettre, ligneLien, actions, sources, objet, impressionTete } from "../composants.mjs";
import { parSlug, rubriques, notions } from "../donnees.mjs";
import { OUTILS } from "./outils.mjs";
import { parcours } from "../../contenus/parcours.mjs";
import { ages, seances, discussions } from "../../contenus/parents.mjs";
import * as site from "../site.mjs";

const PARCOURS = ["/parcours/", "Parcours"];
// « n:slug » → notion, « o:slug » → outil
export function etapeParcours(code) {
  const [type, s] = code.split(":"), n = type === "n" && parSlug[s], o = type === "o" && OUTILS.find((x) => x.slug === s);
  if (!n && !o) throw new Error(`parcours : étape inconnue « ${code} »`);
  return n ? { code, url: n.url, nom: n.nom, texte: n.definition.split(/(?<=[.?]) /)[0], repere: n.chiffres[0], genre: "Notion et quiz" } : { code, url: `/outils/${o.slug}/`, nom: o.nom, texte: o.resume, repere: o.exemple, genre: "Outil" };
}

export function pageParcours() {
  return {
    url: "/parcours/", actif: "explorer", scripts: ["parcours"], ariane: [["/explorer/", "Comprendre"], "Parcours"], partageTexte: "Apprends la finance, un parcours à la fois", titre: "Parcours gratuits pour apprendre la finance personnelle", description: "Épargne, budget, logement, Bourse, impôts, retraite : six parcours gratuits, une étape à la fois, avec quiz, outils et progression sur ton appareil.",
    corps: `${tetePage([["/explorer/", "Comprendre"], "Parcours"], "Apprends une chose à la fois", "Six parcours, de six ou sept étapes. Ta progression reste sur ton appareil, sans compte.", '<div class="rang"><a class="bt or" href="/debuter/">Commencer par les bases</a><a class="bt li" href="/quiz/">Tester ton niveau</a></div>')}
<section class="sec0"><div class="cad"><ul class="grilleG">${parcours.map((p) => `<li><a href="/parcours/${p.slug}/" class="pile g16" data-carte-parcours="${p.slug}" data-codes="${p.etapes.join(" ")}">${objet(p.image)}<span class="t3">${T(p.nom)}</span><span class="txt">${T(p.chapo)}</span><span class="pt" data-avance>${T(`${p.etapes.length} étapes`)}</span></a></li>`).join("")}</ul></div></section>
<section class="sec pan"><div class="cad duo13 debut-grille"><h2 class="t2">Et aussi</h2><div class="rg">${[["/quiz/", "Quiz de niveau", "Douze questions pour savoir par où commencer"], ["/portefeuille-fictif/", "Portefeuille fictif", "Dix vraies années de Bourse, sans argent réel"], ["/parents/", "Parents et enseignants", "Une fiche par âge et deux séances prêtes"], ["/parler-d-argent/", "Parler d'argent", "Les questions à poser en couple, en famille, au travail"]].map((x) => ligneLien(...x)).join("")}</div></div></section>${bandeLettre()}`,
  };
}
export function unParcours(p) {
  const url = `/parcours/${p.slug}/`, etapes = p.etapes.map(etapeParcours);
  return {
    url, actif: "explorer", scripts: ["parcours"], partageTexte: `Parcours : ${p.nom.toLowerCase()}`, partageCle: `parcours-${p.slug}`, ariane: [["/explorer/", "Comprendre"], PARCOURS, p.nom], titre: p.titreSeo, titreCourt: p.nom, description: p.description,
    donnees: [{ "@type": "ItemList", name: p.nom, itemListElement: etapes.map((e, i) => ({ "@type": "ListItem", position: i + 1, name: e.nom, url: `${site.url}${e.url}` })) }],
    corps: `<section class="sec tetp"><div class="cad pile g32">${fil([["/", "Accueil"], ["/explorer/", "Comprendre"], PARCOURS, p.nom])}<div class="duo fin"><div class="pile g24"><h1 class="t1b">${T(p.nom)}</h1><p class="chapo">${T(p.chapo)}</p>${p.risque ? `<p class="txt fort">${T("Un placement en Bourse peut faire perdre une partie du capital.")}</p>` : ""}<div class="pile g12 m640" data-avancement hidden><div class="barre haute" aria-hidden="true">${etapes.map(() => "<span></span>").join("")}</div><p class="fort" role="status"></p></div></div>${objet(p.image, true)}</div>
<ol class="rg etapes" data-parcours="${p.slug}">${etapes.map((e, i) => `<li data-code="${e.code}"><div class="duo13"><div class="pile g8"><span class="geant moyen" aria-hidden="true">${i + 1}</span><span class="pt">${T(e.genre)}</span></div><div class="pile g16"><h2 class="t3">${T(e.nom)}</h2><p class="txt">${T(e.texte)}</p><p class="fort">${T(`${e.repere[0]} · ${e.repere[1]}`)}</p><div class="rang"><a class="bt pe" href="${e.url}">${T(e.genre === "Outil" ? "Ouvrir l'outil" : "Lire la notion")}</a><button type="button" class="bt li pe" data-fait aria-pressed="false" aria-label="${T(`Marquer comme fait : ${e.nom}`)}" hidden>Marquer comme fait</button></div></div></div></li>`).join("\n")}</ol></div></section>
<section class="sec pan" data-fin hidden><div class="cad duo milieu"><div class="pile g16"><h2 class="t2">${T("Parcours terminé.")}</h2><p class="chapo">${T("Vérifie ce qui reste en mémoire, puis choisis la suite.")}</p></div><div class="rang"><a class="bt or" href="/quiz/">Passer le quiz</a><a class="bt li" href="/parcours/">Un autre parcours</a></div></div></section>
<section class="pied-page"><div class="cad pile g24">${actions({ url, titre: `Parcours : ${p.nom}`, imprimer: false })}<p class="pt">${T(site.mention)}</p></div></section>`,
  };
}

// ---------- Quiz de niveau
export const quizTout = notions.flatMap((n) => n.quiz.map(([q, v, r]) => ({ q, v, r, s: n.slug, n: n.nom, u: n.url, c: n.rubrique })));
export function pageQuiz() {
  return {
    url: "/quiz/", actif: "explorer", scripts: ["quiz"], ariane: [["/explorer/", "Comprendre"], "Quiz de niveau"], partageTexte: "Quel est ton niveau en finance ?", titre: "Quiz finance : teste ton niveau en 12 questions", titreCourt: "Quel est ton niveau en finance ?", description: `Douze affirmations, vrai ou faux, tirées de ${quizTout.length} questions sur l'épargne, la Bourse, l'impôt et le crédit. Ton niveau et la suite à lire.`,
    corps: `${tetePage([["/explorer/", "Comprendre"], "Quiz de niveau"], "Quel est ton niveau ?", `Douze affirmations, vrai ou faux, tirées au sort parmi ${quizTout.length}. À la fin : ton niveau, et quoi lire ensuite.`)}
<section class="sec0"><div class="cad"><div class="boite pile g32" data-quiz-niveau tabindex="-1"><noscript><p class="txt">${T("Le quiz demande JavaScript. Chaque notion garde ses trois questions et leurs réponses en bas de page.")}</p></noscript></div></div></section>
<section class="sec pan"><div class="cad duo13 debut-grille"><h2 class="t2">Les six domaines</h2><div class="rg">${rubriques.map((r) => ligneLien(r.url, r.nom, `${r.notions.length * 3} questions sur ${r.notions.length} notions`)).join("")}</div></div></section>
<section class="pied-page"><div class="cad pile g24">${actions({ url: "/quiz/", titre: "Quel est ton niveau en finance ?", imprimer: false })}<p class="pt">${T(site.mention)}</p></div></section>`,
  };
}

// ---------- Parents et enseignants
export function pageParents() {
  return {
    url: "/parents/", actif: "explorer", ariane: [["/explorer/", "Comprendre"], "Parents et enseignants"], partageTexte: "Apprendre l'argent aux enfants, âge par âge", titre: "Éducation financière : quoi dire à un enfant, par âge", description: "De 3 à 18 ans : une idée, trois mots, deux activités et une question par âge. Plus deux séances de 45 minutes prêtes pour la classe.",
    corps: `${impressionTete("/parents/")}${tetePage([["/explorer/", "Comprendre"], "Parents et enseignants"], "Parler d'argent aux enfants, âge par âge", "Une idée, trois mots, deux activités. Chaque fiche tient sur une page et s'imprime.", `<nav class="rang g8 sans-impression" aria-label="Âges">${ages.map((a) => `<a class="fi lienfi" href="#${a.slug}">${T(a.nom)}</a>`).join("")}</nav>`)}
<section class="sec0"><div class="cad"><div class="rg etapes">${ages.map((a) => `<section id="${a.slug}" class="fiche-age"><div class="duo13"><div class="pile g12"><h2 class="t2">${T(a.nom)}</h2><p class="chapo">${T(a.idee)}</p><p class="rang g8">${a.mots.map((m) => `<span class="fi lienfi">${T(m)}</span>`).join("")}</p></div><div class="pile g24"><div class="duo serre">${a.activites.map(([t, d]) => `<div class="tuile pile g8"><h3 class="t4">${T(t)}</h3><p class="txt">${T(d)}</p></div>`).join("")}</div><p class="txt"><strong>${T("La question à poser :")}</strong> ${T(`« ${a.question} »`)}</p><p class="txt"><strong>${T("À éviter :")}</strong> ${T(a.eviter)}</p></div></div></section>`).join("\n")}</div></div></section>
<section class="sec pan" id="classe"><div class="cad pile g48"><h2 class="t2">En classe</h2><div class="duo">${seances.map(([t, l]) => `<div class="boite pile g16"><h3 class="t3">${T(t)}</h3><div class="corps"><ul>${l.map((x) => `<li>${T(x)}</li>`).join("")}</ul></div></div>`).join("")}</div><p class="txt">${T("Le programme public EDUCFI, porté par la Banque de France, propose aussi un passeport d'éducation financière au collège.")}</p><div class="rang sans-impression"><a class="bt" href="/quiz/">Le quiz pour la classe</a><a class="bt li" href="/verifier-une-offre/">Le test des huit questions</a></div></div></section>
<section class="pied-page"><div class="cad pile g24">${actions({ url: "/parents/", titre: "L'argent expliqué aux enfants" })}${sources("Banque de France (EDUCFI), La finance pour tous", "décembre 2026")}</div></section>`,
  };
}

export function parlerArgent() {
  return {
    url: "/parler-d-argent/", actif: "guides", ariane: [["/guides/", "Guides"], "Parler d'argent"], partageTexte: "Les questions pour parler d'argent", titre: "Parler d'argent en couple, en famille ou au travail", description: "Quelles questions poser à ton conjoint, à tes parents, à un ami qui te doit de l'argent ou à ton employeur : des phrases prêtes, sans gêne.",
    corps: `${tetePage([["/guides/", "Guides"], "Parler d'argent"], "Parler d'argent sans se fâcher", "Le plus dur est la première phrase. En voici quelques-unes, pour quatre conversations.")}
<section class="sec0"><div class="cad"><div class="rg etapes">${discussions.map((d) => `<section><div class="duo13"><div class="pile g12"><h2 class="t2">${T(d.titre)}</h2><p class="chapo">${T(d.quand)}</p></div><div class="pile g24"><ul class="bulles gauche">${d.questions.map((q) => `<li>${T(q)}</li>`).join("")}</ul><p class="txt">${T(d.methode)}</p><a class="lien debut" href="${d.lien[0]}">${T(d.lien[1])}</a></div></div></section>`).join("\n")}</div></div></section>
<section class="sec pan"><div class="cad duo13 debut-grille"><h2 class="t2">Trois règles simples</h2><ul class="rg listeT3"><li>${T("Choisis un moment calme, sans écran.")}</li><li>${T("Parle de toi avant de poser une question.")}</li><li>${T("Note ce que vous décidez, avec une date pour en reparler.")}</li></ul></div></section>
<section class="pied-page"><div class="cad pile g24">${actions({ url: "/parler-d-argent/", titre: "Parler d'argent sans se fâcher", imprimer: false })}<p class="pt">${T(site.mention)}</p></div></section>`,
  };
}

// ---------- Portefeuille fictif
export function portefeuille() {
  const donnees = JSON.stringify({ annees: jeu.annees, supports: jeu.supports, inflation: jeu.inflation, evenements: jeu.evenements }).replace(/&/g, "&amp;").replace(/'/g, "&#39;").replace(/</g, "&lt;");
  const AVIS = "Exemple pédagogique, sans conseil en investissement. L'argent est fictif, les entreprises et leurs variations sont réelles. Les performances passées ne préjugent pas des performances futures.";
  const signe = (v) => `${v >= 0 ? "+" : "−"}${Math.abs(v).toFixed(1).replace(".", ",")} %`;
  return {
    url: "/portefeuille-fictif/", actif: "explorer", scripts: ["portefeuille"], ariane: [["/explorer/", "Comprendre"], PARCOURS, "Portefeuille fictif"], partageTexte: "Dix vraies années de Bourse, sans argent réel", titre: "Portefeuille fictif : dix vraies années de Bourse", titreCourt: "Portefeuille fictif", description: "10 000 € imaginaires, six supports réels, dix années de Bourse dans le désordre : un jeu pour ressentir le risque, sans argent réel ni conseil.",
    corps: `${tetePage([["/explorer/", "Comprendre"], PARCOURS, "Portefeuille fictif"], "Dix ans de Bourse, en dix clics", "10 000 € imaginaires et dix vraies années, dans le désordre. Tu répartis, tu avances, puis tu découvres l'année.", `<p class="boite t16">${T(AVIS)}</p>`)}
<section class="sec0"><div class="cad" data-portefeuille='${donnees}'><noscript><p class="boite">${T("Ce jeu demande JavaScript. Le tableau plus bas donne les mêmes chiffres.")}</p></noscript></div></section>
<section class="sec pan"><div class="cad duo13 debut-grille"><h2 class="t2">Ce que le jeu montre</h2><div class="corps">${md("- Une entreprise connue peut perdre un tiers de sa valeur en un an.\n- Répartir réduit les chocs, sans les supprimer.\n- Changer souvent de répartition coûte des frais.\n- L'inflation grignote une somme qui rapporte peu.\n\nLes années arrivent dans le désordre. À l'époque, personne ne connaissait la suite.")}<div class="rang"><a class="bt pe" href="/bourse/diversification/">La diversification</a><a class="bt li pe" href="/epargne/inflation/">${T("L'inflation")}</a></div></div></div></section>
<section class="sec"><div class="cad pile g32"><h2 class="t2">Les vrais chiffres</h2><div class="tab" tabindex="0" role="region" aria-label="Variation annuelle de chaque support"><table><thead><tr><th scope="col">Année</th>${jeu.supports.map(([n]) => `<th scope="col">${T(n)}</th>`).join("")}</tr></thead><tbody>${jeu.annees.map((a, k) => `<tr><th scope="row">${a}</th>${jeu.supports.map(([, , v]) => `<td>${T(signe(v[k]))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
<div class="corps"><p class="txt">${T(`Variation du cours sur l'année, sans les dividendes versés en plus. Pour le Livret A : taux moyen de l'année. Arrondi à une décimale. Relevé de ${jeu.releve}.`)}</p><p class="txt">${T("Les quatre entreprises sont cotées à Paris, une par secteur, par ordre alphabétique. Aucune n'a payé pour figurer ici.")}</p><p class="pt">${T("Cours : MarketScreener pour les entreprises, boerse.de pour le CAC 40. Livret A : Banque de France. Inflation : Insee.")}</p></div></div></section>
<section class="pied-page"><div class="cad pile g24">${actions({ url: "/portefeuille-fictif/", titre: "Portefeuille fictif", imprimer: false })}<p class="pt">${T(`${site.mention} Un placement en actions peut faire perdre une partie du capital.`)}</p></div></section>`,
  };
}

export const toutes = () => [pageParcours(), ...parcours.map(unParcours), pageQuiz(), pageParents(), parlerArgent(), portefeuille()];
export { parcours };
