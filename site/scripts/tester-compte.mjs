#!/usr/bin/env node
// Contrôle du service du compte : parcours complet, refus attendus et conflits, avec une base SQLite en mémoire.
// Aucun e-mail ne part : l'appel à Brevo est remplacé par une boîte de réception locale.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import service from "../compte/worker.mjs";
import { nettoyer, fusionner, empreinte, prenomPropre } from "../src/assets/js/espace.js";

// Même interface que Cloudflare D1, sur node:sqlite.
export function baseLocale() {
  const db = new DatabaseSync(":memory:"); db.exec(readFileSync(new URL("../compte/schema.sql", import.meta.url), "utf8"));
  const preparer = (sql, args = []) => ({ bind: (...a) => preparer(sql, a), first: async () => db.prepare(sql).get(...args) ?? null, all: async () => ({ results: db.prepare(sql).all(...args) }), run: async () => ({ meta: { changes: Number(db.prepare(sql).run(...args).changes) } }) });
  return { db, prepare: (sql) => preparer(sql), batch: async (l) => { db.exec("BEGIN"); try { const r = []; for (const x of l) r.push(await x.run()); db.exec("COMMIT"); return r; } catch (e) { db.exec("ROLLBACK"); throw e; } } };
}

const SITE = "https://exemple.fr", BASE = baseLocale(), boite = [], brevo = { statut: 201 };
const env = { BASE, SECRET: "x".repeat(40), CLE_BREVO: "factice", ORIGINE: SITE, EXPEDITEUR: "contact@exemple.fr", MAX_ENVOIS: "60" };
globalThis.fetch = async (u, o) => { assert.equal(String(u), "https://api.brevo.com/v3/smtp/email"); if (brevo.statut < 300) boite.push(JSON.parse(o.body)); return new Response("{}", { status: brevo.statut }); };
const appareil = (ip = "1.1.1.1") => {
  let biscuit = "";
  return async (methode, chemin, corps, { origine = SITE, environnement = env, entetes = {} } = {}) => {
    const r = await service.fetch(new Request(`${SITE}/api/compte/${chemin}`, { method: methode, headers: { ...(methode === "GET" ? {} : { origin: origine }), "cf-connecting-ip": ip, ...(corps ? { "content-type": "application/json" } : {}), ...(biscuit ? { cookie: biscuit } : {}), ...entetes }, body: corps && (typeof corps === "string" ? corps : JSON.stringify(corps)) }), environnement);
    const pose = r.headers.get("set-cookie"); if (pose) { assert.match(pose, /^__Secure-limpide=[a-f0-9]*; Path=\/api\/compte\/; Max-Age=\d+; HttpOnly; Secure; SameSite=Strict$/); biscuit = pose.includes("Max-Age=0") ? "" : pose.split(";")[0]; }
    assert.equal(r.headers.get("cache-control"), "no-store");
    const t = await r.text(); return { s: r.status, c: t ? JSON.parse(t) : null };
  };
};
const code = (email) => boite.filter((m) => m.to[0].email === email).at(-1).textContent.match(/\b\d{6}\b/)[0], faux = (c) => String((Number(c) + 1) % 1e6).padStart(6, "0");
const entrer = async (a, email) => { assert.equal((await a("POST", "code", { email })).s, 202); return a("POST", "connexion", { email, code: code(email.trim().toLowerCase()) }); };

// Refus sans compte ni réglage
const a = appareil();
assert.equal((await a("GET", "moi")).s, 401); assert.equal((await a("POST", "code", { email: "a@b.fr" }, { origine: "https://autre.fr" })).s, 403); assert.equal((await a("GET", "moi", null, { entetes: { "sec-fetch-site": "cross-site" } })).s, 403);
assert.equal((await a("POST", "code", { email: "a@b.fr" }, { environnement: { ...env, SECRET: "court" } })).s, 503); assert.equal((await a("GET", "inconnue")).s, 404); assert.equal((await a("POST", "code", "{")).s, 400); assert.equal((await a("POST", "code", "x".repeat(2000))).s, 413);
for (const e of ["", "a", "a@b", "a b@c.fr", "a@b.fr\r\nBcc: c@d.fr", "<x>@b.fr"]) assert.equal((await a("POST", "code", { email: e })).s, 400, e);
assert.equal((await a("POST", "code", { email: "robot@exemple.fr", piege: "x" })).s, 202); assert.equal(boite.length, 0);

// Création, puis cinq essais au plus par code
assert.equal((await a("POST", "code", { email: " Lea@Exemple.fr " })).s, 202); const premier = code("lea@exemple.fr");
for (let i = 0; i < 5; i++) assert.equal((await a("POST", "connexion", { email: "lea@exemple.fr", code: faux(premier) })).s, 400);
assert.equal((await a("POST", "connexion", { email: "lea@exemple.fr", code: premier })).c.erreur, "code");
let r = await entrer(a, "lea@exemple.fr"); assert.deepEqual([r.s, r.c.nouveau], [200, true]);
assert.equal((await a("POST", "connexion", { email: "lea@exemple.fr", code: code("lea@exemple.fr") })).s, 400); // un code sert une fois
r = await a("GET", "moi"); assert.equal(r.c.email, "lea@exemple.fr"); assert.deepEqual(r.c.choix, { favoris: true, progres: true, listes: true, bilan: false }); assert.ok(!JSON.stringify(r.c).includes('"id"'));

// Rien de lisible dans la base : ni code, ni jeton, ni adresse IP
const brut = JSON.stringify(["sessions", "codes", "compteurs"].map((t) => BASE.db.prepare(`SELECT * FROM ${t}`).all())); assert.ok(!brut.includes("1.1.1.1") && !brut.includes("lea@") && !brut.includes(premier));

// Informations et données, deux appareils à la fois
r = await a("PATCH", "moi", { prenom: " Léa <b> ", themes: ["epargne", "Bourse!", "epargne"] }); assert.deepEqual([r.c.prenom, r.c.themes], ["Léa b", ["epargne"]]);
const d1 = { favoris: [{ url: "/epargne/lep/", titre: "LEP", le: 5 }, { url: "https://autre.fr/", titre: "x" }], progres: { lus: { lep: 2 }, outils: [], semaines: ["2026-52"] }, bilan: { le: 1, total: 9, r: { q: "1" } }, intrus: 1 };
r = await a("PUT", "donnees", { version: 0, donnees: d1 }); assert.deepEqual([r.s, r.c.version], [200, 1]);
const b = appareil("2.2.2.2"); r = await entrer(b, "lea@exemple.fr"); assert.equal(r.c.nouveau, false); assert.equal((await b("GET", "moi")).c.appareils, 2);
r = await b("PUT", "donnees", { version: 0, donnees: { favoris: [{ url: "/bourse/pea/", titre: "PEA", le: 9 }], progres: { lus: { lep: 3, pea: null }, outils: [], semaines: [] } } }); assert.equal(r.s, 409); assert.equal(r.c.donnees.bilan, undefined); assert.equal(r.c.donnees.favoris.length, 1); assert.equal(r.c.donnees.intrus, undefined);
const reuni = fusionner(nettoyer({ favoris: [{ url: "/bourse/pea/", titre: "PEA", le: 9 }], progres: { lus: { lep: 3, pea: null } } }), nettoyer(r.c.donnees)); assert.deepEqual([reuni.favoris.map((f) => f.url), reuni.progres.lus], [["/bourse/pea/", "/epargne/lep/"], { lep: 3, pea: null }]);
assert.equal((await b("PUT", "donnees", { version: r.c.version, donnees: reuni })).c.version, 2);
assert.equal((await a("GET", "donnees?version=2")).s, 204); assert.equal((await a("GET", "donnees?version=1")).c.donnees.favoris.length, 2);
assert.equal((await a("PUT", "donnees", { version: 2, donnees: { favoris: [] } })).c.version, 3); r = await a("GET", "donnees"); assert.equal(r.c.donnees.favoris.length, 0); assert.equal(r.c.donnees.progres.lus.lep, 3); // une partie absente reste en place
assert.equal((await a("PATCH", "moi", { choix: { bilan: true, progres: false } })).c.version, 4); r = await a("GET", "donnees"); assert.equal(r.c.donnees.progres, undefined); assert.equal(r.c.choix.bilan, true); // une partie décochée quitte la base

// Changement d'adresse : preuve demandée, adresse prise refusée, ancienne adresse prévenue
const c = appareil("3.3.3.3"); await entrer(c, "tom@exemple.fr");
assert.equal((await a("POST", "email", { email: "lea@exemple.fr" })).c.erreur, "identique"); assert.equal((await a("POST", "email", { email: "tom@exemple.fr" })).s, 202);
assert.equal((await a("POST", "email/confirmer", { email: "tom@exemple.fr", code: code("tom@exemple.fr") })).c.erreur, "prise");
assert.equal((await a("POST", "email", { email: "nouvelle@exemple.fr" })).s, 202); const pourA = code("nouvelle@exemple.fr"); assert.equal((await c("POST", "email/confirmer", { email: "nouvelle@exemple.fr", code: pourA })).s, 400); // le code vaut pour ce compte seulement
r = await a("POST", "email/confirmer", { email: "nouvelle@exemple.fr", code: pourA }); assert.equal(r.c.email, "nouvelle@exemple.fr"); assert.equal(boite.at(-1).to[0].email, "lea@exemple.fr");

// Export, déconnexions, suppression
r = await a("GET", "export"); assert.equal(r.c.compte.prenom, "Léa b"); assert.equal(r.c.appareils.length, 2); assert.ok(!JSON.stringify(r.c).match(/jeton|"id"/));
assert.equal((await a("POST", "deconnexion", { autres: true })).c.appareils, 1); assert.equal((await b("GET", "moi")).s, 401);
assert.equal((await c("POST", "deconnexion", {})).s, 200); assert.equal((await c("GET", "moi")).s, 401);
assert.equal((await a("DELETE", "moi", {})).s, 400); assert.equal((await a("DELETE", "moi", { confirmer: true })).s, 200); assert.equal((await a("GET", "moi")).s, 401);
assert.equal(BASE.db.prepare("SELECT COUNT(*) n FROM comptes WHERE email LIKE '%nouvelle%'").get().n, 0); assert.equal(BASE.db.prepare("SELECT COUNT(*) n FROM sessions").get().n, 0);

// Limites : trois codes par quart d'heure et par adresse, dix demandes par heure et par visiteur, plafond du jour, panne d'envoi
const e = appareil("4.4.4.4"); for (let i = 0; i < 3; i++) assert.equal((await e("POST", "code", { email: "x@exemple.fr" })).s, 202); assert.equal((await e("POST", "code", { email: "x@exemple.fr" })).c.erreur, "limite");
const f = appareil("5.5.5.5"); for (let i = 0; i < 10; i++) assert.equal((await f("POST", "code", { email: `v${i}@exemple.fr` })).s, 202); assert.equal((await f("POST", "code", { email: "v99@exemple.fr" })).s, 429);
assert.equal((await appareil("6.6.6.6")("POST", "code", { email: "y@exemple.fr" }, { environnement: { ...env, MAX_ENVOIS: "1" } })).c.erreur, "envois");
brevo.statut = 500; assert.equal((await appareil("7.7.7.7")("POST", "code", { email: "z@exemple.fr" })).c.erreur, "envoi"); brevo.statut = 201;

// Nuit : avis à un an et onze mois, suppression un mois plus tard, retour qui annule l'avis
const J = 864e5, tom = () => BASE.db.prepare("SELECT vu_le, prevenu_le FROM comptes WHERE email = 'tom@exemple.fr'").get();
BASE.db.prepare("UPDATE comptes SET vu_le = ? WHERE email = 'tom@exemple.fr'").run(Date.now() - 705 * J); await service.scheduled({}, env); assert.ok(tom().prevenu_le); assert.match(boite.at(-1).textContent, /effacé dans un mois/);
const g = appareil("8.8.8.8"); await entrer(g, "tom@exemple.fr"); assert.equal(tom().prevenu_le, null);
BASE.db.prepare("UPDATE comptes SET vu_le = ?, prevenu_le = ? WHERE email = 'tom@exemple.fr'").run(Date.now() - 740 * J, Date.now() - 31 * J); await service.scheduled({}, env); assert.equal(tom(), undefined); assert.equal((await g("GET", "moi")).s, 401);

assert.notEqual(empreinte(nettoyer(d1)), empreinte(nettoyer({}))); assert.equal(empreinte(nettoyer({ progres: { lus: { b: 1, a: 2 } } })), empreinte(nettoyer({ progres: { lus: { a: 2, b: 1 } } }))); assert.equal(prenomPropre("Anne-Lou d’Arc 3"), "Anne-Lou d’Arc");
console.log("Compte : parcours, refus, conflits, limites et ménage passent.");
