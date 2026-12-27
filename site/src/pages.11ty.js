// Produit toutes les pages HTML à partir de la liste de lib/pages/index.mjs.
import pages from "../lib/pages/index.mjs";
import { gabarit } from "../lib/gabarit.mjs";
import { cheminPartage } from "../lib/partage.mjs";

export default class {
  data() {
    return {
      pagination: { data: "pagesDuSite", size: 1, alias: "p" },
      pagesDuSite: pages,
      eleventyExcludeFromCollections: true,
      permalink: ({ p }) => (p.url.endsWith("/") ? `${p.url}index.html` : p.url),
    };
  }
  render({ p }) { return gabarit({ ...p, partage: cheminPartage(p) }); }
}
