#!/usr/bin/env node
// Contrôles des fonctions qui tournent dans le navigateur ou sur le service facultatif, sans navigateur ni réseau.
import assert from "node:assert/strict";
globalThis.document = { documentElement: { dataset: {} }, querySelector: () => null, querySelectorAll: () => [], addEventListener() {} };
const { distance, corriger } = await import("../src/assets/js/outillage.js");
const { semaine, serie, badges } = await import("../src/assets/js/progres.js");
const { avancer, melanger } = await import("../src/assets/js/portefeuille.js");
const jeu = await import("../contenus/bourse-jeu.mjs");
const { qr } = await import("../src/assets/js/qr.js");

// Recherche : fautes courantes ramenées au bon mot, mots justes laissés tels quels
assert.equal(distance("dividende", "dividande"), 1); assert.equal(distance("livret", "livert"), 1); assert.equal(distance("pea", "inflation"), 3);
const mots = new Set("livret dividende assurance vie emprunteur inflation retraite notaire usure pea per epargne precaution succession".split(" "));
for (const [faux, juste] of [["dividande", "dividende"], ["asurance", "assurance"], ["retraitte", "retraite"], ["inflasion", "inflation"], ["suxession", "succession"], ["livret", "livret"], ["pea", "pea"], ["epar", "epar"], ["2027", "2027"], ["notte", "notte"], ["musure", "musure"]]) assert.equal(corriger(faux, mots), juste, `${faux} → ${corriger(faux, mots)}`);

// Séries en semaines, y compris au passage de l'année
assert.equal(semaine(Date.UTC(2026, 11, 31, 12)), "2026-53"); assert.equal(semaine(Date.UTC(2027, 0, 3, 12)), "2026-53"); assert.equal(semaine(Date.UTC(2027, 0, 4, 12)), "2027-01");
const t = Date.UTC(2027, 0, 13, 12), w = (i) => semaine(t - i * 7 * 864e5);
assert.equal(serie([w(0), w(1), w(2)], t), 3); assert.equal(serie([w(1), w(2)], t), 2); assert.equal(serie([w(2)], t), 0); assert.equal(serie([], t), 0);
const b = badges({ lus: { a: 3, b: null }, outils: [], semaines: [] }, [["Test", ["a", "b"]]]); assert.equal(b.find((x) => x.nom === "Rubrique Test").obtenu, true); assert.equal(b.find((x) => x.nom === "Dix notions").obtenu, false);

// Jeu : dix années complètes, parts de départ à 100 %, cumul du CAC 40 égal à ses clôtures (4 637,06 fin 2015, 8 149,50 fin 2025)
assert.equal(jeu.supports.reduce((s, x) => s + x[3], 0), 100);
for (const [nom, , v] of jeu.supports) { assert.equal(v.length, jeu.annees.length, nom); assert.ok(v.every((x) => Number.isFinite(x) && x > -100 && x < 150), nom); }
assert.ok(jeu.annees.every((a) => jeu.evenements[a]) && jeu.inflation.every(Number.isFinite));
assert.ok(Math.abs(jeu.supports[1][2].reduce((a, v) => a * (1 + v / 100), 1) - 8149.5 / 4637.06) < 0.002);
assert.equal(jeu.livretMoyen(2020), 0.52); assert.equal(jeu.livretMoyen(2024), 3);
for (let i = 0; i < 200; i++) assert.deepEqual(melanger(10).sort((a, b) => a - b), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
{ const sans = avancer([5000, 5000], [50, 50], [10, -10], false); assert.deepEqual([sans.frais, sans.valeurs.map(Math.round)], [0, [5500, 4500]]); const avec = avancer([10000, 0], [50, 50], [0, 0], true); assert.equal(avec.frais, 25); assert.equal(Math.round(avec.valeurs[0] + avec.valeurs[1]), 9975); }

// Code QR : taille attendue, trois repères de coin, refus d'un texte trop long
for (const [texte, taille] of [["a", 21], ["https://play.google.com/store/apps/details?id=fr.exemple", 33]]) { const m = qr(texte); assert.equal(m.length, taille); for (const [x, y] of [[3, 3], [taille - 4, 3], [3, taille - 4]]) assert.ok(m[y][x] && m[y][x + 3] && !m[y][x + 2]); }
assert.throws(() => qr("a".repeat(4000)));

// Assistant : refus attendus, puis une réponse simulée dont les pages inconnues sont retirées
const { default: service } = await import("../assistant/worker.mjs");
const kv = new Map(), env = { ORIGINE: "https://exemple.fr", CLE_API: "x", MAX_PAR_JOUR: "1", COMPTEUR: { get: async (k) => kv.get(k), put: async (k, v) => kv.set(k, v) } };
const demande = (corps, o = {}) => new Request("https://service.exemple/", { method: "POST", headers: { origin: "https://exemple.fr", ...o }, body: typeof corps === "string" ? corps : JSON.stringify(corps) });
const bon = { question: "Le Livret A est-il imposable ?", extraits: [{ titre: "Livret A", url: "/epargne/livret-a/", texte: "Les intérêts sont exonérés." }] };
const statut = async (r, e = env) => (await service.fetch(r, e)).status;
assert.equal(await statut(demande(bon), {}), 503); assert.equal(await statut(demande(bon, { origin: "https://autre.fr" })), 403); assert.equal(await statut(demande("{")), 400); assert.equal(await statut(demande({ question: "abc", extraits: [{ url: "https://autre.fr/", texte: "x" }] })), 400); assert.equal(await statut(demande("a".repeat(9000))), 413);
const vraiFetch = globalThis.fetch; let envoye;
globalThis.fetch = async (u, o) => { envoye = [u, JSON.parse(o.body), o.headers]; return new Response(JSON.stringify({ stop_reason: "end_turn", content: [{ type: "text", text: JSON.stringify({ reponse: "Non, les intérêts sont exonérés.", pages: ["/epargne/livret-a/", "/inconnue/"] }) }] })); };
const rep = await service.fetch(demande(bon), env); assert.equal(rep.status, 200); assert.deepEqual((await rep.json()).pages, ["/epargne/livret-a/"]); assert.equal(envoye[1].messages.length, 1); assert.ok(!JSON.stringify(envoye[1]).includes("autre.fr"));
assert.equal(await statut(demande(bon)), 429); // plafond du jour atteint
globalThis.fetch = vraiFetch;
console.log("Recherche, progression, jeu, code QR et assistant : tous les cas de contrôle passent.");
