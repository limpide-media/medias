// Service du compte Limpide, pour Cloudflare Workers. Il répond sous /api/compte/, à la même adresse que le site.
// Il est éteint tant que la variable LIMPIDE_COMPTE ne vaut pas « oui » dans le dépôt GitHub.
// Connexion sans mot de passe : un code à six chiffres part par e-mail, puis un cookie illisible par les scripts garde la session.
//
// Réglages du service :
//   base     BASE         base D1 créée avec schema.sql
//   secret   SECRET       au moins 32 caractères tirés au sort : il signe les jetons, les codes et les compteurs
//   secret   CLE_BREVO    clé de l'API Brevo, réservée à l'envoi des codes
//   variable ORIGINE      adresse du site, par exemple https://limpide-finance.fr
//   variable EXPEDITEUR   adresse d'envoi validée dans Brevo
//   variable MAX_ENVOIS   e-mails par jour (150 par défaut), pour laisser de la place à la newsletter
import { nettoyer, trierChoix, prenomPropre } from "../src/assets/js/espace.js";

const RACINE = "/api/compte/", COOKIE = "__Secure-limpide", MINUTE = 60e3, HEURE = 60 * MINUTE, JOUR = 24 * HEURE;
const DUREE = { code: 10 * MINUTE, session: 90 * JOUR, inactif: 730 * JOUR, avis: 30 * JOUR }, ESSAIS = 5, APPAREILS = 20;
const EMAIL = /^[^\s@<>"',;:()[\]\\]{1,64}@[a-z0-9](?:[a-z0-9-]{0,62}\.)+[a-z]{2,24}$/, THEME = /^[a-z0-9-]{1,40}$/;

class Refus extends Error { constructor(statut, code, plus) { super(code); Object.assign(this, { statut, code, plus }); } }
const octets = (t) => new TextEncoder().encode(t), enHexa = (b) => [...new Uint8Array(b)].map((o) => o.toString(16).padStart(2, "0")).join("");
const hasard = (n) => enHexa(crypto.getRandomValues(new Uint8Array(n)));
async function signer(env, ...parties) { const cle = await crypto.subtle.importKey("raw", octets(env.SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]); return enHexa(await crypto.subtle.sign("HMAC", cle, octets(parties.join("\n")))); }
// Comparaison à durée constante : le temps de réponse ne renseigne pas sur les caractères justes.
const egal = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
// Six chiffres tirés sans biais : les nombres au-delà du dernier multiple d'un million sont écartés.
const tirerCode = () => { for (;;) { const [n] = crypto.getRandomValues(new Uint32Array(1)); if (n < 4294000000) return String(n % 1e6).padStart(6, "0"); } };
const adresseEmail = (v) => { const e = typeof v === "string" ? v.trim().toLowerCase() : ""; if (e.length > 254 || !EMAIL.test(e)) throw new Refus(400, "adresse"); return e; };

// Compteur à durée limitée : renvoie faux au-delà du maximum.
async function sousLimite(env, cle, duree, max) {
  const t = Date.now(), { n } = await env.BASE.prepare("INSERT INTO compteurs (cle, n, expire_le) VALUES (?1, 1, ?2) ON CONFLICT (cle) DO UPDATE SET n = CASE WHEN expire_le <= ?3 THEN 1 ELSE n + 1 END, expire_le = CASE WHEN expire_le <= ?3 THEN ?2 ELSE expire_le END RETURNING n").bind(cle, t + duree, t).first();
  return n <= max;
}

const page = (titre, lignes, code) => `<!doctype html><html lang="fr"><body style="margin:0;padding:32px 16px;background:#F1EFEB;font-family:Helvetica,Arial,sans-serif;color:#0B0B0C"><table role="presentation" align="center" width="100%" style="max-width:520px;background:#FFFFFF;border-radius:20px"><tr><td style="padding:32px"><p style="margin:0 0 24px;font-size:24px;font-weight:800">limpide<span style="color:#DF754C">.</span></p><h1 style="margin:0 0 16px;font-size:24px;line-height:1.25">${titre}</h1>${code ? `<p style="margin:0 0 16px;font-size:36px;font-weight:800;letter-spacing:6px">${code}</p>` : ""}${lignes.map((l) => `<p style="margin:0 0 12px;font-size:16px;line-height:1.5">${l}</p>`).join("")}</td></tr></table></body></html>`;
async function envoyer(env, destinataire, sujet, lignes, code) {
  if (!(await sousLimite(env, `envois ${new Date().toISOString().slice(0, 10)}`, 2 * JOUR, Number(env.MAX_ENVOIS) || 150))) throw new Refus(429, "envois");
  let rep; try {
    rep = await fetch("https://api.brevo.com/v3/smtp/email", { method: "POST", signal: AbortSignal.timeout(10000), headers: { "api-key": env.CLE_BREVO, "content-type": "application/json", accept: "application/json" }, body: JSON.stringify({ sender: { name: "Limpide Finance", email: env.EXPEDITEUR }, to: [{ email: destinataire }], subject: sujet, htmlContent: page(sujet, lignes, code), textContent: [sujet, code, ...lignes].filter(Boolean).join("\n\n"), tags: ["compte"] }) });
  } catch { throw new Refus(502, "envoi"); }
  if (!rep.ok) throw new Refus(502, "envoi");
}
const prevenir = (env, ...a) => envoyer(env, ...a).catch(() => {}); // un message de courtoisie ne bloque jamais l'action demandée

const cleDuCode = (env, usage, email, compte) => signer(env, "cle", usage, email, compte);
async function envoyerCode(env, usage, email, compte = "") {
  if (!(await sousLimite(env, `code ${await signer(env, "email", email)}`, 15 * MINUTE, 3)) || !(await sousLimite(env, `jour ${await signer(env, "email", email)}`, JOUR, 8))) throw new Refus(429, "limite");
  const cle = await cleDuCode(env, usage, email, compte), code = tirerCode();
  await env.BASE.prepare("INSERT INTO codes (cle, code, essais, expire_le) VALUES (?1, ?2, 0, ?3) ON CONFLICT (cle) DO UPDATE SET code = ?2, essais = 0, expire_le = ?3").bind(cle, await signer(env, "code", cle, code), Date.now() + DUREE.code).run();
  await envoyer(env, email, usage === "connexion" ? "Ton code de connexion" : "Confirme ta nouvelle adresse", ["Ce code est valable dix minutes.", "Tu n'as rien demandé ? Ignore ce message : sans le code, personne n'entre dans ton compte.", "Limpide ne te demandera jamais ce code par téléphone ou par message."], code);
}
async function verifierCode(env, usage, email, code, compte = "") {
  if (typeof code !== "string" || !/^\d{6}$/.test(code)) throw new Refus(400, "code");
  const cle = await cleDuCode(env, usage, email, compte);
  // L'essai est compté avant la comparaison, en une seule instruction : des demandes simultanées ne gagnent aucun essai.
  const connu = await env.BASE.prepare("UPDATE codes SET essais = essais + 1 WHERE cle = ?1 AND essais < ?2 AND expire_le > ?3 RETURNING code").bind(cle, ESSAIS, Date.now()).first();
  if (!connu || !egal(connu.code, await signer(env, "code", cle, code))) throw new Refus(400, "code");
  // Le code ne sert qu'une fois, même si deux demandes justes arrivent ensemble.
  if (!(await env.BASE.prepare("DELETE FROM codes WHERE cle = ?1 RETURNING cle").bind(cle).first())) throw new Refus(400, "code");
}

const cookie = (jeton, age) => `${COOKIE}=${jeton}; Path=${RACINE}; Max-Age=${age}; HttpOnly; Secure; SameSite=Strict`;
const jetonDe = (requete) => (requete.headers.get("cookie") ?? "").match(/(?:^|;\s*)__Secure-limpide=([a-f0-9]{64})(?:;|$)/)?.[1];
async function session(requete, env) {
  const brut = jetonDe(requete); if (!brut) throw new Refus(401, "session");
  const jeton = await signer(env, "session", brut), t = Date.now();
  const c = await env.BASE.prepare("SELECT c.* FROM sessions s JOIN comptes c ON c.id = s.compte WHERE s.jeton = ?1 AND s.expire_le > ?2").bind(jeton, t).first();
  if (!c) throw new Refus(401, "session");
  if (c.vu_le < t - JOUR || c.prevenu_le) await env.BASE.prepare("UPDATE comptes SET vu_le = ?1, prevenu_le = NULL WHERE id = ?2").bind(t, c.id).run();
  return { ...c, jeton, choix: trierChoix(JSON.parse(c.choix)), themes: JSON.parse(c.themes), donnees: JSON.parse(c.donnees) };
}
const appareils = async (env, c) => (await env.BASE.prepare("SELECT COUNT(*) AS n FROM sessions WHERE compte = ?1 AND expire_le > ?2").bind(c.id, Date.now()).first()).n;
const fiche = async (env, c) => ({ email: c.email, prenom: c.prenom, themes: c.themes, choix: c.choix, version: c.version, creeLe: c.cree_le, appareils: await appareils(env, c) });
async function lireCorps(requete, max) {
  if (!/^application\/json\b/.test(requete.headers.get("content-type") ?? "")) throw new Refus(415, "format");
  if (Number(requete.headers.get("content-length")) > max) throw new Refus(413, "taille");
  const brut = await requete.text(); if (brut.length > max) throw new Refus(413, "taille");
  try { const d = JSON.parse(brut); if (d && typeof d === "object" && !Array.isArray(d)) return d; } catch { /* illisible */ }
  throw new Refus(400, "format");
}

const ROUTES = {
  // Même réponse, que l'adresse ait déjà un compte ou non : personne ne peut tester la présence de quelqu'un.
  "POST code": async (requete, env) => {
    const d = await lireCorps(requete, 1000), email = adresseEmail(d.email);
    if (d.piege) return [202, { ok: true }];
    const ip = await signer(env, "ip", new Date().toISOString().slice(0, 10), requete.headers.get("cf-connecting-ip") ?? "inconnue");
    if (!(await sousLimite(env, `ip ${ip}`, HEURE, 10))) throw new Refus(429, "limite");
    await envoyerCode(env, "connexion", email);
    return [202, { ok: true }];
  },
  "POST connexion": async (requete, env) => {
    const d = await lireCorps(requete, 1000), email = adresseEmail(d.email), t = Date.now();
    await verifierCode(env, "connexion", email, d.code);
    const cree = await env.BASE.prepare("INSERT INTO comptes (id, email, choix, cree_le, vu_le) VALUES (?1, ?2, ?3, ?4, ?4) ON CONFLICT (email) DO NOTHING RETURNING id").bind(hasard(16), email, JSON.stringify(trierChoix()), t).first();
    const { id } = cree ?? (await env.BASE.prepare("SELECT id FROM comptes WHERE email = ?1").bind(email).first());
    const jeton = hasard(32), ancien = jetonDe(requete);
    if (ancien) await env.BASE.prepare("DELETE FROM sessions WHERE jeton = ?1").bind(await signer(env, "session", ancien)).run();
    await env.BASE.batch([
      env.BASE.prepare("INSERT INTO sessions (jeton, compte, cree_le, expire_le) VALUES (?1, ?2, ?3, ?4)").bind(await signer(env, "session", jeton), id, t, t + DUREE.session),
      env.BASE.prepare("DELETE FROM sessions WHERE compte = ?1 AND jeton NOT IN (SELECT jeton FROM sessions WHERE compte = ?1 ORDER BY cree_le DESC LIMIT ?2)").bind(id, APPAREILS),
      env.BASE.prepare("UPDATE comptes SET vu_le = ?1, prevenu_le = NULL WHERE id = ?2").bind(t, id),
    ]);
    return [200, { nouveau: Boolean(cree) }, { "set-cookie": cookie(jeton, DUREE.session / 1000) }];
  },
  "GET moi": async (requete, env) => [200, await fiche(env, await session(requete, env))],
  "PATCH moi": async (requete, env) => {
    const c = await session(requete, env), d = await lireCorps(requete, 2000);
    if ("prenom" in d) c.prenom = prenomPropre(d.prenom);
    if ("themes" in d) c.themes = [...new Set((Array.isArray(d.themes) ? d.themes : []).filter((x) => typeof x === "string" && THEME.test(x)))].slice(0, 20);
    let donnees = null;
    // Une partie décochée quitte la base tout de suite.
    if ("choix" in d) { c.choix = trierChoix({ ...c.choix, ...(d.choix && typeof d.choix === "object" ? d.choix : {}) }); donnees = JSON.stringify(nettoyer(c.donnees, c.choix)); }
    const rep = await env.BASE.prepare("UPDATE comptes SET prenom = ?1, themes = ?2, choix = ?3, donnees = COALESCE(?4, donnees), version = version + (CASE WHEN ?4 IS NULL THEN 0 ELSE 1 END) WHERE id = ?5 AND (?4 IS NULL OR version = ?6) RETURNING version").bind(c.prenom, JSON.stringify(c.themes), JSON.stringify(c.choix), donnees, c.id, c.version).first();
    if (!rep) throw new Refus(409, "version");
    return [200, await fiche(env, { ...c, version: rep.version })];
  },
  "GET donnees": async (requete, env) => {
    const c = await session(requete, env);
    if (new URL(requete.url).searchParams.get("version") === String(c.version)) return [204];
    return [200, { version: c.version, choix: c.choix, donnees: nettoyer(c.donnees, c.choix) }];
  },
  // Écriture avec numéro de version : si un autre appareil a écrit entre-temps, le navigateur reçoit sa version et réunit les deux.
  "PUT donnees": async (requete, env) => {
    const c = await session(requete, env), d = await lireCorps(requete, 100000), conflit = async () => { const n = await session(requete, env); throw new Refus(409, "version", { version: n.version, choix: n.choix, donnees: nettoyer(n.donnees, n.choix) }); };
    if (d.version !== c.version) await conflit();
    const rep = await env.BASE.prepare("UPDATE comptes SET donnees = ?1, version = version + 1 WHERE id = ?2 AND version = ?3 RETURNING version").bind(JSON.stringify({ ...nettoyer(c.donnees, c.choix), ...nettoyer(d.donnees, c.choix) }), c.id, c.version).first();
    if (!rep) await conflit();
    return [200, { version: rep.version, choix: c.choix }];
  },
  "POST email": async (requete, env) => {
    const c = await session(requete, env), email = adresseEmail((await lireCorps(requete, 1000)).email);
    if (email === c.email) throw new Refus(400, "identique");
    if (!(await sousLimite(env, `adresse ${await signer(env, "compte", c.id)}`, HEURE, 5))) throw new Refus(429, "limite");
    await envoyerCode(env, "adresse", email, c.id);
    return [202, { ok: true }];
  },
  "POST email/confirmer": async (requete, env) => {
    const c = await session(requete, env), d = await lireCorps(requete, 1000), email = adresseEmail(d.email);
    await verifierCode(env, "adresse", email, d.code, c.id);
    if (await env.BASE.prepare("SELECT id FROM comptes WHERE email = ?1").bind(email).first()) throw new Refus(409, "prise");
    try { await env.BASE.prepare("UPDATE comptes SET email = ?1 WHERE id = ?2").bind(email, c.id).run(); } catch { throw new Refus(409, "prise"); }
    await prevenir(env, c.email, "L'adresse de ton compte a changé", ["Ton compte Limpide utilise désormais une autre adresse e-mail.", "Ce changement ne vient pas de toi ? Écris à Limpide depuis la page Contact du site."]);
    return [200, await fiche(env, { ...c, email })];
  },
  "POST deconnexion": async (requete, env) => {
    const c = await session(requete, env), { autres } = await lireCorps(requete, 200);
    if (autres) { await env.BASE.prepare("DELETE FROM sessions WHERE compte = ?1 AND jeton <> ?2").bind(c.id, c.jeton).run(); return [200, await fiche(env, c)]; }
    await env.BASE.prepare("DELETE FROM sessions WHERE jeton = ?1").bind(c.jeton).run();
    return [200, { ok: true }, { "set-cookie": cookie("", 0) }];
  },
  "GET export": async (requete, env) => {
    const c = await session(requete, env), jour = (t) => new Date(t).toISOString(), { results } = await env.BASE.prepare("SELECT cree_le, expire_le FROM sessions WHERE compte = ?1").bind(c.id).all();
    return [200, { site: env.ORIGINE, exporteLe: jour(Date.now()), compte: { email: c.email, prenom: c.prenom, themes: c.themes, choix: c.choix, creeLe: jour(c.cree_le), derniereVisite: jour(c.vu_le) }, appareils: results.map((s) => ({ connecteLe: jour(s.cree_le), jusquAu: jour(s.expire_le) })), donnees: nettoyer(c.donnees, c.choix) }, { "content-disposition": 'attachment; filename="limpide-mes-donnees.json"' }];
  },
  "DELETE moi": async (requete, env) => {
    const c = await session(requete, env); if ((await lireCorps(requete, 200)).confirmer !== true) throw new Refus(400, "format");
    await effacer(env, c.id);
    await prevenir(env, c.email, "Ton compte est supprimé", ["Ton compte Limpide et ses données sont effacés.", "Le site reste ouvert à tous, sans compte."]);
    return [200, { ok: true }, { "set-cookie": cookie("", 0) }];
  },
};
const effacer = (env, id) => env.BASE.batch([env.BASE.prepare("DELETE FROM sessions WHERE compte = ?1").bind(id), env.BASE.prepare("DELETE FROM comptes WHERE id = ?1").bind(id)]);

export default {
  async fetch(requete, env) {
    const { pathname } = new URL(requete.url), entetes = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff", "referrer-policy": "no-referrer" };
    const repondre = (statut, corps, plus = {}) => new Response(corps === undefined ? null : JSON.stringify(corps), { status: statut, headers: { ...entetes, ...plus } });
    if (!pathname.startsWith(RACINE)) return env.ASSETS ? env.ASSETS.fetch(requete) : repondre(404, { erreur: "inconnue" });
    try {
      if (!env.BASE || !env.CLE_BREVO || !env.EXPEDITEUR || !env.ORIGINE || (env.SECRET ?? "").length < 32) throw new Refus(503, "service");
      // Un autre site ne peut ni écrire ni lire ici : origine exacte pour les écritures, même site pour les lectures.
      if (requete.method === "GET" ? !["same-origin", null].includes(requete.headers.get("sec-fetch-site")) : requete.headers.get("origin") !== env.ORIGINE) throw new Refus(403, "origine");
      const route = ROUTES[`${requete.method} ${pathname.slice(RACINE.length).replace(/\/$/, "")}`]; if (!route) throw new Refus(404, "inconnue");
      return repondre(...(await route(requete, env)));
    } catch (e) {
      if (e instanceof Refus) return repondre(e.statut, { erreur: e.code, ...e.plus }, e.code === "session" ? { "set-cookie": cookie("", 0) } : {});
      console.error("compte :", e?.name); // le nom de l'erreur seulement : ni adresse, ni donnée
      return repondre(500, { erreur: "service" });
    }
  },
  // Chaque nuit : ménage, puis comptes inactifs. Un avis part un mois avant la suppression, après deux ans sans visite.
  async scheduled(_evenement, env) {
    const t = Date.now();
    await env.BASE.batch(["codes", "sessions", "compteurs"].map((x) => env.BASE.prepare(`DELETE FROM ${x} WHERE expire_le < ?1`).bind(t)));
    const { results: finis } = await env.BASE.prepare("SELECT id FROM comptes WHERE vu_le < ?1 AND prevenu_le < ?2 LIMIT 50").bind(t - DUREE.inactif, t - DUREE.avis).all();
    for (const { id } of finis) await effacer(env, id);
    const { results: dormants } = await env.BASE.prepare("SELECT id, email FROM comptes WHERE vu_le < ?1 AND prevenu_le IS NULL LIMIT 20").bind(t - DUREE.inactif + DUREE.avis).all();
    for (const { id, email } of dormants) {
      try { await envoyer(env, email, "Ton compte Limpide sera bientôt supprimé", ["Tu ne l'as pas ouvert depuis presque deux ans. Il sera effacé dans un mois, avec ses données.", `Tu veux le garder ? Connecte-toi une fois : ${env.ORIGINE}/compte/`]); } catch { break; }
      await env.BASE.prepare("UPDATE comptes SET prevenu_le = ?1 WHERE id = ?2").bind(t, id).run();
    }
  },
};
