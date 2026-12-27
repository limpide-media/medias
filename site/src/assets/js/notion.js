// Page d'une notion : vidéo au clic et quiz vrai ou faux.
import { un, tous, creer, montrer } from "./outillage.js";
import { noter, etat } from "./progres.js";

for (const v of tous("[data-video]")) {
  const { video, titre } = v.dataset, bouton = un("a.bt", v);
  if (!/^[A-Za-z0-9_-]{11}$/.test(video) || !bouton) continue;
  bouton.addEventListener("click", (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const cadre = creer("iframe", { src: `https://www.youtube-nocookie.com/embed/${video}?autoplay=1&rel=0&playsinline=1`, title: titre, allow: "autoplay; encrypted-media; picture-in-picture; fullscreen", allowFullscreen: true, referrerPolicy: "strict-origin-when-cross-origin" });
    v.replaceChildren(cadre); v.classList.add("lue"); cadre.focus();
  });
}

// Marque la notion comme lue, à la main ou en terminant le quiz.
const article = un("[data-notion]"), bLu = un("[data-lu]");
function majLu() { if (!bLu || !article) return; const oui = article.dataset.notion in etat().lus; bLu.setAttribute("aria-pressed", oui); bLu.textContent = oui ? "Notion lue" : "Marquer comme lue"; }
if (bLu && article) { montrer(bLu); majLu(); bLu.addEventListener("click", () => { const s = article.dataset.notion; noter((p) => { if (s in p.lus) delete p.lus[s]; else p.lus[s] = null; }); majLu(); }); }

const quiz = un("[data-quiz]");
if (quiz) {
  const questions = tous("details", quiz).map((d) => ({ q: un("summary", d).textContent, vrai: d.dataset.vrai === "true", r: un("p", d).childNodes[1].textContent.trim() }));
  let i = 0, score = 0;
  const texte = creer("p", { class: "t3 enonce" }), geant = creer("span", { class: "geant" }), detail = creer("p", { class: "chapo" }), etat = creer("div", { class: "pile g16 verdict", role: "status" }, geant, detail);
  const boutons = [true, false].map((x) => creer("button", { type: "button", class: x ? "bt" : "bt li", onclick: () => juger(x) }, x ? "Vrai" : "Faux"));
  const suite = creer("button", { type: "button", class: "bt li pe debut", hidden: true, onclick: () => { i++; i < questions.length ? poser(true) : finir(); } }, "Question suivante");
  const refaire = creer("button", { type: "button", class: "bt li pe debut", hidden: true, onclick: () => { i = score = 0; poser(true); } }, "Recommencer");
  const poser = (focus) => { texte.textContent = questions[i].q; geant.textContent = `${i + 1} / ${questions.length}`; detail.textContent = "Réponds, puis lis l’explication."; boutons.forEach((b) => { b.hidden = false; b.disabled = false; }); suite.hidden = refaire.hidden = true; if (focus) boutons[0].focus(); };
  const juger = (x) => { const ok = x === questions[i].vrai; if (ok) score++; geant.textContent = ok ? "Exact." : "Raté."; detail.textContent = questions[i].r; boutons.forEach((b) => (b.disabled = true)); suite.textContent = i + 1 < questions.length ? "Question suivante" : "Voir ton score"; suite.hidden = false; suite.focus(); };
  const finir = () => { const s = un("[data-notion]")?.dataset.notion; if (s) { noter((p) => { p.lus[s] = Math.max(score, p.lus[s] ?? 0); }); majLu(); } texte.textContent = "C’est terminé."; geant.textContent = `${score} / ${questions.length}`; detail.textContent = score === questions.length ? "Sans faute. La notion suivante t’attend plus bas." : "Relis les explications, puis recommence quand tu veux."; boutons.forEach((b) => (b.hidden = true)); suite.hidden = true; refaire.hidden = false; refaire.focus(); };
  quiz.replaceWith(creer("div", { class: "duo milieu quiz" }, creer("div", { class: "pile g24" }, texte, creer("div", { class: "rang" }, ...boutons)), creer("div", { class: "pile g16" }, etat, suite, refaire)));
  poser(false);
}
