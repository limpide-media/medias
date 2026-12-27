// Page « Mon compte » : connexion par code, informations, réglages, export et suppression.
import { un, tous, montrer, memoire, creer, adresse } from "./outillage.js";
import { appel } from "./compte-api.js";
import { connecte, couper, demarrer, synchroniser, lireLocal } from "./synchro.js";
import { CHOIX } from "./espace.js";
const zone = un("[data-compte-page]");
const MESSAGES = { adresse: "Cette adresse e-mail semble incomplète.", identique: "C'est déjà l'adresse de ton compte.", code: "Ce code est faux ou périmé. Après cinq essais, demande un nouveau code.", limite: "Trop de demandes. Réessaie dans une heure.", envois: "Trop de codes envoyés aujourd'hui. Réessaie demain.", envoi: "L'e-mail n'est pas parti. Réessaie dans quelques minutes.", prise: "Cette adresse sert déjà à un autre compte.", session: "Ta session est terminée. Connecte-toi de nouveau.", version: "Un autre appareil vient de modifier ton compte. Réessaie." };
const erreur = (r) => MESSAGES[r.corps?.erreur] ?? (r.statut === 0 ? "Pas de connexion. Vérifie ton réseau, puis réessaie." : "Le service ne répond pas. Réessaie dans quelques minutes.");
if (zone) {
  const vues = Object.fromEntries(tous("[data-vue]", zone).map((v) => [v.dataset.vue, v])), rubriques = JSON.parse(zone.dataset.comptePage);
  let compte = null, email = "";
  const voir = (nom, cible) => { for (const [k, v] of Object.entries(vues)) montrer(v, k === nom); if (cible) un(cible, vues[nom])?.focus(); };
  const dire = (cle, texte = "", grave = false) => { const e = un(`[data-dire="${cle}"]`, zone); e.textContent = texte; e.classList.toggle("erreur", grave); };
  // Un formulaire : bouton bloqué pendant l'échange, message annoncé aux lecteurs d'écran.
  const surEnvoi = (cle, action) => { const f = un(`[data-form="${cle}"]`, zone); f.addEventListener("submit", async (e) => { e.preventDefault(); const b = un("[type=submit]", f); if (b.disabled) return; b.disabled = true; dire(cle, "Un instant…"); try { await action(f); } finally { b.disabled = false; } }); };
  const perdu = (r) => { if (r.statut !== 401) return false; couper(); compte = null; voir("adresse", "#c-email"); dire("adresse", MESSAGES.session, true); return true; };

  surEnvoi("adresse", async (f) => {
    email = un("#c-email", f).value.trim().toLowerCase();
    const r = await appel("code", { methode: "POST", corps: { email, piege: un("#c-verif", f).value } });
    if (!r.ok) return dire("adresse", erreur(r), true);
    dire("adresse"); un("[data-email]", vues.code).textContent = email; un("#c-code").value = ""; dire("code"); voir("code", "#c-code");
  });
  surEnvoi("code", async (f) => {
    const r = await appel("connexion", { methode: "POST", corps: { email, code: un("#c-code", f).value.replace(/\D/g, "") } });
    if (!r.ok) { dire("code", erreur(r), true); return un("#c-code", f).select(); }
    const avant = lireLocal(CHOIX), reprise = avant.favoris.length + Object.keys(avant.progres.lus).length;
    memoire.ecrire("compte", true); demarrer(); await synchroniser(); await ouvrir(true);
    dire("espace", r.corps.nouveau ? (reprise ? "Ton compte est créé. Ce que cet appareil gardait l'a rejoint." : "Ton compte est créé.") : "Te voilà connecté. Cet appareil est à jour.");
  });
  un("[data-autre-adresse]", zone).addEventListener("click", () => voir("adresse", "#c-email"));
  un("[data-renvoyer]", zone).addEventListener("click", async () => { dire("code", "Un instant…"); const r = await appel("code", { methode: "POST", corps: { email } }); dire("code", r.ok ? "Un nouveau code vient de partir. L'ancien ne marche plus." : erreur(r), !r.ok); });

  const modifier = async (corps, cle, bravo) => { const r = await appel("moi", { methode: "PATCH", corps }); if (perdu(r)) return false; if (!r.ok) { dire(cle, erreur(r), true); return false; } compte = r.corps; dire(cle, bravo); return true; };
  surEnvoi("prenom", async (f) => { if (await modifier({ prenom: un("#c-prenom", f).value }, "prenom", "Prénom enregistré.")) dessiner(); });
  surEnvoi("email", async (f) => {
    const nouvelle = un("#c-nouvelle", f).value.trim().toLowerCase(), etape = un("[data-etape-code]", f);
    if (etape.hidden) { const r = await appel("email", { methode: "POST", corps: { email: nouvelle } }); if (perdu(r)) return; if (!r.ok) return dire("email", erreur(r), true); montrer(etape); un("#c-nouvelle", f).readOnly = true; un("[type=submit]", f).textContent = "Confirmer l'adresse"; un("#c-code-email", f).required = true; un("#c-code-email", f).focus(); return dire("email", "Un code vient de partir à cette adresse."); }
    const r = await appel("email/confirmer", { methode: "POST", corps: { email: nouvelle, code: un("#c-code-email", f).value.replace(/\D/g, "") } }); if (perdu(r)) return; if (!r.ok) return dire("email", erreur(r), true);
    compte = r.corps; dessiner(); dire("email", "Ton adresse est changée.");
  });
  tous("[data-theme-suivi]", zone).forEach((c) => c.addEventListener("change", async () => { if (await modifier({ themes: tous("[data-theme-suivi]:checked", zone).map((x) => x.value) }, "themes", "Thèmes enregistrés.")) aLire(); }));
  tous("[data-garder]", zone).forEach((c) => c.addEventListener("change", async () => {
    const partie = c.dataset.garder, oui = c.checked;
    if (!(await modifier({ choix: { [partie]: oui } }, "choix", oui ? "Ajouté à ton compte." : "Retiré de ton compte. Cet appareil le garde."))) { c.checked = !oui; return; }
    memoire.ecrire("synchro", { ...memoire.lire("synchro", {}), version: compte.version, choix: compte.choix, empreinte: "" }); await synchroniser(); dessiner();
  }));

  // Prochaines notions : les thèmes choisis d'abord, sans ce qui est déjà lu.
  const aLire = () => {
    const lus = memoire.lire("progres", {})?.lus ?? {}, choisies = rubriques.filter(([k]) => !compte.themes.length || compte.themes.includes(k)), reste = choisies.map(([, nom, l]) => l.filter(([s]) => !(s in lus)).map(([s, titre, url]) => ({ nom, titre, url, s })));
    const suite = []; for (let i = 0; suite.length < 3 && reste.some((l) => l[i]); i++) for (const l of reste) if (l[i] && suite.length < 3) suite.push(l[i]);
    un("[data-a-lire]", zone).replaceChildren(...(suite.length ? suite.map((n) => creer("a", { class: "pile g4 lg", href: adresse(n.url) }, creer("span", { class: "t4" }, n.titre), creer("span", { class: "pt" }, n.nom))) : [creer("p", { class: "txt" }, "Tu as tout lu dans ces thèmes. Choisis-en un autre.")]));
  };
  const nombre = (n, un_, plusieurs) => `${n} ${n > 1 ? plusieurs : un_}`;
  function dessiner() {
    const d = lireLocal({ favoris: true, progres: true, listes: true, bilan: true }), f = un('[data-form="email"]', zone);
    un("[data-bonjour]", zone).textContent = compte.prenom ? `Bonjour ${compte.prenom}` : "Bonjour";
    un("[data-email-compte]", zone).textContent = compte.email; un("#c-prenom").value = compte.prenom;
    f.reset(); montrer(un("[data-etape-code]", f), false); un("#c-nouvelle", f).readOnly = false; un("#c-code-email", f).required = false; un("[type=submit]", f).textContent = "Recevoir un code";
    tous("[data-theme-suivi]", zone).forEach((c) => (c.checked = compte.themes.includes(c.value)));
    const detail = { favoris: nombre(d.favoris.length, "page", "pages"), progres: `${nombre(Object.keys(d.progres.lus).length, "notion lue", "notions lues")}, ${nombre(d.progres.outils.length, "outil", "outils")}`, listes: nombre(Object.keys(d.listes).length, "liste commencée", "listes commencées"), bilan: d.bilan ? `${d.bilan.total} sur 20` : "Aucun bilan gardé sur cet appareil" };
    tous("[data-garder]", zone).forEach((c) => { c.checked = compte.choix[c.dataset.garder]; un(`[data-detail="${c.dataset.garder}"]`, zone).textContent = detail[c.dataset.garder]; });
    un("[data-depuis]", zone).textContent = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" }).format(compte.creeLe);
    un("[data-appareils]", zone).textContent = nombre(compte.appareils, "appareil connecté", "appareils connectés"); montrer(un("[data-autres]", zone), compte.appareils > 1);
    aLire();
  }
  async function ouvrir(focus) { const r = await appel("moi"); if (perdu(r)) return; if (!r.ok) { voir("panne"); return; } compte = r.corps; voir("espace"); dessiner(); if (focus) un("[data-bonjour]", zone).focus(); }

  un("[data-exporter]", zone).addEventListener("click", async () => {
    dire("espace-fin", "Un instant…"); const r = await appel("export"); if (perdu(r)) return; if (!r.ok) return dire("espace-fin", erreur(r), true);
    const u = URL.createObjectURL(new Blob([JSON.stringify(r.corps, null, 2)], { type: "application/json" })); creer("a", { href: u, download: "limpide-mes-donnees.json" }).click(); setTimeout(() => URL.revokeObjectURL(u), 10000); dire("espace-fin", "Ton fichier est prêt.");
  });
  un("[data-autres]", zone).addEventListener("click", async () => { const r = await appel("deconnexion", { methode: "POST", corps: { autres: true } }); if (perdu(r)) return; if (!r.ok) return dire("espace-fin", erreur(r), true); compte = r.corps; dessiner(); dire("espace-fin", "Tes autres appareils sont déconnectés."); });
  un("[data-sortir]", zone).addEventListener("click", async () => {
    dire("espace-fin", "Un instant…"); const s = await synchroniser(); if (!s.ok && s.statut !== 401) return dire("espace-fin", erreur(s), true);
    const r = await appel("deconnexion", { methode: "POST", corps: {} }); if (!r.ok && r.statut !== 401) return dire("espace-fin", erreur(r), true);
    couper({ oublier: true }); compte = null; voir("adresse", "#c-email"); dire("adresse", "Tu es déconnecté. Ton compte garde tes données, cet appareil les a oubliées.");
  });
  const confirmation = un("[data-confirmation]", zone);
  un("[data-supprimer]", zone).addEventListener("click", () => { montrer(confirmation); confirmation.focus(); });
  un("[data-garder-compte]", zone).addEventListener("click", () => { montrer(confirmation, false); un("[data-supprimer]", zone).focus(); });
  un("[data-supprimer-oui]", zone).addEventListener("click", async (e) => {
    e.target.disabled = true; const r = await appel("moi", { methode: "DELETE", corps: { confirmer: true } }); e.target.disabled = false; if (perdu(r)) return; if (!r.ok) return dire("espace-fin", erreur(r), true);
    couper(); compte = null; montrer(confirmation, false); voir("adresse", "#c-email"); dire("adresse", "Ton compte est supprimé. Tes favoris restent sur cet appareil.");
  });
  un("[data-reessayer]", zone).addEventListener("click", () => ouvrir(true));
  document.addEventListener("limpide:espace", () => { if (compte) dessiner(); });
  montrer(zone); connecte() ? ouvrir() : voir("adresse");
}
