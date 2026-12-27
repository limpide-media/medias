// Gabarit HTML commun à toutes les pages.
import { T, echapper } from "./texte.mjs";
import { tete, pied } from "./composants.mjs";
import * as site from "./site.mjs";

const jsonld = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
export const editeurLd = { "@type": "Organization", name: site.nom, url: `${site.url}/`, logo: `${site.url}/assets/img/icone-512.png`, sameAs: site.reseaux.map((r) => r.url) };

export function gabarit(p) {
  const indexable = site.mode === "production" && p.indexer !== false;
  const adresse = `${site.url}${p.url}`;
  const partage = `${site.url}${p.partage ?? "/assets/img/partage.png"}`;
  const donnees = [
    ...(p.ariane ? [{
      "@type": "BreadcrumbList",
      itemListElement: [["/", "Accueil"], ...p.ariane].map((e, i) => ({ "@type": "ListItem", position: i + 1, name: Array.isArray(e) ? e[1] : e, item: `${site.url}${Array.isArray(e) ? e[0] : p.url}` })),
    }] : []),
    ...(p.donnees ?? []),
  ];
  return `<!doctype html>
<html lang="fr" data-theme="clair" data-prefixe="${site.prefixe}"${site.compte ? ` data-service-compte="${site.compte}"` : ""}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${site.csp}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${T(p.titre)}</title>
<meta name="description" content="${T(p.description)}">
<link rel="canonical" href="${adresse}">
${indexable ? "" : '<meta name="robots" content="noindex, nofollow">\n'}<meta name="theme-color" content="#FFFFFF">
<meta property="og:type" content="${p.article ? "article" : "website"}">
<meta property="og:locale" content="fr_FR">
<meta property="og:site_name" content="${site.nom}">
<meta property="og:title" content="${T(p.titreCourt ?? p.titre)}">
<meta property="og:description" content="${T(p.description)}">
<meta property="og:url" content="${adresse}">
<meta property="og:image" content="${partage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${T(p.titreCourt ?? p.titre)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/img/icone-180.png">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="alternate" type="application/rss+xml" title="Limpide Finance" href="/flux.xml">
<link rel="preload" href="/assets/polices/inter-latin-opsz-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/limpide.css">
<script src="/assets/js/theme.js"></script>
${site.assistant && p.url === "/question/" ? `<meta name="limpide-assistant" content="${site.assistant}">\n` : ""}${[...(p.nu ? [] : ["commun"]), ...(p.scripts ?? [])].map((s) => `<script type="module" src="/assets/js/${s}.js"></script>`).join("\n")}
${site.mesure ? `<meta name="limpide-mesure" content="${site.mesure}">\n<script type="module" src="/assets/js/mesure.js"></script>\n` : ""}${donnees.length ? `<script type="application/ld+json">${jsonld({ "@context": "https://schema.org", "@graph": donnees })}</script>\n` : ""}</head>
<body>
${p.nu ? "" : '<a class="evitement" href="#contenu">Aller au contenu</a>\n'}<div class="page${p.nu ? " nue" : ""}">
${site.mode === "production" || p.nu ? "" : '<aside class="apercu" aria-label="État du site">Aperçu de travail. Ce site n’est pas encore publié.</aside>\n'}${p.nu ? "" : tete(p.actif)}
<main id="contenu">
${p.corps}
</main>
${p.nu ? "" : pied()}
</div>
</body>
</html>
`;
}
export { echapper };
