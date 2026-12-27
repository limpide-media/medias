// Liste complète des pages du site, dans l'ordre du plan.
import { rubriques, notions, carrousels } from "../donnees.mjs";
import * as c from "./comprendre.mjs";
import * as o from "./outils.mjs";
import * as r from "./regarder.mjs";
import * as p from "./reperes.mjs";
import * as s from "./suivre.mjs";
import * as a from "./confiance.mjs";
import * as agir from "./agir.mjs";
import * as apprendre from "./apprendre.mjs";
import * as media from "./media.mjs";
import * as compte from "./compte.mjs";

const pages = [
  c.accueil(), c.explorer(), c.debuter(), c.question(),
  ...rubriques.map(c.rubrique), ...notions.map(c.notion),
  r.pageEpisodes(), r.pageCarrousels(), ...carrousels.map(r.carrousel),
  o.pageOutils(), ...o.OUTILS.map(o.outil), ...o.OUTILS.map(o.outilIntegre),
  ...agir.toutes(), ...apprendre.toutes(), ...media.toutes(),
  p.pageGlossaire(), p.pageChiffres(), p.pageCalendrier(),
  s.newsletter(), ...s.archives(), s.application(), s.favoris(), ...compte.toutes(), ...s.messages(),
  a.apropos(), a.methode(), a.contact(), a.mentions(), a.confidentialite(), a.accessibilite(),
  a.horsLigne(), a.introuvable(),
];
pages.push(a.plan(pages.filter((x) => x.indexer !== false).length + 1));

const vues = new Set();
for (const x of pages) {
  if (vues.has(x.url)) throw new Error(`Deux pages à la même adresse : ${x.url}`);
  vues.add(x.url);
}
export default pages;
