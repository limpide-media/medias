// Mise en forme des textes : échappement HTML, typographie française, mini-Markdown et mots définis au survol.
const FINE = "\u202f";
const INSEC = "\u00a0";

export const echapper = (t) =>
  String(t ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Espaces insécables, milliers, apostrophes courbes.
export const typographie = (t) =>
  String(t ?? "")
    .replace(/(\d) (?=\d{3}(?!\d))/g, `$1${FINE}`)
    .replace(/ (?=[?!;])/g, FINE)
    .replace(/ (?=:( |$|\n|\*))/g, INSEC)
    .replace(/(\d) (?=[%€×])/g, `$1${INSEC}`)
    .replace(/« /g, `«${INSEC}`)
    .replace(/ »/g, `${INSEC}»`)
    .replace(/'/g, "\u2019");

export const T = (t) => typographie(echapper(t));
export const majuscule = (t) => String(t).replace(/^./u, (c) => c.toUpperCase());
export const slug = (t) =>
  String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
// Texte comparable pour la recherche : sans accent, sans majuscule.
export const cherchable = (t) =>
  String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[’']/g, " ").replace(/[^a-z0-9%€/+-]+/g, " ").trim();

const gras = (t) => T(t).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

// Paragraphes, listes, étapes numérotées et tableaux : rien d'autre, pour des contenus homogènes.
export function md(texte) {
  return texte.split("\n\n").map((bloc) => {
    const lignes = bloc.split("\n");
    if (lignes[0].startsWith("|")) {
      const rangs = lignes.filter((_, i) => i !== 1).map((l) => l.slice(1, -1).split("|").map((c) => gras(c.trim())));
      const tete = rangs[0].map((c) => `<th scope="col">${c || '<span class="vh">Critère</span>'}</th>`).join("");
      const corps = rangs.slice(1).map((r) => `<tr>${r.map((c, i) => (i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`)).join("")}</tr>`).join("");
      return `<div class="tab" tabindex="0" role="region" aria-label="Tableau"><table><thead><tr>${tete}</tr></thead><tbody>${corps}</tbody></table></div>`;
    }
    if (/^- /.test(lignes[0])) return `<ul>${lignes.map((l) => `<li>${gras(l.slice(2))}</li>`).join("")}</ul>`;
    if (/^1\. /.test(lignes[0])) return `<ol>${lignes.map((l) => `<li>${gras(l.replace(/^\d+\. /, ""))}</li>`).join("")}</ol>`;
    return `<p>${gras(lignes.join(" "))}</p>`;
  }).join("\n");
}

// Ajoute une définition au premier passage de chaque mot du glossaire, hors titres, liens et tableaux.
export function creerDefinisseur(glossaire, { slug: slugCourant, rubrique }, limite = 8) {
  const mots = glossaire
    .filter(([, , notion, , rubriques]) => notion !== slugCourant && (!rubriques || rubriques.includes(rubrique)))
    .map(([mot, definition, , formes = []]) => {
      const variantes = [mot, ...formes].map(typographie).sort((a, b) => b.length - a.length).map((v) => v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
      const sigle = /^[A-Z]{2,}$/.test(mot);
      return { mot, definition, motif: new RegExp(`(?<![\\p{L}\\p{N}’-])(${variantes.join("|")})(?![\\p{L}\\p{N}’-])`, sigle ? "u" : "iu") };
    })
    .sort((a, b) => b.mot.length - a.mot.length);
  const vus = new Set();
  return (html) => {
    let interdit = 0;
    return html.split(/(<[^>]+>)/).map((morceau) => {
      if (morceau.startsWith("<")) {
        if (/^<(a|table|th|h\d|strong|summary)[\s>]/.test(morceau)) interdit++;
        else if (/^<\/(a|table|th|h\d|strong|summary)>/.test(morceau)) interdit--;
        return morceau;
      }
      if (interdit > 0 || !morceau.trim()) return morceau;
      for (const m of mots) {
        if (vus.size >= limite) break;
        if (vus.has(m.mot) || !m.motif.test(morceau)) continue;
        vus.add(m.mot);
        // Un marqueur évite qu'un second mot soit cherché à l'intérieur du premier.
        morceau = morceau.replace(m.motif, (x) => `\u0001${mots.indexOf(m)}\u0002${x}\u0003`);
      }
      return morceau.replace(/\u0001(\d+)\u0002([^\u0003]*)\u0003/g, (_, i, x) => {
        const m = mots[Number(i)];
        const propre = x.replace(/[\u0001\u0002\u0003]/g, "");
        return `<a class="def" href="/glossaire/#mot-${slug(m.mot)}" data-def="${T(m.definition)}">${propre}</a>`;
      });
    }).join("");
  };
}
