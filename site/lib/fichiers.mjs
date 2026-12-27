// Fichiers techniques du site.
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import pages from "./pages/index.mjs";
import { notions, carrousels, episodes, glossaire } from "./donnees.mjs";
import { OUTILS } from "./pages/outils.mjs";
import { agenda } from "./pages/reperes.mjs";
import { annee } from "../contenus/calendrier.mjs";
import { cherchable, slug, typographie } from "./texte.mjs";
import * as site from "./site.mjs";

const xml = (t) => typographie(String(t)).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const indexables = pages.filter((p) => p.indexer !== false);

// ---------- Recherche : n notion, o outil, g mot du glossaire, c carrousel, p page. « c » contient les mots cherchables.
const c = (...t) => [...new Set(cherchable(t.join(" ")).split(" "))].join(" ");
const recherche = {
  entrees: [
    ...notions.map((n) => ({ t: "n", n: typographie(n.nom), u: n.url, c: `${cherchable(n.motCle)} ${c(...n.motsCles, n.rubriqueNom, n.h1)}`, p: 3 })),
    ...OUTILS.map((o) => ({ t: "o", n: typographie(o.nom), u: `/outils/${o.slug}/`, c: c(o.h1, o.resume, "outil calcul simulateur"), p: 2 })),
    ...glossaire.map(([m, d]) => ({ t: "g", n: typographie(m), u: `/glossaire/#mot-${slug(m)}`, c: c(m, d) })),
    ...carrousels.map((x) => ({ t: "c", n: typographie(x.titre), u: x.page, c: c(x.titre) })),
    ...[["/debuter/", "Débuter", "commencer parcours étapes"], ["/chiffres-cles/", "Chiffres clés", "taux plafond barème smic"], [`/calendrier/`, `Calendrier ${annee}`, "dates agenda impôt déclaration"], ["/question/", "Pose ta question", "aide réponse"], ["/newsletter/", "Newsletter", "lettre dimanche email"], ["/application/", "Application", "android google play patrimoine"], ["/methode/", "Méthode et sources", "corrections erreurs sources"], ["/contact/", "Contact", "écrire message"]].map(([u, n, k]) => ({ t: "p", n, u, c: c(n, k) })),
  ],
  questions: [
    ...notions.flatMap((n) => [[`Qu'est-ce que c'est : ${n.nom} ?`, n.definition], ...n.faq].map(([q, r]) => ({ q: typographie(q), r: typographie(r), n: typographie(n.nom), u: n.url, m: n.verifie }))),
    ...glossaire.filter(([, , s]) => s).map(([m, d, s]) => ({ q: typographie(`Que veut dire « ${m} » ?`), r: typographie(d), n: typographie(m), u: notions.find((n) => n.slug === s).url, m: "décembre 2026" })),
  ],
};

// ---------- Flux RSS : carrousels et épisodes en vidéo, du plus récent au plus ancien
const elements = [
  ...carrousels.map((x) => ({ titre: x.titre, url: x.page, date: x.horodatage, texte: x.images.length ? x.images.slice(0, 5).map((i) => i.titre).join(" · ") : "Le carrousel du jour, en images." })),
  ...episodes.filter((e) => e.video).map((e) => ({ titre: `Épisode ${e.n} : ${e.notion.nom}`, url: e.notion.url, date: e.video.horodatage, texte: e.notion.definition })),
].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 40);
const flux = `<?xml version="1.0" encoding="utf-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>Limpide Finance</title><link>${site.url}/</link><description>${xml(site.promesse)}</description><language>fr</language>
<atom:link href="${site.url}/flux.xml" rel="self" type="application/rss+xml"/>
${elements.map((e) => `<item><title>${xml(e.titre)}</title><link>${site.url}${e.url}</link><guid isPermaLink="false">${xml(`${e.url}#${e.date.slice(0, 10)}`)}</guid><pubDate>${new Date(e.date).toUTCString()}</pubDate><description>${xml(`${e.texte} ${site.mention}`)}</description></item>`).join("\n")}
</channel></rss>
`;

// ---------- Plan du site et robots
const lastmod = Object.fromEntries(carrousels.map((x) => [x.page, x.jour]));
const sitemap = `<?xml version="1.0" encoding="utf-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexables.map((p) => `<url><loc>${site.url}${p.url}</loc>${lastmod[p.url] ? `<lastmod>${lastmod[p.url]}</lastmod>` : ""}</url>`).join("\n")}
</urlset>
`;
const robots = site.mode === "production" ? `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n` : "# Aperçu de travail : aucune indexation.\nUser-agent: *\nDisallow: /\n";

// ---------- Site installable. Le nom court « Limpide » et l'adresse de départ le distinguent de l'application Android.
const p = site.prefixe;
const manifeste = JSON.stringify({
  name: "Limpide Finance, le site", short_name: "Limpide", description: site.promesse, lang: "fr", dir: "ltr", id: `${p}`, start_url: `${p}?depuis=ecran`, scope: p, display: "standalone", background_color: "#FFFFFF", theme_color: "#FFFFFF", categories: ["education", "finance"],
  icons: [["icone-192.png", "192x192", "any"], ["icone-512.png", "512x512", "any"], ["icone-masque-512.png", "512x512", "maskable"]].map(([f, sizes, purpose]) => ({ src: `${p}assets/img/${f}`, sizes, type: "image/png", purpose })),
  shortcuts: [["Chercher une notion", "explorer/"], ["Outils", "outils/"], ["Mes favoris", "favoris/"]].map(([name, u]) => ({ name, url: `${p}${u}` })),
}, null, 1);

// Le nom du cache change dès qu'une ressource change : les visiteurs reçoivent toujours la dernière version.
const dossier = resolve(import.meta.dirname, "../src/assets");
const empreinte = createHash("sha256");
for (const d of ["css", "js"]) for (const f of readdirSync(resolve(dossier, d)).sort()) empreinte.update(readFileSync(resolve(dossier, d, f)));
const version = empreinte.digest("hex").slice(0, 10);
const socle = ["hors-ligne/", "assets/css/limpide.css", "assets/polices/inter-latin-opsz-normal.woff2", "assets/js/theme.js", "assets/js/commun.js", "assets/js/outillage.js", "assets/img/objets/phare.webp", "assets/img/favicon.svg"].map((x) => `${p}${x}`);
const serviceWorker = `// Lecture hors ligne : les pages viennent du réseau d'abord, puis de la copie locale si la connexion manque.
const VERSION = ${JSON.stringify(version)}, PAGES = "limpide-pages", FICHIERS = "limpide-fichiers-" + VERSION, SOCLE = ${JSON.stringify(socle)}, SECOURS = ${JSON.stringify(`${p}hors-ligne/`)};
const MAX_PAGES = 60, MAX_IMAGES = 120, IMAGES = "limpide-images";
self.addEventListener("install", (e) => e.waitUntil(caches.open(FICHIERS).then((c) => c.addAll(SOCLE)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((n) => n.startsWith("limpide-") && ![PAGES, FICHIERS, IMAGES].includes(n)).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
const ranger = async (nom, req, rep, max) => { const c = await caches.open(nom); await c.put(req, rep); const k = await c.keys(); if (k.length > max) await Promise.all(k.slice(0, k.length - max).map((x) => c.delete(x))); };
self.addEventListener("fetch", (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || r.headers.has("range")) return;
  if (r.mode === "navigate") {
    e.respondWith(fetch(r).then((rep) => { if (rep.ok) e.waitUntil(ranger(PAGES, u.origin + u.pathname, rep.clone(), MAX_PAGES)); return rep; }).catch(async () => (await caches.match(u.origin + u.pathname)) || (await caches.match(SECOURS)) || Response.error()));
  } else if (/\\/assets\\/(css|js|polices)\\//.test(u.pathname)) {
    e.respondWith(caches.open(FICHIERS).then(async (c) => { const connu = await c.match(r); const frais = fetch(r).then((rep) => { if (rep.ok) c.put(r, rep.clone()); return rep; }); if (connu) { e.waitUntil(frais.catch(() => {})); return connu; } return frais; }));
  } else if (/\\.(webp|png|svg|jpg)$/.test(u.pathname)) {
    e.respondWith(caches.match(r).then((connu) => connu || fetch(r).then((rep) => { if (rep.ok) e.waitUntil(ranger(IMAGES, r, rep.clone(), MAX_IMAGES)); return rep; })));
  } else if (u.pathname.endsWith("/recherche.json")) {
    e.respondWith(fetch(r).then((rep) => { if (rep.ok) e.waitUntil(ranger(PAGES, r, rep.clone(), MAX_PAGES)); return rep; }).catch(() => caches.match(r).then((x) => x || Response.error())));
  }
});
`;

// ---------- En-têtes de sécurité et de cache, pour les deux familles d'hébergeurs (Cloudflare, puis Apache chez OVH)
const securite = {
  "Content-Security-Policy": `${site.csp}; frame-ancestors 'none'; upgrade-insecure-requests`,
  "X-Content-Type-Options": "nosniff", "X-Frame-Options": "DENY", "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  "Strict-Transport-Security": "max-age=31536000", "Cross-Origin-Opener-Policy": "same-origin",
};
const entetes = `/*\n${Object.entries(securite).map(([k, v]) => `  ${k}: ${v}`).join("\n")}\n\n/assets/publications/*\n  Cache-Control: public, max-age=2592000\n\n/assets/polices/*\n  Cache-Control: public, max-age=31536000, immutable\n\n/sw.js\n  Cache-Control: no-cache\n`;
const htaccess = `# Règles pour un hébergement Apache (OVH). Cloudflare et GitHub Pages ignorent ce fichier.
ErrorDocument 404 ${p}404.html
Options -Indexes
AddType application/manifest+json .webmanifest
AddType text/calendar .ics
<IfModule mod_rewrite.c>
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
</IfModule>
<IfModule mod_headers.c>
${Object.entries(securite).map(([k, v]) => `Header always set ${k} "${v}"`).join("\n")}
<FilesMatch "\\.(webp|jpg|png|svg)$">
Header set Cache-Control "public, max-age=2592000"
</FilesMatch>
<FilesMatch "\\.woff2$">
Header set Cache-Control "public, max-age=31536000, immutable"
</FilesMatch>
<FilesMatch "^sw\\.js$">
Header set Cache-Control "no-cache"
</FilesMatch>
</IfModule>
<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript application/json image/svg+xml application/xml
</IfModule>
`;

export default [
  { chemin: "/recherche.json", contenu: JSON.stringify(recherche) },
  { chemin: "/flux.xml", contenu: flux },
  { chemin: "/sitemap.xml", contenu: sitemap },
  { chemin: "/robots.txt", contenu: robots },
  { chemin: `/calendrier-${annee}.ics`, contenu: agenda() },
  { chemin: "/manifest.webmanifest", contenu: manifeste },
  { chemin: "/sw.js", contenu: serviceWorker },
  { chemin: "/_headers", contenu: entetes },
  { chemin: "/.htaccess", contenu: htaccess },
];
