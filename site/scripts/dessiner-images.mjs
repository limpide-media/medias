#!/usr/bin/env node
// Dessine les images de partage (1200 × 630) des notions, rubriques, outils et carrousels, puis les icônes du site.
// Une image déjà présente n'est pas refaite. Les anciennes sont supprimées.
import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, rm } from "node:fs/promises";
import { join, resolve } from "node:path";
import sharp from "sharp";
import pages from "../lib/pages/index.mjs";
import { clePartage, fichierPartage } from "../lib/partage.mjs";
import { echapper, typographie } from "../lib/texte.mjs";

const RACINE = resolve(import.meta.dirname, "..");
const PARTAGE = join(RACINE, "src/assets/partage"), IMG = join(RACINE, "src/assets/img");
const GRAS = join(RACINE, "polices/LimpideImageGras.ttf");

// Bloc de texte, en Pango : la police vient du fichier fourni, sans dépendre du système.
async function bloc(contenu, { taille, couleur, largeur, hauteur, interligne = 0, lettres = 0 }) {
  const markup = `<span foreground="${couleur}" size="${Math.round(taille * 1024)}" letter_spacing="${Math.round(lettres * 1024)}">${contenu}</span>`;
  return sharp({ text: { text: markup, font: "LimpideImageGras", fontfile: GRAS, width: largeur, ...(hauteur ? { height: hauteur } : {}), dpi: 72, rgba: true, spacing: interligne, wrap: "word" } }).png().toBuffer({ resolveWithObject: true });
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
  const couverture = p.article && !notion ? join(RACINE, "src", p.couvertureFichier ?? "") : e ? join(RACINE, "src", e.couverture.srcset.split(", ").at(-1).split(" ")[0]) : null;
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

await mkdir(PARTAGE, { recursive: true });
const voulues = new Set(); let faites = 0;
for (const p of pages) {
  const cle = clePartage(p); if (!cle) continue;
  voulues.add(`${cle}.jpg`);
  if (!existsSync(fichierPartage(cle))) { await dessiner(p, fichierPartage(cle)); faites++; }
}
for (const f of await readdir(PARTAGE)) if (!voulues.has(f)) await rm(join(PARTAGE, f));

// Icônes du site installable, tirées du logo vectoriel
const svg = await readFile(join(IMG, "favicon.svg"));
for (const [nom, taille] of [["icone-180", 180], ["icone-192", 192], ["icone-512", 512]]) {
  const cible = join(IMG, `${nom}.png`);
  if (!existsSync(cible)) await sharp(svg, { density: 72 * (taille / 64) }).resize(taille, taille).png().toFile(cible);
}
const masque = join(IMG, "icone-masque-512.png");
if (!existsSync(masque)) await sharp({ create: { width: 512, height: 512, channels: 4, background: "#0B0B0C" } }).composite([{ input: await sharp(svg, { density: 432 }).resize(380, 380).png().toBuffer(), gravity: "centre" }]).png().toFile(masque);
console.log(`Images de partage : ${voulues.size}, dont ${faites} dessinées.`);
