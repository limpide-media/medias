// Rassemble les contenus écrits (dossier contenus/) et les publications récupérées (src/_data/generees/).
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { rubriques } from "../contenus/rubriques.mjs";
import { episodes as tousEpisodes, FORMATS } from "../contenus/episodes.mjs";
import { glossaire } from "../contenus/glossaire.mjs";
import { cherchable } from "./texte.mjs";
import { estSorti } from "./dates.mjs";

const RACINE = resolve(import.meta.dirname, "..");
const lireJson = (chemin, defaut) => (existsSync(chemin) ? JSON.parse(readFileSync(chemin, "utf8")) : defaut);

// Notions : un fichier par notion, rangé dans le dossier de sa rubrique.
const notions = [];
for (const r of rubriques) {
  const dossier = join(RACINE, "contenus/notions", r.slug);
  for (const f of readdirSync(dossier).filter((x) => x.endsWith(".mjs"))) {
    const n = (await import(pathToFileURL(join(dossier, f)).href)).default;
    if (n.rubrique !== r.slug || `${n.slug}.mjs` !== f) throw new Error(`${r.slug}/${f} : rubrique ou slug différent du nom de fichier`);
    notions.push({ ...n, url: `/${n.rubrique}/${n.slug}/`, rubriqueNom: r.nom });
  }
}
const parSlug = Object.fromEntries(notions.map((n) => [n.slug, n]));
for (const n of notions) for (const l of n.liees) if (!parSlug[l]) throw new Error(`${n.slug} : notion liée inconnue « ${l} »`);
for (const r of rubriques) {
  r.url = `/${r.slug}/`;
  r.notions = notions.filter((n) => n.rubrique === r.slug);
  // Les trois notions de départ en premier, puis l'ordre alphabétique.
  r.notions.sort((a, b) => (r.depart.indexOf(a.slug) + 1 || 99) - (r.depart.indexOf(b.slug) + 1 || 99) || a.nom.localeCompare(b.nom, "fr"));
}

// Publications : carrousels et vidéos déjà en ligne.
const biblio = lireJson(join(RACINE, "src/_data/generees/publications.json"), { luLe: null, publications: [], couvertures: {} });
const videos = Object.fromEntries(biblio.publications.filter((p) => p.plateforme === "youtube" && p.episode).map((p) => [p.episode, p]));

// Épisodes sortis à la date de construction, avec leur vidéo YouTube quand elle existe.
const episodes = tousEpisodes
  .filter((e) => estSorti(e) && biblio.couvertures?.[e.dossier])
  .map((e) => ({ ...e, formatNom: FORMATS[e.format], couverture: biblio.couvertures[e.dossier], video: videos[e.n] ?? null, notion: parSlug[e.notion] }))
  .sort((a, b) => b.n - a.n);
for (const e of episodes) {
  if (!e.notion) throw new Error(`épisode ${e.n} : notion inconnue`);
  e.notion.episode = e;
}
// Épisode suivant : le prochain numéro déjà sorti.
for (const e of episodes) e.suivant = episodes.filter((x) => x.n > e.n).at(-1) ?? null;

// Notions proches d'un carrousel : mots du titre d'abord, puis du texte.
const PAR_THEME = { taux: ["taux-directeurs", "capacite-emprunt"], immobilier: ["capacite-emprunt", "apport-personnel"], matelas: ["livret-a", "epargne-de-precaution"], impots: ["tranche-marginale", "prelevement-a-la-source"], bourse: ["indices-boursiers", "etf"], enveloppes: ["pea", "assurance-vie"], budget: ["regle-50-30-20", "frais-bancaires"], seuil: ["calcul-retraite", "releve-de-carriere"], crowdfunding: ["crowdfunding"], arnaques: ["arnaques"] };
function notionsProches(titre, texte, themes, nombre = 3) {
  const t = ` ${cherchable(titre)} `, c = ` ${cherchable(texte)} `;
  const parTheme = new Map(themes.flatMap((th, i) => (PAR_THEME[th] ?? []).map((x, j) => [x, 3.5 - i - j * 0.5])));
  const note = (n) => (parTheme.get(n.slug) ?? 0) + [...new Set([n.nom, n.motCle].map(cherchable))].reduce((s, m) => s + (t.includes(` ${m} `) ? 6 : 0) + Math.min(4, c.split(` ${m} `).length - 1), 0);
  return notions.map((n) => [note(n), n]).filter(([s]) => s > 1).sort((a, b) => b[0] - a[0]).slice(0, nombre).map(([, n]) => n);
}

const carrousels = biblio.publications.filter((p) => p.format === "carrousel" && p.page).map((p) => {
  const local = lireJson(join(RACINE, "contenus/carrousels", `${p.jour}.json`), null);
  const images = p.images?.length ? p.images : local?.images ?? [];
  const texte = images.map((x) => [x.titre, x.texte, x.exemple, ...(x.points ?? [])].join(" ")).join(" ");
  const crypto = p.crypto || /bitcoin|crypto/i.test(texte);
  // `notions` : liens choisis à la main dans le fichier du carrousel, avant les liens calculés.
  const choisies = (local?.notions ?? []).map((s) => { if (!parSlug[s]) throw new Error(`carrousel ${p.jour} : notion inconnue « ${s} »`); return parSlug[s]; });
  const proches = crypto && choisies.length ? choisies : [...new Set([...choisies, ...notionsProches(p.titre, texte, p.themes)])].slice(0, 3);
  return { ...p, images, proches, crypto };
});

export { rubriques, notions, parSlug, episodes, carrousels, glossaire, FORMATS };
export const luLe = biblio.luLe;
