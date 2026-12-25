#!/usr/bin/env node
// Vérifie les calculs des outils sur des cas dont le résultat est publié ailleurs (exemples Limpide, barèmes officiels).
import assert from "node:assert/strict";
import * as c from "../src/assets/js/calculs.js";
const proche = (a, b, e = 1) => assert.ok(Math.abs(a - b) <= e, `${a} au lieu de ${b}`);
// Intérêts composés : Léa et Tom, 100 € par mois à 5 %
proche(c.interets({ cap: 0, ver: 100, tx: 5, an: 30, inf: 2 }).total, 81500, 100);
proche(c.interets({ cap: 0, ver: 100, tx: 5, an: 20, inf: 0 }).total, 40600, 100);
proche(c.interets({ cap: 1000, ver: 0, tx: 0, an: 10, inf: 0 }).total, 1000);
// Crédit : 200 000 € sur 20 ans à 3,66 %, 3,37 % et 3,62 %
proche(c.mensualiteHors(200000, 3.66, 240), 1176); proche(c.mensualiteHors(200000, 3.37, 240), 1147); proche(c.mensualiteHors(200000, 3.62, 240), 1172);
proche(c.mensualiteHors(1200, 0, 12), 100);
proche(c.emprunt({ revenus: 3000, encours: 0, duree: 25, taux: 3.57, assurance: 0 }).capital, 208000, 500);
assert.equal(c.emprunt({ revenus: 1000, encours: 400, duree: 20, taux: 3, assurance: 0 }).atteint, true);
// Notaire : droits à 6,3185 %, 5,80665 % et 5,09006 % ; émoluments sur 200 000 € : 1 995,25 € hors TVA
proche(c.tauxDroits(5), 6.3185, 0.0001); proche(c.tauxDroits(4.5), 5.80665, 0.0001); proche(c.tauxDroits(3.8), 5.09006, 0.0001);
proche(c.emoluments(200000) / 1.2, 1995.25, 0.01);
proche(c.notaire({ prix: 300000, neuf: false, departement: 5 }).droits, 18956); proche(c.notaire({ prix: 300000, neuf: false, departement: 5, primo: true }).droits, 17420);
proche(c.notaire({ prix: 300000, neuf: true, departement: 5 }).droits, 1788);
proche(c.notaire({ prix: 250000, neuf: false, departement: 5 }).total, 20000, 300); proche(c.notaire({ prix: 250000, neuf: true, departement: 5 }).total, 6000, 300);
// Impôt : cas publiés dans les carrousels et les notions, puis décote de l'exemple de Bercy (couple, 2 250 € avant décote)
const i = (revenu, o = {}) => c.impot({ revenu, couple: false, enfants: 0, isole: false, ...o });
proche(i(30000).net, 2104); assert.equal(i(30000).tmi, 30); proche(i(30000).moyen, 7, 0.1);
proche(i(70000, { couple: true }).net, 7208); proche(i(70000, { couple: true, enfants: 2 }).net, 3872); assert.equal(i(70000, { couple: true, enfants: 2 }).tmi, 11);
proche(i(150000, { couple: true, enfants: 2 }).net, 27594); assert.equal(i(150000, { couple: true, enfants: 2 }).plafonne, true);
proche(i(45000, { isole: true, enfants: 1 }).net, 2398, 2); proche(i(45000).net, 6604, 1);
assert.equal(i(70000, { couple: true, enfants: 3 }).parts, 4); assert.equal(i(20000, { isole: true, enfants: 1 }).parts, 2); assert.equal(i(10000).net, 0);
{ const rev = 2 * (11600 + 1125 / 0.11); const r = i(rev, { couple: true }); proche(r.brut, 2250, 0.5); proche(r.decote, 1483 - 2250 * 0.4525, 0.5); }
// Budget
assert.deepEqual(c.budget({ revenu: 2000, besoins: 0, envies: 0 }).cible, { besoins: 1000, envies: 600, epargne: 400 });
// Retraite
const a = (annee, mois = 6) => { const r = c.retraite({ mois, annee }); return [r.a, r.m, r.trimestres]; };
assert.deepEqual(a(1964), [62, 9, 170]); assert.deepEqual(a(1965, 3), [62, 9, 170]); assert.deepEqual(a(1965, 4), [63, 0, 171]);
assert.deepEqual(a(1966), [63, 3, 172]); assert.deepEqual(a(1967), [63, 6, 172]); assert.deepEqual(a(1968), [63, 9, 172]); assert.deepEqual(a(1969), [64, 0, 172]); assert.deepEqual(a(1990), [64, 0, 172]);
assert.equal(c.retraite({ mois: 6, annee: 1968 }).date, "mars 2032"); assert.equal(c.retraite({ mois: 1, annee: 1990 }).date, "janvier 2054");
// Acheter ou louer : sans écart de dépense ni évolution, l'achat perd exactement ses frais le premier jour
{ const r = c.acheterLouer({ prix: 200000, apport: 40000, taux: 3, duree: 20, loyer: 800, frais: 8, charges: 1, evoPrix: 0, evoLoyer: 0, rendement: 0 }); proche(r.location[0] - r.achat[0], 16000, 0.01); proche(r.achat[20], 200000, 1); }
{ const cher = { prix: 300000, apport: 60000, taux: 4, duree: 20, frais: 8, charges: 2, evoPrix: 0, evoLoyer: 0, rendement: 3 }; assert.equal(c.acheterLouer({ ...cher, loyer: 500 }).croise, null); assert.ok(c.acheterLouer({ ...cher, loyer: 2500 }).croise <= 3); }
// Chaque outil répond même avec des champs vides ou absurdes
for (const [nom, f] of Object.entries(c.outils)) for (const x of [{}, { revenu: NaN, prix: NaN, montant: -5, an: 1e9, taux: 99, annee: 3 }]) { const r = f(x); for (const t of [...Object.values(r.texte), ...Object.values(r.html ?? {})]) assert.ok(typeof t === "string" && !/NaN|undefined|Infinity/.test(t), `${nom} : ${t}`); }
console.log("Calculs des outils : tous les cas de contrôle passent.");
