// Configuration Eleventy du site Limpide.
// Le site est statique : aucune base de données, aucun serveur à maintenir.
import { readFileSync, existsSync } from "node:fs";
import { HtmlBasePlugin } from "@11ty/eleventy";
import { dateCourte, moisAnnee, typo, nombre } from "./scripts/format-fr.mjs";
import site from "./src/_data/site.js";

const lireJson = (chemin, defaut) =>
  existsSync(chemin) ? JSON.parse(readFileSync(chemin, "utf8")) : defaut;

export default function (eleventyConfig) {
  const mode = process.env.LIMPIDE_MODE === "production" ? "production" : "apercu";
  const validations = lireJson("./validations.json", {});

  // En production, rien ne part en ligne sans pages validées, éditeur identifié et formulaires reliés.
  if (mode === "production") {
    const manques = [
      ...["mentionsLegales", "confidentialite", "methode"].filter((c) => validations[c] !== true).map((c) => `validations.json : ${c}`),
      ...(site.editeur.complet ? [] : ["coordonnées de l'éditeur (variables LIMPIDE_EDITEUR_*)"]),
      ...(site.formulaires.newsletter ? [] : ["formulaire newsletter (LIMPIDE_FORMULAIRE_NEWSLETTER)"]),
      ...(site.formulaires.application ? [] : ["liste d'attente (LIMPIDE_FORMULAIRE_APPLICATION)"]),
    ];
    if (manques.length) throw new Error(`Mise en ligne refusée, il manque : ${manques.join(" ; ")}.`);
  }

  // Bibliothèque : données produites par scripts/recuperer-publications.mjs
  const biblio = lireJson("./src/_data/generees/publications.json", { luLe: null, publications: [] });
  const themes = lireJson("./src/_data/themes.json", {});
  const familles = lireJson("./src/_data/familles.json", []);

  const pubs = biblio.publications;
  const filtres = [
    { chemin: "", titre: "Toutes les publications", items: pubs },
    { chemin: "carrousels", titre: "Carrousels", items: pubs.filter((p) => p.format === "carrousel") },
    { chemin: "videos", titre: "Vidéos", items: pubs.filter((p) => p.format !== "carrousel") },
    ...Object.entries(themes).map(([slug, t]) => ({
      chemin: slug,
      titre: t.libelle,
      theme: slug,
      items: pubs.filter((p) => p.themes.includes(slug)),
    })),
  ].filter((f) => f.items.length > 0); // aucune page vide

  const famillesComptees = familles.map((f) => ({
    ...f,
    total: pubs.filter((p) => p.themes.some((t) => f.themes.includes(t))).length,
    themesPresents: f.themes.filter((t) => filtres.some((x) => x.theme === t)),
  }));

  // Une page par carrousel qui a ses slides, avec des publications proches pour le maillage interne.
  const pagesCarrousels = pubs.filter((p) => p.page).map((p) => ({
    ...p,
    proches: pubs.filter((q) => q.cle !== p.cle && q.page && q.themes.some((t) => p.themes.includes(t))).slice(0, 4),
  }));

  // Glossaire : seuls les termes validés partent en production.
  const glossaire = lireJson("./src/_data/glossaire.json", []).filter(
    (t) => mode === "apercu" || t.valide === true
  );

  eleventyConfig.addGlobalData("mode", mode);
  eleventyConfig.addGlobalData("validations", validations);
  eleventyConfig.addGlobalData("bibliotheque", { luLe: biblio.luLe, total: pubs.length, publications: pubs });
  eleventyConfig.addGlobalData("filtres", filtres);
  eleventyConfig.addGlobalData("famillesComptees", famillesComptees);
  eleventyConfig.addGlobalData("pagesCarrousels", pagesCarrousels);
  eleventyConfig.addGlobalData("termes", glossaire);
  eleventyConfig.addGlobalData("pagesVisibles", { glossaire: glossaire.length > 0 });

  eleventyConfig.addFilter("dateCourte", dateCourte);
  eleventyConfig.addFilter("moisAnnee", moisAnnee);
  eleventyConfig.addFilter("typo", typo);
  eleventyConfig.addFilter("nombre", nombre);
  eleventyConfig.addFilter("themeLibelle", (slug) => themes[slug]?.libelle ?? slug);
  // JSON-LD sûr : aucun « < » ne peut fermer la balise script.
  eleventyConfig.addFilter("jsonld", (objet) => JSON.stringify(objet).replace(/</g, "\\u003c"));
  eleventyConfig.addFilter("premiers", (liste, n) => liste.slice(0, n));
  eleventyConfig.addFilter("avecCouverture", (liste, n) => liste.filter((p) => p.format === "carrousel" && p.couverture).slice(0, n));
  eleventyConfig.addFilter("carrouselsDe", (liste) => liste.filter((p) => p.format === "carrousel"));
  eleventyConfig.addFilter("videosDe", (liste) => liste.filter((p) => p.format !== "carrousel"));
  eleventyConfig.addFilter("contientVideo", (liste) => liste.some((p) => p.format !== "carrousel"));

  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({
    "node_modules/@fontsource-variable/inter/files/inter-latin-opsz-normal.woff2":
      "assets/polices/inter-latin-opsz-normal.woff2",
    "node_modules/@fontsource-variable/inter/LICENSE": "assets/polices/LICENCE-OFL.txt",
  });

  // Gère le préfixe d'adresse (ex. /medias/ sur limpide-media.github.io) sans toucher aux gabarits.
  eleventyConfig.addPlugin(HtmlBasePlugin);

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    pathPrefix: process.env.PATH_PREFIX || "/",
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
}
