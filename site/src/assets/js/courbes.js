// Lecture des courbes : la valeur suit le doigt, la souris ou les flèches du clavier.
import { un, tous } from "./outillage.js";
const fmt = (n) => `${n < 0 ? "−" : ""}${String(Math.abs(n)).replace(".", ",")}\u00a0%`;
const MOIS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
for (const fig of tous("[data-courbe]")) {
  const { debut, fin, lignes, annees } = JSON.parse(fig.dataset.courbe), lecture = un("[data-lecture-courbe]", fig), repos = lecture.textContent;
  const enAnnee = (j) => { const [a, m, d] = j.split("-").map(Number); return a + (m - 1) / 12 + (d - 1) / 365; }, maintenant = enAnnee(new Date().toISOString().slice(0, 10));
  for (const svg of tous("svg.courbe", fig)) {
    const [g, d] = svg.dataset.marges.split(" ").map(Number), l = svg.viewBox.baseVal.width, viseur = un(".viseur", svg); let a = Math.min(maintenant, fin);
    svg.setAttribute("tabindex", "0");
    const montrerA = (annee) => {
      a = Math.min(Math.max(debut, annee), Math.min(fin - 0.001, maintenant)); const an = Math.floor(a), m = Math.floor((a - an) * 12), x = g + ((a - debut) / (fin - debut)) * (l - g - d);
      viseur.setAttribute("x1", x); viseur.setAttribute("x2", x); viseur.setAttribute("visibility", "visible");
      const parts = lignes.map(([nom, s]) => `${nom} ${fmt(s.filter(([j]) => enAnnee(j) <= a + 1e-6).at(-1)?.[1] ?? s[0][1])}`), an2 = annees.map(([nom, s]) => { const v = s.find(([y]) => y === an); return v ? `${nom} ${fmt(v[1])}` : `${nom} à venir`; });
      lecture.textContent = `${MOIS[m]} ${an} : ${[...parts, ...an2].join(" · ")}`;
    };
    const quitter = () => { viseur.setAttribute("visibility", "hidden"); lecture.textContent = repos; };
    svg.addEventListener("pointermove", (e) => { const r = svg.getBoundingClientRect(); montrerA(debut + (((e.clientX - r.left) / r.width) * l - g) / (l - g - d) * (fin - debut)); });
    svg.addEventListener("pointerleave", quitter); svg.addEventListener("blur", quitter); svg.addEventListener("focus", () => montrerA(a));
    svg.addEventListener("keydown", (e) => { const pas = { ArrowLeft: -1 / 12, ArrowRight: 1 / 12, PageDown: -1, PageUp: 1 }[e.key]; if (pas) { e.preventDefault(); montrerA(a + pas); } });
  }
}
