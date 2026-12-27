// Mon espace : favoris, progression, badges et transfert vers un autre appareil. Rien n'est envoyé à Limpide.
import { un, montrer, memoire, creer, adresse, copier, chargerIndex } from "./outillage.js";
import { etat, badges, serie, noter } from "./progres.js";
const zone = un("[data-liste-favoris]"), URL_SURE = /^\/[a-z0-9/-]{0,150}$/;
const favorisSurs = () => memoire.lire("favoris", []).filter((f) => typeof f?.url === "string" && URL_SURE.test(f.url));
const afficher = () => {
  if (!zone) return;
  const l = favorisSurs();
  zone.replaceChildren(...l.map((f) => creer("div", { class: "favori" }, creer("a", { class: "t3", href: adresse(f.url) }, f.titre), creer("button", { type: "button", class: "bt li pe", "aria-label": `Retirer ${f.titre}`, onclick: () => { memoire.ecrire("favoris", memoire.lire("favoris", []).filter((x) => x.url !== f.url)); afficher(); } }, "Retirer"))));
  montrer(un("[data-aucun]"), l.length === 0);
};
afficher();

const espace = un("[data-espace]");
if (espace) {
  const rubriques = JSON.parse(espace.dataset.espace), total = rubriques.reduce((s, [, l]) => s + l.length, 0);
  const majProgres = () => {
    const p = etat(), n = Object.keys(p.lus).length, s = serie(p.semaines), liste = badges(p, rubriques, { bilan: memoire.lire("bilan", null), niveau: memoire.lire("niveau", null)?.score });
    un("[data-resume]", espace).replaceChildren(...[[String(n), `${n > 1 ? "notions lues" : "notion lue"} sur ${total}`], [String(p.outils.length), p.outils.length > 1 ? "outils utilisés" : "outil utilisé"], [String(s), s > 1 ? "semaines de suite" : "semaine de suite"]].map(([a, b]) => creer("div", { class: "pile g8" }, creer("dt", { class: "txt" }, b), creer("dd", { class: "geant chiffre" }, a))));
    un("[data-badges]", espace).replaceChildren(...liste.sort((a, b) => b.obtenu - a.obtenu || b.part - a.part).map((b) => creer("li", { class: b.obtenu ? "badge obtenu" : "badge" }, creer("span", { class: "t4" }, b.nom), creer("span", { class: "pt" }, b.obtenu ? "Obtenu" : b.part > 0 ? `${b.regle} · ${Math.round(b.part * 100)} %` : b.regle))));
  };
  majProgres(); montrer(espace);
  document.addEventListener("limpide:espace", () => { afficher(); majProgres(); }); // le compte vient d'apporter une version plus récente

  // Transfert : les données voyagent dans la partie du lien placée après « # », que le navigateur n'envoie à aucun serveur.
  const enTexte = (o) => { let b = ""; for (const x of new TextEncoder().encode(JSON.stringify(o))) b += String.fromCharCode(x); return btoa(b).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
  const depuisTexte = (t) => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0))));
  const bT = un("[data-transferer]"), sortie = un("[data-transfert]");
  bT.addEventListener("click", async () => {
    const p = etat(), lien = `${location.origin}${location.pathname}#transfert=${enTexte({ v: 1, f: favorisSurs().map((f) => f.url), l: p.lus, o: p.outils, s: p.semaines.slice(-30) })}`;
    const bouton = creer("button", { type: "button", class: "bt pe debut", onclick: async () => { bouton.textContent = (await copier(lien)) ? "Lien copié" : "Copie impossible"; } }, "Copier le lien");
    sortie.replaceChildren(creer("p", { class: "txt" }, "Ouvre ce lien sur l'autre appareil. Il contient ta liste : ne le publie pas."), bouton);
    if (lien.length <= 900) { const { qrSvg } = await import("./qr.js"), boite = creer("div", { class: "qr m300", role: "img" }); boite.setAttribute("aria-label", "Code à scanner avec l'autre appareil"); boite.innerHTML = qrSvg(lien); sortie.prepend(boite); } // SVG calculé par qr.js, sans texte extérieur
    montrer(sortie);
  });
  const recevoir = () => {
    const recu = new URLSearchParams(location.hash.slice(1)).get("transfert");
    if (!recu) return;
    history.replaceState(null, "", location.pathname);
    let d = null; try { d = depuisTexte(recu.slice(0, 20000)); } catch { /* lien abîmé */ }
    const mot = (x) => typeof x === "string" && /^[a-z0-9-]{1,60}$/.test(x), boite = un("[data-reception]");
    if (d?.v === 1) {
      const f = (Array.isArray(d.f) ? d.f : []).filter((u) => typeof u === "string" && URL_SURE.test(u)).slice(0, 200), l = Object.entries(d.l && typeof d.l === "object" ? d.l : {}).filter(([k, v]) => mot(k) && (v === null || [0, 1, 2, 3].includes(v))), o = (Array.isArray(d.o) ? d.o : []).filter(mot), s = (Array.isArray(d.s) ? d.s : []).filter((x) => /^\d{4}-\d{2}$/.test(x));
      boite.replaceChildren(creer("h2", { class: "t3" }, "Une liste arrive d'un autre appareil"), creer("p", { class: "txt" }, `${f.length} ${f.length > 1 ? "favoris" : "favori"} et ${l.length} ${l.length > 1 ? "notions lues" : "notion lue"}. Elle s'ajoute à ce que tu as déjà ici.`), creer("div", { class: "rang" }, creer("button", { type: "button", class: "bt or", onclick: async () => {
        let noms = {}; try { noms = Object.fromEntries((await chargerIndex()).entrees.map((e) => [e.u, e.n])); } catch { /* hors ligne : l'adresse sert de titre */ }
        const deja = favorisSurs(), vus = new Set(deja.map((x) => x.url)); memoire.ecrire("favoris", [...deja, ...f.filter((u) => !vus.has(u)).map((u) => ({ url: u, titre: noms[u] ?? u, le: Date.now() }))].slice(0, 200));
        noter((p) => { for (const [k, v] of l) p.lus[k] = v === null ? p.lus[k] ?? null : Math.max(v, p.lus[k] ?? 0); p.outils = [...new Set([...p.outils, ...o])]; p.semaines = [...new Set([...p.semaines, ...s])].sort().slice(-120); });
        afficher(); majProgres(); boite.replaceChildren(creer("p", { class: "t4" }, "C'est ajouté."));
      } }, "Ajouter à cet appareil"), creer("button", { type: "button", class: "bt li", onclick: () => montrer(boite, false) }, "Ignorer")));
    } else boite.replaceChildren(creer("p", { class: "txt" }, "Ce lien de transfert est incomplet. Recommence depuis l'autre appareil."));
    montrer(boite); boite.focus();
  };
  recevoir(); addEventListener("hashchange", recevoir); // le lien peut aussi s'ouvrir dans un onglet déjà sur cette page
}
