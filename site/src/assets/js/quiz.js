// Quiz de niveau : douze affirmations tirées au sort, deux par rubrique.
import { un, creer, adresse, memoire } from "./outillage.js";
const zone = un("[data-quiz-niveau]");
const NIVEAUX = [[0, "Premiers pas", "Les bases d'abord. Le parcours Débuter tient en cinq étapes.", "/debuter/", "Commencer ici"], [6, "En route", "Tu connais les grandes idées. Un parcours par thème comblera les trous.", "/parcours/", "Choisir un parcours"], [9, "À l'aise", "Les principes sont là. Les outils te feront passer aux chiffres.", "/outils/", "Voir les outils"], [11, "Très à l'aise", "Peu de choses t'échappent. Les dossiers suivent l'actualité.", "/dossiers/", "Lire les dossiers"]];
const NOMS = { epargne: "Épargne", bourse: "Bourse", impots: "Impôts", "credit-logement": "Crédit et logement", retraite: "Retraite", quotidien: "Quotidien" };
const melanger = (l) => { const t = [...l]; for (let i = t.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; } return t; };
if (zone) {
  let tout = [];
  const accueil = (erreur) => zone.replaceChildren(creer("h2", { class: "t2" }, "On commence ?"), creer("p", { class: "chapo" }, erreur || "Deux questions par domaine. Compte trois minutes."), creer("button", { type: "button", class: "bt or debut", onclick: lancer }, erreur ? "Réessayer" : "Commencer"));
  async function lancer() {
    try { tout = tout.length ? tout : await fetch(adresse("/quiz.json")).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }); } catch { return accueil("Le quiz demande une connexion la première fois."); }
    const parRubrique = Object.groupBy ? Object.groupBy(tout, (q) => q.c) : tout.reduce((o, q) => { (o[q.c] ??= []).push(q); return o; }, {});
    jouer(melanger(Object.values(parRubrique).flatMap((l) => { const m = melanger(l), un1 = m[0]; return [un1, m.find((q) => q.s !== un1.s) ?? m[1]]; })));
  }
  function jouer(questions) {
    let i = 0; const reponses = [];
    const poser = () => {
      const q = questions[i], retour = creer("div", { class: "pile g12", role: "status" });
      const barre = creer("div", { class: "barre haute" }, ...questions.map((_, k) => creer("span", { class: k < i ? "p" : "" }))); barre.setAttribute("aria-hidden", "true");
      const juger = (x) => {
        const ok = x === q.v; reponses.push({ ...q, ok }); boutons.forEach((b) => (b.disabled = true));
        const suite = creer("button", { type: "button", class: "bt debut", onclick: () => { i++; i < questions.length ? poser() : finir(); } }, i + 1 < questions.length ? "Question suivante" : "Voir ton niveau");
        retour.replaceChildren(creer("p", { class: "gros" }, ok ? "Exact." : "Raté."), creer("p", { class: "chapo" }, q.r), suite); suite.focus();
      };
      const boutons = [true, false].map((x) => creer("button", { type: "button", class: x ? "bt" : "bt li", onclick: () => juger(x) }, x ? "Vrai" : "Faux"));
      zone.replaceChildren(barre, creer("p", { class: "pt" }, `Question ${i + 1} sur ${questions.length} · ${NOMS[q.c]}`), creer("h2", { class: "t3" }, q.q), creer("div", { class: "rang" }, ...boutons), retour);
      boutons[0].focus({ preventScroll: i === 0 });
    };
    const finir = () => {
      const score = reponses.filter((r) => r.ok).length, [, nom, texte, u, lien] = NIVEAUX.filter(([min]) => score >= min).at(-1), rates = reponses.filter((r) => !r.ok), ancien = memoire.lire("niveau", null);
      memoire.ecrire("niveau", { score: Math.max(score, ancien?.score ?? 0), le: Date.now() });
      const domaines = Object.keys(NOMS).map((c) => { const l = reponses.filter((r) => r.c === c); return creer("div", {}, creer("dt", {}, NOMS[c]), creer("dd", {}, `${l.filter((r) => r.ok).length} / ${l.length}`)); });
      zone.replaceChildren(creer("p", { class: "geant" }, `${score} / ${questions.length}`), creer("h2", { class: "t2" }, nom), creer("p", { class: "chapo" }, texte), creer("div", { class: "rang" }, creer("a", { class: "bt or", href: adresse(u) }, lien), creer("button", { type: "button", class: "bt li", onclick: lancer }, "Rejouer")), creer("dl", { class: "lignes" }, ...domaines),
        ...(rates.length ? [creer("h3", { class: "t3" }, "À relire"), creer("div", { class: "rg" }, ...[...new Map(rates.map((r) => [r.s, r])).values()].map((r) => creer("a", { class: "pile g8 lg", href: adresse(r.u) }, creer("span", { class: "t4" }, r.n), creer("span", { class: "pt" }, r.r))))] : []));
      zone.focus();
    };
    poser();
  }
  accueil();
}
