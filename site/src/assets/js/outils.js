// Calculateurs : lit les champs, recalcule, met à jour la page et le lien partageable.
// Les réglages voyagent après le « # » du lien : ils ne sont jamais envoyés au serveur.
import { un, tous, montrer, copier } from "./outillage.js";
import { outils } from "./calculs.js";

const zone = un("[data-outil]");
if (zone) {
  const calcul = outils[zone.dataset.outil], form = un("form", zone), info = un("[data-info]", zone);
  const champs = [...form.elements].filter((c) => c.name);
  const nombre = (t) => { const v = String(t).replace(/[\s\u202f\u00a0€%]/g, "").replace(",", "."); return v === "" ? NaN : Number(v); };
  const UNITES = { e: (n) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f")}\u00a0€`, p: (n) => `${String(n).replace(".", ",")}\u00a0%`, a: (n) => `${n}\u00a0${n > 1 ? "ans" : "an"}`, "": String };
  const depart = {}; for (const c of champs) if (c.type === "radio" ? c.checked : true) depart[c.name] = c.type === "checkbox" ? c.checked : c.value;

  const lire = () => {
    const x = {}, brut = {};
    for (const c of champs) {
      if (c.type === "radio") { if (c.checked) x[c.name] = brut[c.name] = c.value; }
      else if (c.type === "checkbox") { x[c.name] = c.checked; brut[c.name] = c.checked ? "1" : "0"; }
      else if (c.tagName === "SELECT") { const o = c.selectedOptions[0]; x[c.name] = Number(o.dataset.taux ?? o.value); brut[c.name] = c.value; }
      else { x[c.name] = c.type === "range" ? Number(c.value) : nombre(c.value); brut[c.name] = Number.isFinite(x[c.name]) ? String(x[c.name]) : ""; }
    }
    return [x, brut];
  };
  const majCurseurs = () => tous("[data-valeur]", form).forEach((o) => { o.textContent = UNITES[o.dataset.valeur](Number(un(`#${o.htmlFor}`, form).value)); });
  const afficher = () => {
    const [x] = lire(); majCurseurs();
    let faux = false;
    tous("[data-nombre]", form).forEach((c) => { const ko = c.value.trim() !== "" && !(nombre(c.value) > -100); c.setAttribute("aria-invalid", ko); faux ||= ko; });
    info.textContent = "Un des montants n’est pas un nombre : la valeur de départ est utilisée."; montrer(info, faux);
    const r = calcul(x);
    for (const [k, v] of Object.entries(r.texte)) { const e = un(`[data-t="${k}"]`, zone); if (e && e.textContent !== v) e.textContent = v; }
    for (const [k, v] of Object.entries(r.html ?? {})) { const e = un(`[data-h="${k}"]`, zone); if (e) e.innerHTML = v; } // SVG et lignes produits par calculs.js, à partir de nombres
  };
  const remplir = (valeurs) => { for (const c of champs) { if (!(c.name in valeurs)) continue; const v = valeurs[c.name]; if (c.type === "radio") c.checked = c.value === v; else if (c.type === "checkbox") c.checked = v === true || v === "1"; else c.value = c.type === "text" ? String(v).replace(".", ",") : v; } };

  // Réglages reçus par un lien : seules les valeurs simples et connues sont acceptées.
  const recu = Object.fromEntries([...new URLSearchParams(location.hash.slice(1))].filter(([k, v]) => champs.some((c) => c.name === k) && /^[\w.,-]{1,14}$/.test(v)));
  if (Object.keys(recu).length) { remplir(recu); const d = un("details.avances", form); if (d && tous("[name]", d).some((c) => c.name in recu && nombre(recu[c.name]) !== nombre(depart[c.name]))) d.open = true; }

  form.addEventListener("input", afficher); form.addEventListener("change", afficher); form.addEventListener("submit", (e) => e.preventDefault());
  montrer(un("[data-boutons]", zone)); afficher();
  un("[data-remise]", zone).addEventListener("click", () => { remplir(depart); history.replaceState(null, "", location.pathname); afficher(); });
  const bLien = un("[data-lien]", zone);
  bLien.addEventListener("click", async () => {
    const [, brut] = lire(), p = new URLSearchParams(Object.entries(brut).filter(([, v]) => v !== ""));
    const lien = `${location.origin}${location.pathname}#${p}`; history.replaceState(null, "", `#${p}`);
    const ok = await copier(lien); bLien.textContent = ok ? "Lien copié" : "Lien prêt dans la barre d’adresse"; setTimeout(() => (bLien.textContent = "Copier le lien du calcul"), 2400);
  });
}
