// Courbes de taux en SVG, dessinées à la construction : une version large, une version téléphone.
// Même échelle pour les deux séries d'un graphique, une seule unité par axe.
import { T } from "./texte.mjs";

export const taux = (n) => (n === undefined ? "—" : `${n < 0 ? "−" : ""}${String(Math.abs(n)).replace(".", ",")} %`);
export const enAnnee = (jour) => { const [a, m, j] = jour.split("-").map(Number); return a + (Date.UTC(a, m - 1, j) - Date.UTC(a, 0, 1)) / (Date.UTC(a + 1, 0, 1) - Date.UTC(a, 0, 1)); };

function dessiner({ l, h, debut, fin, min, max, pas, sauts, ligne, barres = [], etiquettes, classe, nom }) {
  const g = 56, d = 76, haut = 18, bas = 38, x = (a) => g + ((a - debut) / (fin - debut)) * (l - g - d), y = (v) => haut + ((max - v) / (max - min)) * (h - haut - bas);
  const f = (n) => n.toFixed(1), grille = [];
  for (let v = min; v <= max + 1e-9; v += pas) grille.push(`<line class="${v === 0 ? "axe" : "fil-grille"}" x1="${g}" x2="${l - d}" y1="${f(y(v))}" y2="${f(y(v))}"/><text class="gradu" x="${g - 10}" y="${f(y(v) + 5)}" text-anchor="end">${T(taux(v))}</text>`);
  const ans = []; for (let a = debut; a < fin; a += sauts) ans.push(`<text class="gradu" x="${f(x(a + 0.5))}" y="${h - 10}" text-anchor="middle">${a}</text>`);
  const rects = barres.map(([a, v]) => { const y0 = y(0), y1 = y(v), w = x(a + 0.8) - x(a + 0.2); return v === 0 ? `<rect class="b-gris" x="${f(x(a + 0.2))}" y="${f(y0 - 2)}" width="${f(w)}" height="2"/>` : `<path class="b-gris" d="M${f(x(a + 0.2))} ${f(y0)}V${f(y1 + 4)}q0-4 4-4h${f(w - 8)}q4 0 4 4V${f(y0)}z"/>`; }).join("");
  const pts = ligne.map(([j, v]) => [Math.max(debut, enAnnee(j)), v]).filter(([a], i, t) => i === t.length - 1 || t[i + 1][0] > debut);
  const trace = pts.map(([a, v], i) => `${i ? `H${f(x(a))}V${f(y(v))}` : `M${f(x(a))} ${f(y(v))}`}`).join("") + `H${f(x(fin))}`;
  const marques = etiquettes.map(([a, v, texte, ancre = "middle", dy = -12]) => `<circle class="point" cx="${f(x(a))}" cy="${f(y(v))}" r="5"/><text class="valeur" x="${f(x(a) + (ancre === "start" ? 10 : 0))}" y="${f(y(v) + dy)}" text-anchor="${ancre}">${T(texte)}</text>`).join("");
  return `<svg class="courbe ${classe}" viewBox="0 0 ${l} ${h}" role="img" aria-label="${T(nom)}" data-marges="${g} ${d} ${haut} ${bas}">${grille.join("")}${ans.join("")}${rects}<path class="trace" d="${trace}"/>${marques}<line class="viseur" x1="0" x2="0" y1="${haut}" y2="${h - bas}" visibility="hidden"/></svg>`;
}
const double = (o, etroit) => dessiner({ ...o, l: 1000, h: 420, sauts: 1, classe: "large" }) + dessiner({ ...o, ...etroit, l: 440, h: 340, sauts: 3, classe: "etroite" });

export function grapheEpargne({ livretA, inflation, debut, fin }) {
  const dernier = livretA.at(-1)[1];
  return double({ debut, fin, min: 0, max: 6, pas: 2, ligne: livretA, barres: inflation, nom: "Taux du Livret A et inflation annuelle, de 2015 à 2026. Les valeurs figurent dans le tableau de la page.", etiquettes: [[2024, 3, "3 %"], [fin, dernier, taux(dernier), "start", 6]] }, {});
}
export function grapheBce({ bce, debut, fin }) {
  const dernier = bce.at(-1)[1];
  return double({ debut, fin, min: -1, max: 5, pas: 1, ligne: bce, nom: "Taux de dépôt de la BCE, de 2015 à 2026. Les valeurs figurent dans le tableau de la page.", etiquettes: [[enAnnee("2023-12-31"), 4, "4 %"], [enAnnee("2020-12-31"), -0.5, "−0,5 %", "middle", 24], [fin, dernier, taux(dernier), "start", 6]] }, { pas: 1 });
}
