// Présent sur toutes les pages : thème, menu, actions de page, définitions, site installable.
import { racine, adresse, un, tous, montrer, memoire, copier, creer } from "./outillage.js";

// Thème
const bTheme = un("#bouton-theme");
const majTheme = () => {
  const nuit = racine.dataset.theme === "nuit";
  bTheme.setAttribute("aria-pressed", nuit);
  un('meta[name="theme-color"]')?.setAttribute("content", nuit ? "#0B0B0C" : "#FFFFFF");
};
if (bTheme) {
  montrer(bTheme); majTheme();
  bTheme.addEventListener("click", () => {
    racine.dataset.theme = racine.dataset.theme === "nuit" ? "clair" : "nuit";
    try { localStorage.setItem("limpide-theme", racine.dataset.theme); } catch { /* le choix vaut pour cette page */ }
    majTheme();
  });
}

// Menu du téléphone
const bMenu = un("#bouton-menu"), menu = un("#menu-mobile");
if (bMenu && menu) {
  montrer(bMenu);
  const ouvrir = (oui) => { montrer(menu, oui); bMenu.setAttribute("aria-expanded", oui); };
  bMenu.addEventListener("click", () => ouvrir(menu.hidden));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) { ouvrir(false); bMenu.focus(); } });
}

// Réglages de lecture : un panneau créé au premier clic, des choix gardés sur l'appareil
const bLecture = tous("[data-reglages]");
if (bLecture.length && window.HTMLDialogElement) {
  let panneau;
  const REGLAGES = [["taille", "Taille du texte", [["normal", "Normale"], ["grand", "Grande"], ["tres-grand", "Très grande"]]], ["espace", "Espacement", [["normal", "Normal"], ["aere", "Aéré"]]], ["calme", "Animations", [["normal", "Normales"], ["oui", "Réduites"]]]];
  const creerPanneau = () => {
    const choix = memoire.lire("lecture", {});
    const groupes = REGLAGES.map(([cle, nom, options]) => creer("fieldset", { class: "nu pile g8" }, creer("legend", { class: "demi" }, nom), creer("div", { class: "rang g8" }, ...options.map(([v, texte]) => {
      const c = creer("input", { type: "radio", name: `lecture-${cle}`, value: v, checked: (choix[cle] ?? "normal") === v });
      c.addEventListener("change", () => { const l = memoire.lire("lecture", {}); if (v === "normal") { delete l[cle]; delete racine.dataset[cle]; } else { l[cle] = v; racine.dataset[cle] = v; } memoire.ecrire("lecture", l); });
      return creer("label", { class: "puce grise" }, c, creer("span", {}, texte));
    }))));
    panneau = creer("dialog", { class: "panneau pile g24" }, creer("div", { class: "entre milieu" }, creer("h2", { class: "t3" }, "Réglages de lecture"), creer("button", { type: "button", class: "lien nu", onclick: () => panneau.close() }, "Fermer")), ...groupes, creer("p", { class: "pt" }, "Ces choix restent sur cet appareil."));
    panneau.setAttribute("aria-label", "Réglages de lecture");
    panneau.addEventListener("click", (e) => { if (e.target === panneau) panneau.close(); });
    un(".page").append(panneau);
  };
  bLecture.forEach((b) => { montrer(b); b.addEventListener("click", () => { if (!panneau) creerPanneau(); panneau.showModal(); }); });
}

// Favoris, partage, copie, impression, lecture à voix haute
for (const zone of tous("[data-actions]")) {
  const { url, titre } = zone.dataset, annonce = un("[data-annonce]", zone);
  const lien = () => location.origin + adresse(url);
  const dire = (bouton, texte) => { const avant = bouton.textContent; annonce.textContent = texte; bouton.textContent = texte; setTimeout(() => { bouton.textContent = avant; annonce.textContent = ""; }, 2200); };

  const fav = un("[data-favori]", zone);
  if (fav) {
    const maj = () => { const oui = memoire.lire("favoris", []).some((f) => f.url === url); fav.setAttribute("aria-pressed", oui); fav.textContent = oui ? "Dans tes favoris" : "Ajouter aux favoris"; };
    montrer(fav); maj();
    fav.addEventListener("click", () => {
      const l = memoire.lire("favoris", []), reste = l.filter((f) => f.url !== url);
      if (!memoire.ecrire("favoris", reste.length === l.length ? [{ url, titre, le: Date.now() }, ...l].slice(0, 200) : reste)) return dire(fav, "Stockage indisponible");
      maj(); annonce.textContent = fav.getAttribute("aria-pressed") === "true" ? "Ajouté aux favoris" : "Retiré des favoris";
    });
  }
  const part = un("[data-partager]", zone);
  if (part && navigator.share) { montrer(part); part.addEventListener("click", () => navigator.share({ title: titre, url: lien() }).catch(() => {})); }
  const cop = un("[data-copier]", zone);
  if (cop) { montrer(cop); cop.addEventListener("click", async () => dire(cop, (await copier(lien())) ? "Lien copié" : "Copie impossible")); }
  const imp = un("[data-imprimer]", zone);
  if (imp) { montrer(imp); imp.addEventListener("click", () => window.print()); }

  // Lecture avec la voix de l'appareil : aucun son n'est téléchargé, aucun texte n'est envoyé.
  const eco = un("[data-ecouter]", zone), synthese = window.speechSynthesis;
  if (eco && synthese && window.SpeechSynthesisUtterance) {
    montrer(eco);
    let morceaux = [], actif = false;
    const fin = () => { actif = false; eco.textContent = "Écouter la page"; eco.setAttribute("aria-pressed", "false"); };
    const suivant = () => {
      if (!actif) return;
      const texte = morceaux.shift();
      if (!texte) return fin();
      const u = new SpeechSynthesisUtterance(texte);
      u.lang = "fr-FR"; u.rate = 1;
      const voix = synthese.getVoices().find((v) => v.lang.startsWith("fr") && v.localService) ?? synthese.getVoices().find((v) => v.lang.startsWith("fr"));
      if (voix) u.voice = voix;
      u.onend = suivant; u.onerror = fin; synthese.speak(u);
    };
    eco.addEventListener("click", () => {
      if (actif) { synthese.cancel(); return fin(); }
      synthese.cancel(); actif = true; eco.textContent = "Arrêter la lecture"; eco.setAttribute("aria-pressed", "true");
      morceaux = [un("h1").textContent, un("h1 + .chapo")?.textContent, ...tous("[data-lecture] :is(h2,p,li,tr)").filter((e) => !e.closest("[data-verif], a.boite") && e.offsetParent).map((e) => (e.tagName === "TR" ? [...e.cells].map((c) => c.textContent).join(", ") : e.textContent))].filter((t) => t?.trim()).flatMap((t) => t.trim().match(/[^.!?]+[.!?]*/g) ?? []);
      suivant();
    });
    addEventListener("pagehide", () => synthese.cancel());
  }
}

// Définitions : le lien vers le glossaire devient une bulle, sans quitter la page.
const defs = tous("a.def");
if (defs.length) {
  const bulle = creer("div", { class: "bulle-def", role: "dialog", hidden: true }); bulle.setAttribute("aria-label", "Définition");
  document.body.append(bulle);
  let source = null;
  const fermer = (rendre) => { if (bulle.hidden) return; bulle.hidden = true; source?.setAttribute("aria-expanded", "false"); if (rendre) source?.focus(); source = null; };
  for (const a of defs) {
    a.setAttribute("role", "button"); a.setAttribute("aria-expanded", "false");
    const ouvrir = (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      if (source === a) return fermer(true);
      fermer(); source = a; a.setAttribute("aria-expanded", "true");
      const croix = creer("button", { type: "button", class: "lien nu", onclick: () => fermer(true) }, "Fermer");
      bulle.replaceChildren(creer("strong", {}, a.textContent), creer("p", {}, a.dataset.def), creer("div", { class: "rang" }, creer("a", { class: "lien", href: a.href }, "Voir le glossaire"), croix));
      bulle.hidden = false;
      const r = a.getBoundingClientRect(), l = Math.min(340, innerWidth - 32);
      bulle.style.width = `${l}px`; bulle.style.left = `${Math.max(16, Math.min(r.left, innerWidth - l - 16)) + scrollX}px`; bulle.style.top = `${r.bottom + scrollY + 8}px`;
      croix.focus({ preventScroll: true });
    };
    a.addEventListener("click", ouvrir);
    a.addEventListener("keydown", (e) => { if (e.key === " ") ouvrir(e); });
  }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") fermer(true); });
  document.addEventListener("click", (e) => { if (source && !bulle.contains(e.target) && !e.target.closest("a.def")) fermer(); });
  addEventListener("resize", () => fermer());
}

// Compte facultatif : la synchronisation se charge seulement sur un appareil connecté.
if (racine.dataset.serviceCompte && memoire.lire("compte", false) === true) import("./synchro.js").then((m) => m.demarrer()).catch(() => {});

// Site installable et lecture hors ligne
if ("serviceWorker" in navigator && isSecureContext) addEventListener("load", () => navigator.serviceWorker.register(adresse("/sw.js"), { scope: adresse("/") }).catch(() => {}));
