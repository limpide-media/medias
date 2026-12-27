#!/usr/bin/env node
// Dessine les images de partage (1200 × 630) des notions, rubriques, outils et carrousels, puis les icônes du site.
// Une image déjà présente n'est pas refaite. Les anciennes sont supprimées.
import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, rm } from "node:fs/promises";
import { join, resolve } from "node:path";
import sharp from "sharp";
import pages from "../lib/pages/index.mjs";
import { clePartage, fichierPartage, cleResume, fichierResume } from "../lib/partage.mjs";
import { notions } from "../lib/donnees.mjs";
import { echapper, typographie } from "../lib/texte.mjs";

const RACINE = resolve(import.meta.dirname, "..");
const PARTAGE = join(RACINE, "src/assets/partage"), IMG = join(RACINE, "src/assets/img");
const GRAS = join(RACINE, "polices/LimpideImageGras.ttf"), TEXTE = join(RACINE, "polices/LimpideImageTexte.ttf"), RESUMES = join(RACINE, "src/assets/resumes");

// Bloc de texte, en Pango : la police vient du fichier fourni, sans dépendre du système.
async function bloc(contenu, { taille, couleur, largeur, hauteur, interligne = 0, lettres = 0, gras = true }) {
  const markup = `<span foreground="${couleur}" size="${Math.round(taille * 1024)}" letter_spacing="${Math.round(lettres * 1024)}">${contenu}</span>`;
  return sharp({ text: { text: markup, font: gras ? "LimpideImageGras" : "LimpideImageTexte", fontfile: gras ? GRAS : TEXTE, width: largeur, ...(hauteur ? { height: hauteur } : {}), dpi: 72, rgba: true, spacing: interligne, wrap: "word" } }).png().toBuffer({ resolveWithObject: true });
}
async function titre(texte, largeur, hauteurMax) {
  for (const taille of [84, 76, 68, 60, 54, 48, 42]) {
    const b = await bloc(echapper(typographie(texte)), { taille, couleur: "#FFFFFF", largeur, lettres: -taille * 0.045, interligne: -Math.round(taille * 0.1) });
    if (b.info.height <= hauteurMax && b.info.width <= largeur) return b;
  }
  throw new Error(`titre trop long pour l'image : ${texte}`);
}
async function dessiner(p, fichier) {
  const notion = p.notion, e = notion?.episode;
  const couverture = p.couvertureFichier ? join(RACINE, "src", p.couvertureFichier) : e ? join(RACINE, "src", e.couverture.srcset.split(", ").at(-1).split(" ")[0]) : null;
  const calques = [];
  let largeurTexte = 1060;
  if (couverture && existsSync(couverture)) {
    const h = 630, l = notion ? 354 : 504;
    calques.push({ input: await sharp(couverture).resize({ width: l, height: h, fit: "cover" }).png().toBuffer(), left: 1200 - l, top: 0 });
    largeurTexte = 1200 - l - 70 - 48;
  } else if (notion) {
    const c = await bloc(echapper(typographie(notion.chiffres[0][0])), { taille: 96, couleur: "#DF754C", largeur: 1060, lettres: -5 });
    calques.push({ input: c.data, left: 66, top: 470 });
  } else calques.push({ input: { create: { width: 1200, height: 18, channels: 3, background: "#DF754C" } }, left: 0, top: 612 });
  const t = await titre(p.partageTexte, largeurTexte, couverture ? 420 : 320);
  calques.push({ input: t.data, left: 68, top: 150 });
  const logo = await bloc('limpide<span foreground="#DF754C">.</span>', { taille: 46, couleur: "#FFFFFF", largeur: 400, lettres: -2 });
  calques.push({ input: logo.data, left: 68, top: 60 });
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#0B0B0C" } }).composite(calques).jpeg({ quality: 82, mozjpeg: true }).toFile(fichier);
}

// Résumé d'une notion : le mot, sa définition, trois chiffres, la phrase à savoir, la source.
async function dessinerResume(n, fichier) {
  const L = 1080, H = 1350, M = 72, calques = []; let y = 64;
  const poser = async (contenu, o, avant = 0) => { const b = await bloc(contenu, o); y += avant; calques.push({ input: b.data, left: o.x ?? M, top: Math.round(y) }); y += b.info.height; return b; };
  const texte = (t) => echapper(typographie(t));
  await poser('limpide<span foreground="#DF754C">.</span>', { taille: 44, couleur: "#0B0B0C", largeur: 500, lettres: -2 });
  let titreFait = false;
  for (const taille of [104, 92, 80, 70, 60]) { const b = await bloc(texte(n.nom), { taille, couleur: "#0B0B0C", largeur: L - 2 * M, lettres: -taille * 0.045, interligne: -Math.round(taille * 0.12) }); if (b.info.width <= L - 2 * M && b.info.height <= 230) { y += 70; calques.push({ input: b.data, left: M - 4, top: Math.round(y) }); y += b.info.height; titreFait = true; break; } }
  if (!titreFait) throw new Error(`résumé : titre trop long pour « ${n.nom} »`);
  await poser(texte(n.definition), { taille: n.definition.length > 260 ? 32 : 36, couleur: "#3D3D40", largeur: L - 2 * M, interligne: 10, gras: false }, 34);
  y += 44;
  const rangs = [];
  for (const [c, l] of n.chiffres) {
    const a = await bloc(texte(c).replace(/\u202f/g, "\u00a0"), { taille: c.length > 12 ? 44 : 64, couleur: "#0B0B0C", largeur: 420, lettres: -1.6 }), b = await bloc(texte(l), { taille: 32, couleur: "#3D3D40", largeur: L - 2 * M - 450, interligne: 6, gras: false });
    rangs.push([a, b, Math.max(a.info.height, b.info.height)]);
  }
  const savoir = await bloc(texte(n.aSavoir.length <= 170 ? n.aSavoir : n.aSavoir.split(/(?<=[.?!]) /)[0]).replace(/\u202f(?=\d)/g, "\u00a0"), { taille: 32, couleur: "#0B0B0C", largeur: L - 2 * M - 72, interligne: 8, gras: true, lettres: -0.6 });
  const pied = await bloc(texte(`${n.verifie ? `Vérifié en ${n.verifie}. ` : ""}Information générale, pas un conseil en investissement.`), { taille: 22, couleur: "#6E6E73", largeur: L - 2 * M, gras: false });
  const haut = H - 64 - pied.info.height - 36 - (savoir.info.height + 64);
  // Les trois lignes de chiffres se partagent la place restante, sans dépasser 56 pixels de marge.
  const libre = haut - 28 - y - rangs.reduce((s, [, , h]) => s + h, 0), marge = Math.min(56, Math.floor(libre / 6));
  if (marge < 10) throw new Error(`résumé : texte trop long pour « ${n.nom} » (marge de ${marge} pixels)`);
  for (const [a, b, h] of rangs) {
    calques.push({ input: { create: { width: L - 2 * M, height: 2, channels: 3, background: "#E2E1DD" } }, left: M, top: Math.round(y) });
    calques.push({ input: a.data, left: M, top: Math.round(y + marge + (h - a.info.height) / 2) }, { input: b.data, left: M + 450, top: Math.round(y + marge + (h - b.info.height) / 2) }); y += h + 2 * marge;
  }
  calques.push({ input: Buffer.from(`<svg width="${L - 2 * M}" height="${savoir.info.height + 64}"><rect width="100%" height="100%" rx="24" fill="#DF754C"/></svg>`), left: M, top: haut }, { input: savoir.data, left: M + 36, top: haut + 32 }, { input: pied.data, left: M, top: H - 64 - pied.info.height });
  await sharp({ create: { width: L, height: H, channels: 3, background: "#FFFFFF" } }).composite(calques).jpeg({ quality: 84, mozjpeg: true }).toFile(fichier);
}

await mkdir(PARTAGE, { recursive: true }); await mkdir(RESUMES, { recursive: true });
const voulues = new Set(); let faites = 0;
for (const p of pages) {
  const cle = clePartage(p); if (!cle) continue;
  voulues.add(`${cle}.jpg`);
  if (!existsSync(fichierPartage(cle))) { await dessiner(p, fichierPartage(cle)); faites++; }
}
for (const f of await readdir(PARTAGE)) if (!voulues.has(f)) await rm(join(PARTAGE, f));
const resumes = new Set(); let nouveaux = 0;
for (const n of notions) { const cle = cleResume(n); resumes.add(`${cle}.jpg`); if (!existsSync(fichierResume(cle))) { await dessinerResume(n, fichierResume(cle)); nouveaux++; } }
for (const f of await readdir(RESUMES)) if (!resumes.has(f)) await rm(join(RESUMES, f));

// Icônes du site installable, tirées du logo vectoriel
const svg = await readFile(join(IMG, "favicon.svg"));
for (const [nom, taille] of [["icone-180", 180], ["icone-192", 192], ["icone-512", 512]]) {
  const cible = join(IMG, `${nom}.png`);
  if (!existsSync(cible)) await sharp(svg, { density: 72 * (taille / 64) }).resize(taille, taille).png().toFile(cible);
}
const masque = join(IMG, "icone-masque-512.png");
if (!existsSync(masque)) await sharp({ create: { width: 512, height: 512, channels: 4, background: "#0B0B0C" } }).composite([{ input: await sharp(svg, { density: 432 }).resize(380, 380).png().toBuffer(), gravity: "centre" }]).png().toFile(masque);
console.log(`Images de partage : ${voulues.size}, dont ${faites} dessinées. Résumés de notions : ${resumes.size}, dont ${nouveaux} dessinés.`);
