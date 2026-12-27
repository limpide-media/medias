#!/usr/bin/env node
// Transforme un numéro de contenus/lettres.mjs en e-mail HTML prêt à coller dans Brevo (éditeur « Code HTML »).
//   npm run lettre                     → premier numéro de l'archive, ou le numéro type s'il n'y en a pas
//   npm run lettre -- 2027-01-03       → numéro d'une date
// Le fichier est écrit dans _lettres/ (hors du dépôt). Aucun envoi, aucun appel à Brevo.
import { mkdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { lettres, exemple } from "../contenus/lettres.mjs";
import { T, majuscule } from "../lib/texte.mjs";
import { dateLongue } from "../lib/dates.mjs";
import pages from "../lib/pages/index.mjs";
import * as site from "../lib/site.mjs";

const voulu = process.argv[2], l = voulu ? lettres.find((x) => x.date === voulu) : lettres[0] ?? exemple;
if (!l) throw new Error(`aucun numéro daté du ${voulu}`);
if (!/^\d{4}-\d{2}-\d{2}$/.test(l.date) || !l.titre || l.titre.length > 60) throw new Error("date invalide, ou titre absent ou de plus de 60 caractères");
if (l.type && !["dimanche", "speciale"].includes(l.type)) throw new Error("type attendu : dimanche ou speciale");
if (!Array.isArray(l.faits) || l.faits.length < 1 || l.faits.length > 5) throw new Error("de un à cinq faits attendus");
const connues = new Set(pages.map((p) => p.url));
for (const [, , u] of l.faits) if (!connues.has(u)) throw new Error(`lien vers une page absente : ${u}`);

const lien = (u) => `${site.url}${u}`, police = "Inter,Helvetica,Arial,sans-serif", speciale = l.type === "speciale";
const ligne = ([t, d, u], i) => `<tr><td style="padding:24px 0;border-top:1px solid #E2E1DD"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td width="44" valign="top" style="font:800 30px/1 ${police};color:#0B0B0C">${i + 1}</td><td style="font:400 17px/1.5 ${police};color:#3D3D40"><a href="${lien(u)}" style="font-weight:700;font-size:19px;color:#0B0B0C">${T(t)}</a><br>${T(d)}</td></tr></table></td></tr>`;
const html = `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${T(l.titre)}</title></head>
<body style="margin:0;background:#F1F0EC">
<div style="display:none;max-height:0;overflow:hidden">${T(l.faits.map(([t]) => t).join(" · "))}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F1F0EC"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#FFFFFF;border-radius:20px"><tr><td style="padding:36px 32px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
<tr><td style="font:800 26px/1 ${police};letter-spacing:-1px;color:#0B0B0C">limpide<span style="color:#DF754C">.</span></td><td align="right" style="font:400 14px/1.3 ${police};color:#6E6E73">${T(`${speciale ? "Édition spéciale · " : ""}${majuscule(dateLongue(l.date, true))}`)}</td></tr>
<tr><td colspan="2" style="padding:32px 0 24px;font:800 32px/1.08 ${police};letter-spacing:-1px;color:#0B0B0C">${T(l.titre)}</td></tr></table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${l.faits.map(ligne).join("")}${l.retenir ? `<tr><td style="padding:24px;background:#DF754C;border-radius:14px;font:700 18px/1.4 ${police};color:#0B0B0C">${T(l.retenir)}</td></tr>` : ""}</table>
<p style="margin:28px 0 0"><a href="${site.url}/" style="display:inline-block;padding:16px 28px;border-radius:999px;background:#0B0B0C;color:#FFFFFF;font:700 16px/1.2 ${police};text-decoration:none">Lire la suite sur Limpide</a></p>
<p style="margin:28px 0 0;font:400 14px/1.5 ${police};color:#6E6E73">${T(site.mention)}<br>Tu reçois cette lettre parce que tu l’as demandée. <a href="{{ unsubscribe }}" style="color:#3D3D40">Me désinscrire</a> · <a href="{{ mirror }}" style="color:#3D3D40">Lire dans le navigateur</a> · <a href="${site.url}/newsletter/inviter/" style="color:#3D3D40">Inviter un proche</a></p>
</td></tr></table></td></tr></table></body></html>
`;
const dossier = resolve(import.meta.dirname, "../_lettres"); await mkdir(dossier, { recursive: true });
const fichier = join(dossier, `lettre-${l.date}.html`); await writeFile(fichier, html);
await writeFile(join(dossier, `lettre-${l.date}.txt`), `${l.titre}\n\n${l.faits.map(([t, d, u], i) => `${i + 1}. ${t}\n${d}\n${lien(u)}`).join("\n\n")}\n\n${l.retenir ? `${l.retenir}\n\n` : ""}${site.mention}\n`);
console.log(`Lettre écrite : ${fichier}\nObjet proposé : ${speciale ? "Édition spéciale : " : ""}${l.titre}`);
if (site.url.includes("localhost")) console.log("Attention : SITE_URL n'est pas renseignée, les liens pointent vers l'ordinateur local.");
