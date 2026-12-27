// Produit les fichiers techniques : recherche, plan, robots, flux, agenda, site installable, en-têtes du serveur.
import fichiers from "../lib/fichiers.mjs";

export default class {
  data() {
    return {
      pagination: { data: "fichiersDuSite", size: 1, alias: "f" },
      fichiersDuSite: fichiers,
      eleventyExcludeFromCollections: true,
      eleventyAllowMissingExtension: true,
      permalink: ({ f }) => f.chemin,
    };
  }
  render({ f }) { return f.contenu; }
}
