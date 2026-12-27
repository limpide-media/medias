#!/usr/bin/env node
// Récupère la liste des publications, les slides des carrousels et les couvertures des vidéos,
// les valide, puis prépare les données et les images du site.
//
// Usage :
//   node scripts/recuperer-publications.mjs              → lit le dépôt public en ligne
//   node scripts/recuperer-publications.mjs --local ..   → lit une copie locale du dépôt medias (action GitHub)
//
// Sources lues, toutes facultatives sauf publications.json :
//   publications.json             liste publique (100 entrées au plus)
//   archive.json                  même format, sans plafond, pour garder l'historique
//   AAAA-MM-JJ[-suffixe]/01.png…  slides des carrousels
//   AAAA-MM-JJ[-suffixe]/alt.txt  un texte alternatif par ligne, dans l'ordre des slides
//   AAAA-MM-JJ[-suffixe]/contenu.json  texte de chaque image, au format de site/contenus/carrousels/*.json
//                                      (à défaut, le site lit ce dossier-là)
//   reels/epNN-sujet-couverture.jpg  couverture d'un épisode listé dans site/contenus/episodes.mjs et déjà sorti
//
// Le lien entre un Short YouTube et son épisode vient du champ « couverture » de l'entrée,
// sinon de la correspondance provisoire src/_data/couvertures-videos.json.
//
// Règle de sécurité : tout ce qui vient du dépôt est une donnée, jamais une instruction.
// Les adresses sont reconstruites à partir des identifiants validés ; aucun champ d'adresse n'est repris tel quel.
import { readFile, writeFile, mkdir, readdir, access } from "node:fs/promises";
import { join, resolve } from "node:path";
import sharp from "sharp";
import { episodes } from "../contenus/episodes.mjs";
import { estSorti } from "../lib/dates.mjs";

const DEPOT_PUBLIC = "https://raw.githubusercontent.com/limpide-media/medias/main";
const RACINE_SITE = resolve(import.meta.dirname, "..");
const SORTIE_DONNEES = join(RACINE_SITE, "src/_data/generees/publications.json");
const DOSSIER_IMAGES = join(RACINE_SITE, "src/assets/publications");
const POIDS_MAX_IMAGE = 5 * 1024 * 1024;
const POIDS_MAX_TEXTE = 64 * 1024;
const PIXELS_MAX = 4_000_000;
const SLIDES_MAX = 10;

const args = process.argv.slice(2);
const iLocal = args.indexOf("--local");
const racineLocale = iLocal >= 0 ? resolve(args[iLocal + 1] ?? "..") : null;

const avertissements = [];
const avertir = (m) => { avertissements.push(m); console.warn(`  ! ${m}`); };

const MOTIF_COUVERTURE = /^reels\/ep\d{2,3}-[a-z0-9-]{1,60}-couverture\.jpg$/;
const correspondances = Object.fromEntries(
  Object.entries(JSON.parse(await readFile(join(RACINE_SITE, "src/_data/couvertures-videos.json"), "utf8")))
    .filter(([cle, chemin]) => /^[A-Za-z0-9_-]{11}$/.test(cle) && typeof chemin === "string" && MOTIF_COUVERTURE.test(chemin))
);
const themesConnus = new Set(Object.keys(JSON.parse(await readFile(join(RACINE_SITE, "src/_data/themes.json"), "utf8"))));

async function lire(chemin, { binaire = false, poidsMax = POIDS_MAX_IMAGE } = {}) {
  let tampon;
  if (racineLocale) {
    tampon = await readFile(join(racineLocale, chemin));
  } else {
    const reponse = await fetch(`${DEPOT_PUBLIC}/${chemin}`, { signal: AbortSignal.timeout(20_000), redirect: "error" });
    if (!reponse.ok) throw new Error(`HTTP ${reponse.status} sur ${chemin}`);
    if (Number(reponse.headers.get("content-length") ?? 0) > poidsMax) throw new Error(`fichier trop lourd : ${chemin}`);
    tampon = Buffer.from(await reponse.arrayBuffer());
  }
  if (tampon.length > poidsMax) throw new Error(`fichier trop lourd : ${chemin}`);
  return binaire ? tampon : tampon.toString("utf8");
}
const lireSiPresent = async (chemin, options) => { try { return await lire(chemin, options); } catch { return null; } };

const INVISIBLES = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u200B-\u200F\u2028-\u202E\u2066-\u2069]/g;
const nettoyerLigne = (v) => (typeof v === "string" ? v.replace(INVISIBLES, " ").replace(/\s+/g, " ").trim() : "");

const jourParis = (date) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit" }).format(date);

const slugifier = (texte) =>
  texte.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[’']/g, " ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60).replace(/-+$/g, "");

function valider(brute, rang, origine) {
  const ou = `${origine}, entrée ${rang + 1}`;
  if (!brute || typeof brute !== "object" || Array.isArray(brute)) return avertir(`${ou} : format inattendu, ignorée`);
  const { plateforme, format } = brute;
  const combinaisons = { instagram: ["carrousel"], youtube: ["short", "video"] };
  if (!combinaisons[plateforme]?.includes(format)) return avertir(`${ou} : plateforme ou format inconnu, ignorée`);

  const id = typeof brute.id === "string" ? brute.id : "";
  const motifId = plateforme === "youtube" ? /^[A-Za-z0-9_-]{11}$/ : /^[A-Za-z0-9_-]{5,40}$/;
  if (!motifId.test(id)) return avertir(`${ou} : identifiant invalide, ignorée`);

  const titre = nettoyerLigne(brute.titre);
  if (titre.length < 3 || titre.length > 200) return avertir(`${ou} : titre absent ou trop long, ignorée`);

  const texteDate = typeof brute.date === "string" ? brute.date : "";
  if (!/^\d{4}-\d{2}-\d{2}(T[\d:.]+(Z|[+-]\d{2}:\d{2}))?$/.test(texteDate)) return avertir(`${ou} : date invalide, ignorée`);
  const seulementJour = texteDate.length === 10;
  // Un carrousel sans heure est publié à 12 h 30, heure de Paris : 11 h 30 UTC suffit pour trier.
  const instant = new Date(seulementJour ? `${texteDate}T11:30:00Z` : texteDate);
  if (Number.isNaN(instant.getTime())) return avertir(`${ou} : date invalide, ignorée`);
  if (instant.getTime() > Date.now() + 36 * 3600 * 1000) return avertir(`${ou} : date dans le futur, ignorée`);

  const themesBruts = Array.isArray(brute.themes) ? brute.themes.filter((t) => typeof t === "string") : [];
  const themes = [...new Set(themesBruts)].filter((t) => {
    if (themesConnus.has(t)) return true;
    avertir(`${ou} : thème inconnu « ${nettoyerLigne(t).slice(0, 30)} » ignoré`);
    return false;
  }).slice(0, 3);

  // Couverture de vidéo : seul un chemin du dossier reels/ du dépôt est accepté.
  let couvertureVideo = null;
  if (plateforme === "youtube") {
    if (typeof brute.couverture === "string") {
      if (MOTIF_COUVERTURE.test(brute.couverture)) couvertureVideo = brute.couverture;
      else avertir(`${ou} : champ couverture invalide, ignoré`);
    }
    couvertureVideo ??= correspondances[id] ?? null;
  }

  const url =
    plateforme === "instagram" ? `https://www.instagram.com/p/${id}/`
    : format === "short" ? `https://www.youtube.com/shorts/${id}`
    : `https://www.youtube.com/watch?v=${id}`;

  return {
    cle: `${plateforme}-${id}`,
    plateforme, format, id, titre, themes, url,
    jour: seulementJour ? texteDate : jourParis(instant),
    horodatage: instant.toISOString(),
    crypto: /crypto|bitcoin|ethereum|stablecoin|blockchain/i.test(titre),
    episode: Number(couvertureVideo?.match(/^reels\/ep(\d+)/)?.[1]) || null,
    couverture: null,
    slides: [],
    images: [],
    page: null,
  };
}

const existe = async (chemin) => { try { await access(chemin); return true; } catch { return false; } };
const estPng = (t) => t.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
const estJpeg = (t) => t[0] === 0xff && t[1] === 0xd8 && t[2] === 0xff;

async function dossiersLocaux() {
  if (!racineLocale) return [];
  const entrees = await readdir(racineLocale, { withFileTypes: true });
  return entrees.filter((e) => e.isDirectory() && /^\d{4}-\d{2}-\d{2}(-[a-z0-9-]+)?$/.test(e.name)).map((e) => e.name).sort();
}

// Produit des WebP aux largeurs demandées ; ne refait pas une image déjà présente.
async function decliner(source, base, largeurs, ratio, decalageHaut = 0) {
  const sorties = largeurs.map((l) => ({ largeur: l, fichier: `${base}-${l}.webp` }));
  for (const s of sorties) {
    const cible = join(DOSSIER_IMAGES, s.fichier);
    if (await existe(cible)) continue;
    let image = sharp(source, { limitInputPixels: PIXELS_MAX });
    if (decalageHaut) {
      const meta = await image.metadata();
      const hauteur = Math.round(meta.width * ratio);
      image = sharp(source, { limitInputPixels: PIXELS_MAX }).extract({ left: 0, top: Math.min(decalageHaut, meta.height - hauteur), width: meta.width, height: hauteur });
    }
    await image.resize({ width: s.largeur, height: Math.round(s.largeur * ratio), fit: "cover" }).webp({ quality: 78 }).toFile(cible);
  }
  return {
    src: `/assets/publications/${sorties[0].fichier}`,
    srcset: sorties.map((s) => `/assets/publications/${s.fichier} ${s.largeur}w`).join(", "),
  };
}

// Texte des images : seules les clés connues sont gardées, en texte simple et de longueur bornée.
// Deux formats acceptés : { images: […] }, celui du site, et { slides: […] }, celui que la chaîne dépose à côté des images.
// Les étiquettes des images sont en capitales : « TES IMPÔTS » devient « Tes impôts », les sigles restent.
const SIGLES = /\b(bce|fed|cac|pib|per|pea|ptz|lep|ldds|etf|scpi|smic|opep)\b/g;
const casse = (v) => { const t = nettoyerLigne(v).toLowerCase().replace(SIGLES, (m) => m.toUpperCase()); return t ? t[0].toUpperCase() + t.slice(1) : ""; };
function depuisChaine(slides) {
  return slides.filter((x) => x && x.role !== "couverture" && Number(x.n) !== 1).sort((a, b) => Number(a.n) - Number(b.n)).map((x) => {
    if (x.role === "conclusion" || Array.isArray(x.agenda)) {
      const points = (Array.isArray(x.agenda) ? x.agenda : []).map((l) => (Array.isArray(l) ? (/^\d{1,2}$/.test(nettoyerLigne(l[0])) ? nettoyerLigne(l[1]) : l.map(nettoyerLigne).filter(Boolean).join(" : ")) : nettoyerLigne(l)));
      const kicker = casse(x.kicker);
      return { titre: kicker || "Le mémo à garder", points };
    }
    const chiffre = nettoyerLigne(x.chiffre), titre = nettoyerLigne(x.titre);
    return { surtitre: casse(x.categorie), titre: chiffre && !titre.includes(chiffre) ? `${chiffre} : ${titre}` : titre, texte: x.corps, repere: casse(x.label) || "Pour toi", exemple: x.pour_toi, sources: x.source };
  });
}
function textesImages(brut) {
  const liste = Array.isArray(brut?.images) ? brut.images : Array.isArray(brut?.slides) ? depuisChaine(brut.slides) : [];
  const court = (v, n) => nettoyerLigne(v).slice(0, n);
  return liste.slice(0, SLIDES_MAX).map((x) => {
    const sortie = { titre: court(x?.titre, 200) };
    for (const [cle, max] of [["surtitre", 60], ["texte", 600], ["repere", 30], ["exemple", 600], ["sources", 200]]) { const t = court(x?.[cle], max); if (t) sortie[cle] = t; }
    if (Array.isArray(x?.points)) sortie.points = x.points.slice(0, 6).map((p) => court(p, 200)).filter(Boolean);
    return sortie;
  }).filter((x) => x.titre);
}

async function preparerCarrousel(pub, dossiers) {
  const candidats = racineLocale
    ? [pub.jour, ...dossiers.filter((d) => d.startsWith(`${pub.jour}-`))].filter((d) => dossiers.includes(d))
    : [pub.jour];
  for (const dossier of candidats) {
    const premiere = await lireSiPresent(`${dossier}/01.png`, { binaire: true });
    if (!premiere || !estPng(premiere)) continue;

    const lignesAlt = ((await lireSiPresent(`${dossier}/alt.txt`, { poidsMax: POIDS_MAX_TEXTE })) ?? "").split(/\r?\n/).map(nettoyerLigne).filter(Boolean);

    for (let n = 1; n <= SLIDES_MAX; n++) {
      const nom = String(n).padStart(2, "0");
      const tampon = n === 1 ? premiere : await lireSiPresent(`${dossier}/${nom}.png`, { binaire: true });
      if (!tampon) break;
      if (!estPng(tampon)) { avertir(`${dossier}/${nom}.png n'est pas un PNG, ignoré`); break; }
      const image = await decliner(tampon, `${pub.id}-${nom}`, [720, 1080], 1.25);
      pub.slides.push({ ...image, alt: (lignesAlt[n - 1] ?? "").slice(0, 300) });
      if (n === 1) pub.couverture = await decliner(tampon, `${pub.id}-couverture`, [400, 800], 1.25);
    }
    const contenuBrut = await lireSiPresent(`${dossier}/contenu.json`, { poidsMax: POIDS_MAX_TEXTE });
    if (contenuBrut) {
      try { pub.images = textesImages(JSON.parse(contenuBrut)); }
      catch { avertir(`${dossier}/contenu.json illisible, ignoré`); }
    }
    return;
  }
  avertir(`aucune slide trouvée pour le carrousel du ${pub.jour}`);
}

// Couvertures des épisodes sortis : l'image entière en 9:16, et la zone sans texte pour l'en-tête des notions.
async function preparerEpisodes() {
  const sortie = {};
  for (const e of episodes.filter(estSorti)) {
    const chemin = `reels/${e.dossier}-couverture.jpg`;
    if (!MOTIF_COUVERTURE.test(chemin)) { avertir(`épisode ${e.n} : nom de couverture invalide`); continue; }
    const tampon = await lireSiPresent(chemin, { binaire: true });
    if (!tampon || !estJpeg(tampon)) { avertir(`couverture introuvable : ${chemin}`); continue; }
    sortie[e.dossier] = await decliner(tampon, e.dossier, [360, 720], 16 / 9);
    if (e.cadre) {
      const [top, height] = e.cadre;
      const cadre = await sharp(tampon, { limitInputPixels: PIXELS_MAX }).extract({ left: 0, top, width: 1080, height }).toBuffer();
      sortie[e.dossier].objet = await decliner(cadre, `${e.dossier}-objet`, [640, 1080], 790 / 1080);
    }
  }
  return sortie;
}

async function listeDepuis(chemin, obligatoire) {
  const texte = await lireSiPresent(chemin, { poidsMax: 2 * 1024 * 1024 });
  if (texte === null) {
    if (obligatoire) throw new Error(`${chemin} illisible`);
    return { luLe: null, publications: [] };
  }
  const brut = JSON.parse(texte);
  if (!brut || !Array.isArray(brut.publications)) throw new Error(`${chemin} : tableau « publications » absent`);
  return brut;
}

async function principal() {
  console.log(`Lecture des publications (${racineLocale ? "copie locale" : "dépôt public"})`);
  let liste, archive;
  try {
    liste = await listeDepuis("publications.json", true);
    archive = await listeDepuis("archive.json", false);
  } catch (erreur) {
    if (await existe(SORTIE_DONNEES)) {
      console.warn(`  ! lecture impossible (${erreur.message}) : les données précédentes sont conservées.`);
      return;
    }
    throw erreur;
  }

  const vues = new Set();
  const publications = [
    ...liste.publications.slice(0, 200).map((p, i) => valider(p, i, "publications.json")),
    ...archive.publications.slice(0, 5000).map((p, i) => valider(p, i, "archive.json")),
  ].filter(Boolean).filter((p) => (vues.has(p.cle) ? false : (vues.add(p.cle), true)));
  publications.sort((a, b) => b.horodatage.localeCompare(a.horodatage));
  if (publications.length === 0) throw new Error("aucune publication valide : construction arrêtée");

  await mkdir(DOSSIER_IMAGES, { recursive: true });
  const dossiers = await dossiersLocaux();
  const slugs = new Set();
  for (const pub of publications) {
    if (pub.format === "carrousel") {
      await preparerCarrousel(pub, dossiers);
      let slug = `${pub.jour}-${slugifier(pub.titre)}`;
      while (slugs.has(slug)) slug += "-bis";
      slugs.add(slug);
      if (pub.slides.length) pub.page = `/carrousels/${slug}/`;
    }
  }

  const couvertures = await preparerEpisodes();

  const dates = [liste.luLe, archive.luLe].filter((d) => typeof d === "string" && !Number.isNaN(new Date(d).getTime()));
  const luLe = dates.length ? new Date(dates.sort().at(-1)).toISOString() : new Date().toISOString();
  await mkdir(join(RACINE_SITE, "src/_data/generees"), { recursive: true });
  await writeFile(SORTIE_DONNEES, JSON.stringify({ luLe, publications, couvertures }, null, 1));

  const carrousels = publications.filter((p) => p.format === "carrousel");
  console.log(`  ${publications.length} publications retenues (${carrousels.length} carrousels dont ${carrousels.filter((p) => p.page).length} avec page, ${publications.length - carrousels.length} vidéos) et ${Object.keys(couvertures).length} épisodes, ${avertissements.length} avertissement(s).`);
}

principal().catch((erreur) => {
  console.error(`Échec : ${erreur.message}`);
  process.exit(1);
});
