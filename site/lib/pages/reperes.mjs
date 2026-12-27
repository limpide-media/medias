// Glossaire, chiffres clés, calendrier et fichier d'agenda.
import { T, tetePage, bandeLettre, inscription } from "../composants.mjs";
import { slug, cherchable } from "../texte.mjs";
import { motDuJour } from "./comprendre.mjs";
import { parSlug, glossaire } from "../donnees.mjs";
import { chiffres, enTete, attente, miseAJour } from "../../contenus/chiffres.mjs";
import { annee, dates } from "../../contenus/calendrier.mjs";
import { dateLongue } from "../dates.mjs";
import * as site from "../site.mjs";

export function pageGlossaire() {
  const lettres = {};
  for (const g of [...glossaire].sort((a, b) => a[0].localeCompare(b[0], "fr"))) (lettres[cherchable(g[0])[0].toUpperCase()] ??= []).push(g);
  return {
    url: "/glossaire/", actif: "glossaire", ariane: ["Glossaire"], scripts: ["glossaire", "mot"],
    titre: `Glossaire de la finance : ${glossaire.length} mots définis simplement`,
    description: "Assurance vie, ETF, TAEG, flat tax : chaque mot de la finance défini en une ou deux phrases, avec un lien vers l'explication complète.",
    donnees: [{ "@type": "DefinedTermSet", name: "Glossaire Limpide", url: `${site.url}/glossaire/`, inLanguage: "fr", hasDefinedTerm: glossaire.map(([m, d]) => ({ "@type": "DefinedTerm", name: m, description: d, url: `${site.url}/glossaire/#mot-${slug(m)}` })) }],
    corps: `${tetePage(["Glossaire"], "Les mots de la finance, traduits", "Une ou deux phrases par mot. Quand une notion a sa page, le lien t'y emmène.", `<div data-chercher-mot hidden><label class="vh" for="g">Chercher un mot</label><input id="g" class="ch rond m640" type="search" placeholder="TAEG, plus-value, HCSF…" autocomplete="off"></div>`)}
<section class="sec0"><div class="cad pile g32">${motDuJour()}<nav aria-label="Lettres" class="rang g4">${Object.keys(lettres).map((l) => `<a href="#lettre-${l}" class="ic nue">${l}</a>`).join("")}</nav><p class="vh" role="status" data-compte></p>
${Object.entries(lettres).map(([l, mots]) => `<section id="lettre-${l}" class="lettre"><h2 class="gros" aria-label="Lettre ${l}">${l}</h2><dl>${mots.map(([m, d, notion]) => `<div class="pile g4" id="mot-${slug(m)}" data-cherche="${cherchable(`${m} ${d}`)}"><dt class="t4">${T(m)}</dt><dd class="txt">${T(d)}</dd>${notion ? `<dd><a class="lien t16" href="${parSlug[notion].url}" aria-label="${T(`Lire la notion : ${parSlug[notion].nom}`)}">Lire la notion</a></dd>` : ""}</div>`).join("")}</dl></section>`).join("\n")}
<div class="boite pile g16" data-vide hidden><h2 class="t3">Ce mot manque</h2><p class="txt">${T("Propose-le : il sera ajouté après vérification.")}</p><a class="bt debut" href="/contact/#sujet">Proposer un mot</a></div></div></section>${bandeLettre()}`,
  };
}

export function pageChiffres() {
  return {
    url: "/chiffres-cles/", actif: "", ariane: ["Chiffres clés"],
    titre: "Chiffres clés 2026 : taux, plafonds et barèmes",
    description: "Livret A, LEP, PEA, flat tax, barème de l'impôt, SMIC, BCE : les chiffres de l'argent sur une seule page, avec leur source et leur date.",
    corps: `${tetePage(["Chiffres clés"], "Les chiffres de l'argent, à jour", "Taux, plafonds et seuils sur une seule page. Chaque ligne porte sa source et son mois de vérification.", `<p class="fort">${T(`Dernière mise à jour : ${dateLongue(miseAJour)}`)}</p>`)}
<section class="sec pan court"><div class="cad trio fin">${enTete.map(([c, l]) => `<div class="pile g8"><span class="geant moyen">${T(c)}</span><span class="t4">${T(l)}</span></div>`).join("")}</div></section>
<section class="sec"><div class="cad pile g64">${chiffres.map(([titre, lignes]) => `<section class="duo13 debut-grille"><h2 class="t2">${T(titre)}</h2><div class="rg">${lignes.map(([l, val, prec, mois, source, notion]) => `<a href="${parSlug[notion].url}" class="rangee"><span class="pile g4"><span class="t4">${T(l)}</span><span class="txt t16">${T(prec)}</span></span><span class="pile g4"><span class="gros petit">${T(val)}</span><span class="pt">${T(`${source} · ${mois}`)}</span></span></a>`).join("")}</div></section>`).join("\n")}
<div class="boite pile g12"><h2 class="t3">En attente pour 2027</h2><p class="txt">${T(attente)}</p></div><p class="pt">${T(site.mention)}</p></div></section>`,
  };
}

export function pageCalendrier() {
  const mois = [...new Set(dates.map((d) => d.mois))];
  const rappels = site.formulaires.rappels || site.mode !== "production";
  return {
    url: "/calendrier/", actif: "", ariane: ["Calendrier"],
    titre: `Calendrier ${annee} de l'argent : impôts, livrets, aides`,
    description: `Révision du Livret A, avance de crédit d'impôt, déclaration, solde de septembre : les dates de ${annee} à noter, mois par mois, avec leurs sources.`,
    corps: `${tetePage(["Calendrier"], `${annee}, mois par mois`, "Les dates qui comptent pour ton argent. Ajoute-les à ton agenda en un clic.", `<div class="rang"><a class="bt or" href="/calendrier-${annee}.ics" download>${T("Ajouter à mon agenda")}</a><span class="pt">${T("Fichier .ics, compatible Google, Apple et Outlook")}</span></div>`)}
<section class="sec0"><div class="cad"><ol class="mois">${mois.map((m) => `<li class="duo13"><h2 class="t2">${T(m)}</h2><ul class="pile g24">${dates.filter((d) => d.mois === m).map((d) => `<li class="pile g4"><span class="pt">${T(d.quand + (d.approx ? " · date à confirmer" : ""))}</span><a class="t3 date" href="${parSlug[d.notion].url}">${T(d.quoi)}</a><span class="pt">${T(d.source)}</span></li>`).join("")}</ul></li>`).join("")}</ol><p class="pt">${T(site.mention)}</p></div></section>
${rappels ? `<section class="sec pan" id="rappels"><div class="cad duo milieu"><div class="pile g16"><h2 class="t2">Un rappel par e-mail</h2><p class="chapo">${T("Un message quelques jours avant chaque date. Cette liste est séparée de la lettre du dimanche.")}</p></div>${inscription("rappels")}</div></section>` : ""}${bandeLettre("Un point chaque dimanche")}`,
  };
}

// Fichier d'agenda (.ics). Les dates approximatives le disent dans leur titre.
export function agenda() {
  const plier = (l) => { const o = []; let r = l; while (Buffer.byteLength(r) > 74) { let k = 74; while (Buffer.byteLength(r.slice(0, k)) > 74) k--; o.push(r.slice(0, k)); r = ` ${r.slice(k)}`; } o.push(r); return o.join("\r\n"); };
  const net = (t) => t.replace(/([,;\\])/g, "\\$1");
  const lignes = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Limpide Finance//Calendrier//FR", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", `X-WR-CALNAME:${net(`Limpide : l'argent en ${annee}`)}`];
  dates.filter((d) => d.jour).forEach((d, i) => {
    const debut = d.jour.replace(/-/g, ""), fin = new Date(Date.parse(`${d.jour}T00:00:00Z`) + 864e5).toISOString().slice(0, 10).replace(/-/g, "");
    lignes.push("BEGIN:VEVENT", `UID:limpide-${annee}-${i + 1}@limpide-finance`, `DTSTAMP:${miseAJour.replace(/-/g, "")}T080000Z`, `DTSTART;VALUE=DATE:${debut}`, `DTEND;VALUE=DATE:${fin}`, `SUMMARY:${net(`${d.approx ? "Vers cette date : " : ""}${d.quoi}`)}`, `DESCRIPTION:${net(`Source : ${d.source}. ${site.url}${parSlug[d.notion].url} ${site.mention}`)}`, "TRANSP:TRANSPARENT", "END:VEVENT");
  });
  lignes.push("END:VCALENDAR");
  return `${lignes.map(plier).join("\r\n")}\r\n`;
}
