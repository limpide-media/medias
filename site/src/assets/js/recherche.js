// Recherche instantanée : la page Explorer filtre ses notions, l'accueil propose les premiers résultats.
import { un, tous, montrer, net, creer, adresse, chargerIndex, corriger } from "./outillage.js";

// Note d'une entrée : début de mot, mot entier, puis présence simple. Tous les mots cherchés doivent être là.
export function noter(entree, mots) {
  const t = ` ${entree.c} `, nom = ` ${net(entree.n)} `;
  let s = 0;
  for (const m of mots) {
    if (!t.includes(m) && !nom.includes(m)) return 0;
    s += nom.startsWith(` ${m}`) ? 12 : nom.includes(` ${m}`) ? 8 : t.includes(` ${m} `) ? 4 : t.includes(` ${m}`) ? 3 : 1;
  }
  return s + (entree.p || 0);
}
let vocabulaire;
export const motsConnus = (index) => (vocabulaire ??= new Set(index.flatMap((e) => `${e.c} ${net(e.n)}`.split(" "))));
export const chercher = (index, q, max) => { let mots = net(q).split(" ").filter(Boolean); if (mots.length && !index.some((e) => noter(e, mots))) mots = mots.map((m) => corriger(m, motsConnus(index))); return mots.length ? index.map((e) => [noter(e, mots), e]).filter(([s]) => s > 0).sort((a, b) => b[0] - a[0]).slice(0, max).map(([, e]) => e) : []; };
const TYPES = { n: "Notion", o: "Outil", g: "Mot", c: "Carrousel", p: "Page", l: "Lettre", v: "Guide", d: "Dossier" };

const accueil = un("[data-recherche]");
if (accueil) {
  const champ = un("input", accueil), zone = un("[data-propositions]", accueil);
  champ.addEventListener("input", async () => {
    const q = champ.value; if (net(q).length < 2) return montrer(zone, false);
    let r; try { r = chercher((await chargerIndex()).entrees, q, 6); } catch { return; }
    if (champ.value !== q) return;
    zone.replaceChildren(...r.map((e) => creer("a", { href: adresse(e.u) }, creer("span", { class: "t4" }, e.n), creer("span", { class: "pt" }, TYPES[e.t]))));
    montrer(zone, r.length > 0);
  });
  document.addEventListener("click", (e) => { if (!accueil.contains(e.target)) montrer(zone, false); });
  accueil.addEventListener("keydown", (e) => { if (e.key === "Escape") { montrer(zone, false); champ.focus(); } });
}

const explorer = un("[data-explorer]");
if (explorer) {
  const champ = un("input", explorer), filtres = un("[data-filtres]"), boutons = tous("button", filtres), groupes = tous("[data-groupe]");
  const compte = un("[data-compte]"), vide = un("[data-vide]"), autres = un("[data-autres]");
  let rubrique = "", tour = 0;
  montrer(filtres);
  const appliquer = async () => {
    const moi = ++tour, vide0 = (l) => !tous("li", un("[data-groupe]").parentElement).some((li) => l.every((m) => ` ${li.dataset.cherche}`.includes(m)));
    let mots = net(champ.value).split(" ").filter(Boolean), n = 0, corrige = "";
    // Aucune notion ne correspond : le mot connu le plus proche prend le relais, et la page le dit.
    if (mots.join("").length > 3 && vide0(mots)) { try { const v = motsConnus((await chargerIndex()).entrees), c = mots.map((m) => corriger(m, v)); if (moi !== tour) return; if (c.join() !== mots.join()) { mots = c; corrige = c.join(" "); } } catch { /* hors ligne : pas de correction */ } }
    for (const g of groupes) {
      let k = 0;
      for (const li of tous("li", g)) { const t = ` ${li.dataset.cherche}`, ok = (!rubrique || g.dataset.groupe === rubrique) && mots.every((m) => t.includes(m)); montrer(li, ok); if (ok) k++; }
      montrer(g, k > 0); n += k;
    }
    compte.textContent = `${corrige ? `Résultats pour « ${corrige} » : ` : ""}${n} ${n > 1 ? "notions" : "notion"}`;
    let r = [];
    if (mots.join("").length > 1 && !rubrique) { try { r = chercher((await chargerIndex()).entrees.filter((e) => e.t !== "n"), corrige || champ.value, 8); } catch { /* hors ligne : les notions suffisent */ } if (moi !== tour) return; }
    autres.replaceChildren(...(r.length ? [creer("h2", { class: "t3" }, "Outils, guides, mots et carrousels"), creer("div", { class: "rg" }, ...r.map((e) => creer("a", { class: "lnotion", href: adresse(e.u) }, creer("span", { class: "t4" }, e.n), creer("span", { class: "pt" }, TYPES[e.t]))))] : []));
    montrer(autres, r.length > 0); montrer(vide, n + r.length === 0);
  };
  boutons.forEach((b) => b.addEventListener("click", () => { rubrique = b.dataset.r; boutons.forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); }); appliquer(); }));
  champ.addEventListener("input", appliquer);
  explorer.addEventListener("submit", (e) => { e.preventDefault(); history.replaceState(null, "", champ.value ? `?q=${encodeURIComponent(champ.value)}` : location.pathname); appliquer(); });
  const q = new URLSearchParams(location.search).get("q");
  if (q) { champ.value = q.slice(0, 100); appliquer(); }
  // La loupe de l'en-tête mène ici : le curseur se place dans le champ, une fois la page chargée.
  const viser = () => { if (location.hash === "#recherche") setTimeout(() => champ.focus(), 0); };
  document.readyState === "complete" ? viser() : addEventListener("load", viser);
  addEventListener("hashchange", viser);
}
