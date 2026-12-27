// Bilan en dix questions : tout se calcule dans la page. Les réponses peuvent être gardées sur l'appareil, sur demande.
import { un, tous, montrer, memoire, creer } from "./outillage.js";
const zone = un("[data-bilan]");
if (zone) {
  const form = un("form", zone), questions = tous("fieldset", form), voir = un("[data-voir]", zone), reste = un("[data-reste]", zone), resultat = un("[data-resultat]", zone);
  zone.classList.add("actif"); montrer(voir);
  const reponse = (f) => un("input:checked", f);
  const maj = () => { const n = questions.filter((f) => !reponse(f)).length; reste.textContent = n ? `Encore ${n} ${n > 1 ? "questions" : "question"}` : "Tout est rempli"; };
  const garde = memoire.lire("bilan", null);
  if (garde?.r) questions.forEach((f) => { const v = garde.r[f.dataset.cle], c = un(`input[value="${v}"]`, f); if (c) c.checked = true; });
  form.addEventListener("change", maj); maj();
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const vide = questions.find((f) => !reponse(f)); if (vide) { un("input", vide).focus(); reste.textContent = "Il manque une réponse ici."; return; }
    const lignes = questions.map((f, i) => { const note = Number(reponse(f).value); return { i, note, q: un("legend", f).textContent, texte: un(`[data-note="${note}"]`, f).textContent, liens: tous(".textes a", f).map((a) => a.cloneNode(true)) }; });
    const total = lignes.reduce((s, l) => s + l.note, 0), faire = lignes.filter((l) => l.note < 2).sort((a, b) => a.note - b.note || a.i - b.i), fait = lignes.filter((l) => l.note === 2);
    const carte = (l, k) => creer("li", {}, creer("div", { class: "duo13" }, creer("div", { class: "pile g8" }, creer("span", { class: "gros" }, String(k + 1)), creer("span", { class: "fort" }, l.note === 0 ? "À faire en premier" : "À compléter")), creer("div", { class: "pile g12" }, creer("h3", { class: "t4" }, l.q), creer("p", { class: "txt" }, l.texte), creer("div", { class: "rang g8 sans-impression" }, ...l.liens))));
    const garder = creer("button", { type: "button", class: "bt li pe", onclick: () => { const ok = memoire.ecrire("bilan", { le: Date.now(), total, r: Object.fromEntries(questions.map((f) => [f.dataset.cle, reponse(f).value])) }); garder.textContent = ok ? "Gardé sur cet appareil" : "Stockage indisponible"; } }, "Garder sur cet appareil");
    const avant = garde && Number.isFinite(garde.total) ? `La dernière fois, le ${new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" }).format(garde.le)} : ${garde.total} sur 20.` : "";
    resultat.replaceChildren(
      creer("div", { class: "boite pile g16" }, creer("h2", { class: "t2" }, "Ton bilan"), creer("p", { class: "geant moyen" }, `${total} / 20`), creer("p", { class: "chapo" }, faire.length ? `${fait.length} ${fait.length > 1 ? "points sont" : "point est"} en place. Commence par le premier de la liste, un seul à la fois.` : "Tout est en place. Refais ce bilan dans un an, ou après un grand changement."), avant ? creer("p", { class: "txt" }, avant) : null),
      ...(faire.length ? [creer("h2", { class: "t2" }, "Par quoi commencer"), creer("ol", { class: "rg etapes" }, ...faire.map(carte))] : []),
      ...(fait.length ? [creer("h2", { class: "t3" }, "Déjà en place"), creer("ul", { class: "corps points" }, ...fait.map((l) => creer("li", {}, l.texte)))] : []),
      creer("div", { class: "rang sans-impression" }, creer("button", { type: "button", class: "bt pe", onclick: () => window.print() }, "Imprimer le bilan"), garder, creer("button", { type: "button", class: "bt li pe", onclick: () => { form.reset(); montrer(resultat, false); montrer(form); maj(); un("input", form).focus(); } }, "Recommencer")),
      creer("p", { class: "pt" }, "Repères généraux, calculés dans ton navigateur. Information générale, pas un conseil en investissement."),
    );
    montrer(form, false); montrer(resultat); resultat.focus(); resultat.scrollIntoView({ block: "start" });
  });
}
