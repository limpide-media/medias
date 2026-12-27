#!/usr/bin/env node
// Contrôles automatiques avant mise en ligne. Arrête la construction en cas d'erreur.
//  1. Règles éditoriales : 20 mots par phrase au plus, expressions bannies, formules par opposition, pas de « je ».
//     Dans la rubrique Bourse, les mots qui poussent à acheter ou à garder un placement sont refusés en plus.
//     Les textes repris d'une publication (data-verif="source") ont déjà été validés avant leur sortie.
//  2. Anonymat : aucun nom privé (liste stockée sous forme d'empreintes, jamais en clair).
//  3. Secrets : aucun jeton, aucune clé, aucun identifiant d'outil dans le site ni dans ses sources.
//  4. Pages : titre et description uniques et de bonne longueur, canonique, un seul h1, ordre des titres,
//     mention d'information générale, liens internes et ancres valides, images avec texte et dimensions.
//  5. Sécurité : aucun style ni script en ligne (la politique de sécurité du contenu les bloquerait).
//  6. Contrastes : texte à 4,5:1 au moins dans les deux thèmes.
//  7. Formulaires : case de consentement jamais précochée, envoi vers une origine autorisée, champ piège présent.
//  8. Coordonnées de l'éditeur : présentes seulement sur la page Mentions légales.
//  9. Fichiers techniques : plan du site, flux, agenda, recherche et données structurées lisibles.
import { readdir, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, resolve, relative, extname } from "node:path";
import { createHash } from "node:crypto";

const RACINE = resolve(import.meta.dirname, "..");
const SORTIE = join(RACINE, "_site");
const PREFIXE = (process.env.PATH_PREFIX || "/").replace(/\/?$/, "/");
const MOTS_MAX = 20;
const MENTION = "Information générale, pas un conseil en investissement.";

const erreurs = [];
const avertissements = [];
const erreur = (f, m) => erreurs.push(`${f} : ${m}`);
const avertir = (f, m) => avertissements.push(`${f} : ${m}`);

async function fichiers(dossier, exclus = []) {
  const sortie = [];
  for (const e of await readdir(dossier, { withFileTypes: true })) {
    const chemin = join(dossier, e.name);
    if (exclus.some((x) => chemin.includes(x))) continue;
    if (e.isDirectory()) sortie.push(...(await fichiers(chemin, exclus)));
    else sortie.push(chemin);
  }
  return sortie;
}

// Termes privés (noms de personnes, comptes personnels, outils internes), en empreintes SHA-256 tronquées.
// Les personnages fictifs des vidéos (Léa, Tom) n'y figurent pas : ils apparaissent dans les titres des Shorts.
const EMPREINTES_PRIVEES = new Set([
  "8fe9c2c44847ab572a08f2c5", "7ba9c76a09b769a7587857a2", "80191872404d4ed37deb5554",
  "7c2cbeef90dfb1ca80e775d8", "7f909b6b8f9ca6cd7a593574", "867714c871ab0b4266bce181",
]);
const empreinte = (s) => createHash("sha256").update(s.normalize("NFC").toLowerCase()).digest("hex").slice(0, 24);
function contientTermePrive(texte) {
  const mots = texte.normalize("NFC").toLowerCase().match(/[\p{L}]+/gu) ?? [];
  for (let i = 0; i < mots.length; i++) {
    if (EMPREINTES_PRIVEES.has(empreinte(mots[i]))) return true;
    if (i + 1 < mots.length && EMPREINTES_PRIVEES.has(empreinte(`${mots[i]} ${mots[i + 1]}`))) return true;
  }
  return false;
}

const MOTIFS_SECRETS = [
  [/gh[pousr]_[A-Za-z0-9]{30,}/, "jeton GitHub"],
  [/github_pat_[A-Za-z0-9_]{20,}/, "jeton GitHub"],
  [/AKIA[0-9A-Z]{16}/, "clé AWS"],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "clé privée"],
  [/\bsk-[A-Za-z0-9_-]{20,}/, "clé d'API"],
  [/\bxox[baprs]-[A-Za-z0-9-]{10,}/, "jeton Slack"],
  [/\bAIza[0-9A-Za-z_-]{35}\b/, "clé Google"],
  [/\bUC[A-Za-z0-9_-]{22}\b/, "identifiant de chaîne YouTube"],
  [/\b(G|UA)-[A-Z0-9]{6,}\b/, "identifiant de mesure d'audience"],
  [/(api[_-]?key|secret|token|password|mot[_-]?de[_-]?passe)\s*[:=]\s*["'][^"']{8,}["']/i, "secret en clair"],
];

const EXPRESSIONS_BANNIES = [
  /à surveiller/i, /opportunit/i, /sans risque(?! de)/i, /actif très volatil/i, /\brentab(le|ilité) garanti/i,
  /et si je te disais/i, /le saviez-vous/i, /\bspoiler\b/i, /plongeons/i, /décrypt/i, /game changer/i,
];
// Appels à agir sur un placement : refusés dans la rubrique Bourse et sur la page des cryptomonnaies.
const APPELS_PLACEMENT = [/\bach[eè]t(e|ez|ons)\b/i, /\bvend(s|ez|ons)\b/i, /(?<!droits de )\bgard(e|es|ez)\b(?!-fous?)/i, /\bconserv(e|es|ez)\b/i, /\b(le|la|les|un|une|des) meilleure?s?\b/i, /\bil faut (acheter|vendre|investir|garder)\b/i];
const PAGES_PLACEMENT = /^(bourse\/|impots\/cryptomonnaies\/|outils\/interets-composes\/)/;
const OPPOSITIONS = [
  /\bn['’]est pas\b[^.!?]{0,80}[,;:]\s*c['’]est\b/i,
  /\bne sont pas\b[^.!?]{0,80}[,;:]\s*ce sont\b/i,
  /\bne sommes pas\b[^.!?]{0,80}[,;:]\s*nous sommes\b/i,
  /\bpas (seulement|juste|qu['’]un[e]?)\b[^.!?]{0,60}\bmais\b/i,
  /\bplutôt que\b/i,
];

function texteVisible(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<head[\s\S]*?<\/head>/i, " ")
    .replace(/<(ol|div)\b[^>]*data-verif="source"[\s\S]*?<\/\1>(?=\s*(<div class="commandes"|<\/details>))/gi, " ")
    // Lettres types : la personne parle en son nom, le « je » y est normal. Graphiques et codes à copier : pas des phrases.
    .replace(/<!--lettre-->[\s\S]*?<!--\/lettre-->/g, " ")
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
    .replace(/<textarea[\s\S]*?<\/textarea>/gi, " ")
    .replace(/<option[\s\S]*?<\/option>/gi, " ")
    .replace(/<\/(p|li|h[1-6]|dt|dd|td|th|summary|label|legend|output|div|section|header|footer|nav|ul|button|main)>|<span class="(?:pt|t\d|txt|gros|geant|situ|demi|fort|pile)[^>]*>|<\/a>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;/g, " ")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;|&#34;/g, "\"").replace(/&#39;|&#x27;/g, "’")
    .split("\n").map((l) => l.replace(/\s+/g, " ").trim()).filter(Boolean);
}

function controlerTexte(fichier, lignes) {
  for (const ligne of lignes) {
    const nettoyee = ligne.replace(MENTION, "").replace(/«\s?je\s?»/g, "");
    const phrases = nettoyee.split(/(?<=[.!?…])\s+(?=[A-ZÀ-ÖØ-Þ«(0-9])/u);
    for (const phrase of phrases) {
      const mots = phrase.match(/[\p{L}\p{N}][\p{L}\p{N}’'-]*/gu) ?? [];
      if (mots.length > MOTS_MAX) erreur(fichier, `phrase de ${mots.length} mots : « ${phrase.slice(0, 90)}… »`);
    }
    for (const motif of EXPRESSIONS_BANNIES) if (motif.test(nettoyee)) erreur(fichier, `expression bannie (${motif.source}) : « ${ligne.slice(0, 90)} »`);
    if (PAGES_PLACEMENT.test(fichier.replaceAll("\\", "/"))) for (const motif of APPELS_PLACEMENT) if (motif.test(nettoyee)) erreur(fichier, `appel à agir sur un placement (${motif.source}) : « ${ligne.slice(0, 90)} »`);
    for (const motif of OPPOSITIONS) if (motif.test(nettoyee)) erreur(fichier, `formule par opposition : « ${ligne.slice(0, 90)} »`);
    if (/(^|[\s(«])(je(?=[\s,.;:!?])|j['’](?=\p{L}))/iu.test(nettoyee)) erreur(fichier, `première personne : « ${ligne.slice(0, 90)} »`);
  }
}

const TITRES = new Map(), DESCRIPTIONS = new Map(), ANCRES = new Map(), CIBLES = [];
function controlerPage(fichier, html, pagesExistantes) {
  const titre = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "", description = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
  const indexable = !/(404|merci|confirmee|favoris|hors-ligne|integrer|inviter)/.test(fichier);
  if (indexable) {
    if (titre.length > 70) avertir(fichier, `titre de ${titre.length} caractères`);
    if (description.length > 165 || description.length < 60) avertir(fichier, `description de ${description.length} caractères`);
    for (const [texte, vus, nom] of [[titre, TITRES, "titre"], [description, DESCRIPTIONS, "description"]]) { if (vus.has(texte)) erreur(fichier, `${nom} déjà utilisé par ${vus.get(texte)}`); vus.set(texte, fichier); }
  }
  let niveau = 0;
  for (const [, n] of html.matchAll(/<h([1-6])[\s>]/g)) { if (Number(n) > niveau + 1 && niveau) { erreur(fichier, `titre h${n} après un h${niveau}`); break; } niveau = Number(n); }
  if (/<img(?![^>]*\swidth=)[^>]*>/.test(html)) erreur(fichier, "image sans dimensions");
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((x) => x[1]);
  const doublon = ids.find((x, i) => ids.indexOf(x) !== i); if (doublon) erreur(fichier, `identifiant en double : ${doublon}`);
  ANCRES.set(fichier, new Set(ids));
  for (const [, bloc] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(bloc); } catch { erreur(fichier, "données structurées illisibles"); } }
  for (const [, pour] of html.matchAll(/<label[^>]*\sfor="([^"]+)"/g)) if (!ids.includes(pour)) erreur(fichier, `étiquette sans champ : ${pour}`);
  if (!/<html lang="fr"/.test(html)) erreur(fichier, "attribut lang=fr absent");
  if (!/<title>[^<]{5,}<\/title>/.test(html)) erreur(fichier, "titre absent");
  if (!/<meta name="description" content="[^"]{30,}"/.test(html)) erreur(fichier, "description absente ou trop courte");
  if (!/<link rel="canonical" href="https?:\/\//.test(html)) erreur(fichier, "adresse canonique absente");
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) erreur(fichier, `${h1} titres h1 (un seul attendu)`);
  if (!html.includes(MENTION)) erreur(fichier, "mention d'information générale absente");
  if (/\sstyle="/.test(html)) erreur(fichier, "attribut style en ligne (bloqué par la CSP)");
  if (/<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>/.test(html)) erreur(fichier, "script en ligne (bloqué par la CSP)");
  if (/<img(?![^>]*\salt=)[^>]*>/.test(html)) erreur(fichier, "image sans attribut alt");
  for (const [, cible] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    if (!cible.startsWith("/") || cible.startsWith("//")) continue;
    let chemin = cible.split("#")[0].split("?")[0];
    if (chemin.startsWith(PREFIXE)) chemin = `/${chemin.slice(PREFIXE.length)}`;
    const candidat = join(SORTIE, chemin.endsWith("/") ? `${chemin}index.html` : chemin);
    if (!pagesExistantes.has(candidat)) erreur(fichier, `lien interne cassé : ${cible}`);
    else if (cible.includes("#") && candidat.endsWith(".html")) CIBLES.push([fichier, relative(SORTIE, candidat), cible]);
  }
  for (const [, a] of html.matchAll(/\shref="#([^"]+)"/g)) if (!ids.includes(a)) erreur(fichier, `ancre absente : #${a}`);
}

// Contrastes WCAG à partir des variables de la feuille de style
function luminance(hex) {
  const [r, g, b] = hex.match(/[0-9a-f]{2}/gi).map((x) => parseInt(x, 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const contraste = (a, b) => { const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

async function controlerContrastes() {
  const css = await readFile(join(RACINE, "src/assets/css/limpide.css"), "utf8");
  const bloc = (selecteur) => {
    const m = css.match(new RegExp(`${selecteur}\\s*\\{([^}]*)\\}`));
    return Object.fromEntries([...(m?.[1] ?? "").matchAll(/--([\w-]+):\s*([^;]+);/g)].map((x) => [x[1], x[2].trim()]));
  };
  const resoudre = (t) => {
    const r = {};
    for (const [cle, valeur] of Object.entries(t)) {
      let v = valeur;
      for (let i = 0; i < 5 && /^var\(--([\w-]+)\)$/.test(v); i++) v = t[v.match(/^var\(--([\w-]+)\)$/)[1]] ?? v;
      if (/^#[0-9A-Fa-f]{6}$/.test(v)) r[cle] = v;
    }
    return r;
  };
  const themes = { nuit: resoudre(bloc(':root\\[data-theme="nuit"\\]')), clair: resoudre(bloc(':root\\[data-theme="clair"\\]')) };
  // Gris : sur le fond seulement. Sur un panneau, la feuille de style passe les petits textes en « doux ».
  const paires = [["encre", "papier"], ["doux", "papier"], ["gris", "papier"], ["encre", "panneau"], ["doux", "panneau"], ["papier", "encre"]];
  for (const [nom, t] of Object.entries(themes)) {
    for (const [a, b] of paires) {
      if (!t[a] || !t[b]) { erreur("limpide.css", `variable manquante pour ${a} sur ${b} (${nom})`); continue; }
      const r = contraste(t[a], t[b]);
      if (r < 4.5) erreur("limpide.css", `contraste ${a} sur ${b} en thème ${nom} : ${r.toFixed(2)}:1`);
    }
    // Bordures des champs et boutons : 3:1 au moins avec leur fond
    if (contraste(t.champ, t.papier) < 3) erreur("limpide.css", `bordure des champs trop pâle en thème ${nom}`);
  }
  if (contraste("#0B0B0C", "#DF754C") < 4.5) erreur("limpide.css", "contraste du texte noir sur l'orange insuffisant");
}

// Fichiers techniques : lisibles, et cohérents avec les pages construites.
async function controlerFichiers(existants) {
  const lire = (f) => readFile(join(SORTIE, f), "utf8");
  const plan = [...(await lire("sitemap.xml")).matchAll(/<loc>([^<]+)<\/loc>/g)].map((x) => new URL(x[1]).pathname);
  for (const u of plan) { const local = u.startsWith(PREFIXE) ? `/${u.slice(PREFIXE.length)}` : u; if (!existants.has(join(SORTIE, local, "index.html"))) erreur("sitemap.xml", `page absente : ${u}`); }
  if (new Set(plan).size !== plan.length) erreur("sitemap.xml", "adresse en double");
  const index = JSON.parse(await lire("recherche.json"));
  for (const e of [...index.entrees, ...index.questions]) { const [chemin, ancre] = e.u.split("#"); const page = join(chemin.slice(1), "index.html"); if (!ANCRES.has(page)) erreur("recherche.json", `page absente : ${e.u}`); else if (ancre && !ANCRES.get(page).has(ancre)) erreur("recherche.json", `ancre absente : ${e.u}`); }
  JSON.parse(await lire("manifest.webmanifest"));
  const flux = await lire("flux.xml"); if (!/<item>/.test(flux)) erreur("flux.xml", "aucun élément");
  const agendas = [...existants].filter((f) => f.endsWith(".ics")); if (agendas.length !== 1) erreur("agenda", "un fichier .ics attendu");
  for (const f of agendas) { const t = await readFile(f, "utf8"); if ((t.match(/BEGIN:VEVENT/g) ?? []).length !== (t.match(/END:VEVENT/g) ?? []).length || t.split("\r\n").some((l) => Buffer.byteLength(l) > 75)) erreur(relative(SORTIE, f), "agenda mal formé"); }
  for (const [de, vers, cible] of CIBLES) { const ancre = decodeURIComponent(cible.split("#")[1]).split("=")[0]; if (vers.startsWith("contact")) continue; if (!ANCRES.get(vers)?.has(ancre)) erreur(de, `ancre absente : ${cible}`); }
}

// Coordonnées de l'éditeur : lues dans l'environnement de construction, jamais stockées dans un fichier.
const echapper = (v) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const COORDONNEES = ["LIMPIDE_EDITEUR_NOM", "LIMPIDE_DIRECTEUR_PUBLICATION", "LIMPIDE_EDITEUR_ADRESSE", "LIMPIDE_EDITEUR_TELEPHONE"]
  .map((cle) => (process.env[cle] || "").trim()).filter((v) => v.length >= 3);
const SIREN = (process.env.LIMPIDE_EDITEUR_SIREN || "").trim();
function retirerCoordonnees(contenu) {
  let sortie = contenu;
  for (const v of [...COORDONNEES, SIREN].filter(Boolean)) sortie = sortie.split(v).join("").split(echapper(v)).join("");
  return sortie;
}

function controlerFormulaires(fichier, html) {
  const origines = (html.match(/form-action ([^;"]+)/)?.[1] ?? "").split(/\s+/).filter((o) => o.startsWith("https://"));
  for (const [formulaire] of html.matchAll(/<form[\s\S]*?<\/form>/g)) {
    const action = formulaire.match(/<form[^>]*\saction="([^"]+)"/)?.[1];
    if (action && !action.startsWith(PREFIXE) && !origines.some((o) => action.startsWith(`${o}/`))) erreur(fichier, `formulaire envoyé vers une origine non autorisée : ${action}`);
    if (/name="OPT_IN"/.test(formulaire)) {
      if (/<input[^>]*name="OPT_IN"[^>]*\schecked/.test(formulaire)) erreur(fichier, "case de consentement précochée");
      if (!/<input[^>]*name="OPT_IN"[^>]*\srequired/.test(formulaire)) erreur(fichier, "case de consentement non obligatoire");
      if (!/name="email_address_check"/.test(formulaire)) erreur(fichier, "champ piège absent du formulaire d'inscription");
    }
  }
}

async function principal() {
  if (!existsSync(SORTIE)) throw new Error("dossier _site absent : lance d'abord npm run construire");
  const tousSortie = await fichiers(SORTIE);
  const pages = tousSortie.filter((f) => f.endsWith(".html"));
  const existants = new Set(tousSortie);

  for (const f of pages) {
    const nom = relative(SORTIE, f);
    const html = await readFile(f, "utf8");
    controlerPage(nom, html, existants);
    controlerFormulaires(nom, html);
    const pageMentions = nom === join("mentions-legales", "index.html");
    if (!pageMentions && COORDONNEES.some((v) => html.includes(v) || html.includes(echapper(v)))) erreur(nom, "coordonnées de l'éditeur hors des mentions légales");
    controlerTexte(nom, texteVisible(pageMentions ? retirerCoordonnees(html) : html));
  }

  // Secrets et termes privés : sorties et sources du site, y compris l'action GitHub si elle est présente.
  const sources = await fichiers(RACINE, ["node_modules", `${join(RACINE, "_site")}`, ".git"]);
  const flux = join(RACINE, "../.github");
  if (existsSync(flux)) sources.push(...(await fichiers(flux)));
  const textuels = [".js", ".mjs", ".cjs", ".json", ".njk", ".md", ".html", ".css", ".txt", ".yml", ".yaml", ".xml", ".svg", ".ics", ".webmanifest", ""];
  for (const f of [...sources, ...tousSortie]) {
    if (!textuels.includes(extname(f))) continue;
    const nomRelatif = relative(SORTIE, f);
    const brut = await readFile(f, "utf8");
    const contenu = nomRelatif === join("mentions-legales", "index.html") ? retirerCoordonnees(brut) : brut;
    const nom = relative(RACINE, f);
    for (const [motif, libelle] of MOTIFS_SECRETS) if (motif.test(contenu)) erreur(nom, `${libelle} détecté`);
    if (!f.endsWith("verifier-site.mjs") && contientTermePrive(contenu)) erreur(nom, "terme privé détecté (nom de personne ou outil interne)");
  }

  await controlerContrastes();
  await controlerFichiers(existants);

  console.log(`Contrôle de ${pages.length} pages et ${sources.length} fichiers sources.`);
  for (const a of avertissements) console.warn(`  ! ${a}`);
  if (erreurs.length) {
    for (const e of erreurs) console.error(`  ✗ ${e}`);
    console.error(`${erreurs.length} erreur(s) : construction refusée.`);
    process.exit(1);
  }
  console.log("  Aucune erreur.");
}

principal().catch((e) => { console.error(`Échec : ${e.message}`); process.exit(1); });
