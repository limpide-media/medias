#!/usr/bin/env node
// Signale les contenus à relire. N'arrête jamais la construction : le résultat s'affiche dans le résumé de l'action GitHub.
//   node scripts/fraicheur.mjs            → date du jour
//   node scripts/fraicheur.mjs 2027-04-02 → simulation à une autre date
import { appendFileSync } from "node:fs";
import { notions } from "../lib/donnees.mjs";
import { chiffres, miseAJour } from "../contenus/chiffres.mjs";
import { guides } from "../contenus/guides.mjs";
import { alertes } from "../contenus/alertes.mjs";
import { mois as changements } from "../contenus/changements.mjs";
import { majCourbes, livretA } from "../contenus/courbes.mjs";
import { verifie as aide } from "../contenus/aide.mjs";
import { annee } from "../contenus/calendrier.mjs";
import { annees as anneesJeu } from "../contenus/bourse-jeu.mjs";

const jour = process.argv[2] ?? new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris" }).format(new Date());
const NOMS = ["janv", "févr", "mars", "avr", "mai", "juin", "juil", "août", "sept", "oct", "nov", "déc"];
const rang = (t) => { const [m, a] = t.toLowerCase().split(/\s+/); const i = NOMS.findIndex((n) => m.startsWith(n)); if (i < 0 || !/^\d{4}$/.test(a ?? "")) throw new Error(`date de vérification illisible : « ${t} »`); return Number(a) * 12 + i; };
const [a, m] = jour.split("-").map(Number), ici = a * 12 + m - 1, trimestre = Math.floor((m - 1) / 3);
const urgent = [], bientot = [];
const age = (nom, date, seuil) => { const d = ici - rang(date); if (d >= seuil) urgent.push([nom, `vérifié en ${date}`, `${d} mois`]); else if (d >= seuil - 1) bientot.push([nom, `vérifié en ${date}`, `${d} mois`]); };

for (const n of notions) age(`Notion ${n.nom}`, n.verifie, 6);
for (const g of guides) age(`Guide ${g.nom}`, g.verifie, 6);
for (const [, lignes] of chiffres) for (const [nom, , , date] of lignes) age(`Chiffre ${nom}`, date, 6);
age("Numéros de la page Aide", aide, 6);

// Rendez-vous réguliers : chacun a une date après laquelle la page ment si personne ne la relit.
const usure = notions.find((n) => n.slug === "taux-d-usure"), ru = rang(usure.verifie);
if (Math.floor(ru / 3) < Math.floor(ici / 3)) urgent.push(["Taux d'usure", `plafonds du trimestre ${Math.floor((ru % 12) / 3) + 1}`, `trimestre ${trimestre + 1} commencé`]);
for (const [mj, nom] of [["02-01", "Livret A, LDDS et LEP"], ["08-01", "Livret A, LDDS et LEP"]]) if (jour >= `${a}-${mj}` && majCourbes < `${a}-${mj}`) urgent.push([nom, `dernier taux connu : ${livretA.at(-1)[0]}`, `révision du ${mj.split("-").reverse().join("/")}`]);
if (changements[0].cle < jour.slice(0, 7)) urgent.push(["Ce qui change ce mois-ci", `page de ${changements[0].nom}`, "nouveau mois à écrire"]);
const joursDepuis = (d) => Math.round((Date.parse(jour) - Date.parse(d)) / 864e5);
if (joursDepuis(miseAJour) > 45) urgent.push(["Chiffres clés", `mis à jour le ${miseAJour}`, `${joursDepuis(miseAJour)} jours`]);
if (joursDepuis(alertes[0].jour) > 60) bientot.push(["Alertes arnaques", `dernière alerte le ${alertes[0].jour}`, `${joursDepuis(alertes[0].jour)} jours`]);
if (annee < a || (annee === a && m === 12)) urgent.push(["Calendrier", `année ${annee}`, "année suivante à préparer"]);
if (anneesJeu.at(-1) < a - 1) urgent.push(["Portefeuille fictif", `dernière année : ${anneesJeu.at(-1)}`, `variations de ${a - 1} à ajouter`]);

const table = (l) => `| Contenu | État | Écart |\n| --- | --- | --- |\n${l.map((x) => `| ${x.join(" | ")} |`).join("\n")}\n`;
const texte = `## Fraîcheur des contenus au ${jour}\n\n${urgent.length ? `### À relire maintenant (${urgent.length})\n\n${table(urgent)}` : "Rien à relire aujourd'hui.\n"}\n${bientot.length ? `### Le mois prochain (${bientot.length})\n\n${table(bientot)}` : ""}`;
console.log(texte);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${texte}\n`);
