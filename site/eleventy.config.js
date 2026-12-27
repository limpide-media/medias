// Configuration Eleventy du site Limpide.
// Le site est statique : aucune base de données, aucun serveur à maintenir. Le compte facultatif vit à part, dans compte/.
//   contenus/   textes du site, un fichier par notion
//   lib/        données, composants et pages (JavaScript simple, sans langage de gabarit)
//   src/        fichiers produits (pages.11ty.js, flux, plan…) et ressources (styles, scripts, images)
import { readFileSync } from "node:fs";
import { HtmlBasePlugin } from "@11ty/eleventy";
import * as site from "./lib/site.mjs";

export default function (eleventyConfig) {
  // En production, rien ne part en ligne sans pages validées, éditeur identifié, hébergeur choisi et formulaires reliés.
  if (site.mode === "production") {
    const validations = JSON.parse(readFileSync("./validations.json", "utf8"));
    const manques = [
      ...["mentionsLegales", "confidentialite", "methode", ...(site.compte ? ["conditionsCompte"] : [])].filter((c) => validations[c] !== true).map((c) => `validations.json : ${c}`),
      ...(site.editeur.complet ? [] : ["coordonnées de l'éditeur (variables LIMPIDE_EDITEUR_*)"]),
      ...(site.hebergeur ? [] : ["hébergeur (LIMPIDE_HEBERGEUR)"]),
      ...(site.contact ? [] : ["adresse de contact (LIMPIDE_CONTACT_EMAIL)"]),
      ...(site.formulaires.newsletter ? [] : ["formulaire newsletter (LIMPIDE_FORMULAIRE_NEWSLETTER)"]),
      ...(site.formulaires.application ? [] : ["liste d'attente (LIMPIDE_FORMULAIRE_APPLICATION)"]),
    ];
    if (manques.length) throw new Error(`Mise en ligne refusée, il manque : ${manques.join(" ; ")}.`);
  }

  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({
    "node_modules/@fontsource-variable/inter/files/inter-latin-opsz-normal.woff2": "assets/polices/inter-latin-opsz-normal.woff2",
    "node_modules/@fontsource-variable/inter/LICENSE": "assets/polices/LICENCE-OFL.txt",
  });
  eleventyConfig.addWatchTarget("./contenus/");
  eleventyConfig.addWatchTarget("./lib/");

  // Gère le préfixe d'adresse (ex. /medias/ sur limpide-media.github.io) sans toucher aux pages.
  eleventyConfig.addPlugin(HtmlBasePlugin);

  return { dir: { input: "src", output: "_site", data: "_data" }, pathPrefix: site.prefixe, templateFormats: ["11ty.js"] };
}
