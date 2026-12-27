// Pose ta question : cherche dans les questions et réponses déjà publiées. Tout se passe dans le navigateur.
import { un, tous, montrer, net, creer, adresse, chargerIndex } from "./outillage.js";

const VIDES = new Set("a ai au aux avec c ce ces cet cette combien comment d dans de des du elle en est et etre faire faut fait il ils j je l la le les leur lui m ma me mes mon n ne nos notre nous on ou par pas peut peux plus pour pourquoi qu quand que quel quelle quelles quels qui quoi s sa se ses si son sont sur t ta te tes ton tu un une va veut vos votre y dire signifie sert avoir ça ca donc mais aussi bien tout tous toute".split(" "));
const PERSO = /\b(mon cas|ma situation|dois je|devrais je|je dois|je devrais|puis je|que me conseill|tu me conseill|vous me conseill|conseille moi|est ce que je (dois|devrais)|j ai \d|je gagne|je touche|je veux (investir|placer|mettre)|quel(le)? (banque|action|crypto|etf|scpi|assurance vie|appli(cation)?) (choisir|prendre|acheter)|dans quoi (investir|placer)|ou placer mon|ou investir|quoi acheter)\b/;
const racines = (t) => net(t).split(" ").filter((m) => m.length > 1 && !VIDES.has(m)).map((m) => (m.length > 4 ? m.replace(/(s|x)$/, "") : m));

const form = un("[data-question]"), champ = un("#question"), zone = un("[data-reponses]"), exemples = un("[data-exemples]");
const carte = (r) => creer("article", { class: "boite pile g12" }, creer("h2", { class: "t3" }, r.q), creer("p", { class: "txt" }, r.r), creer("p", { class: "pt" }, `Page « ${r.n} » · vérifié en ${r.m}`), creer("a", { class: "lien debut", href: adresse(r.u) }, "Lire la page complète"));

function proches(liste, question) {
  const mots = [...new Set(racines(question))]; if (!mots.length) return [];
  const frequence = {}; for (const m of mots) frequence[m] = liste.filter((r) => r.k.includes(m)).length;
  return liste.map((r) => {
    let s = 0, touches = 0;
    for (const m of mots) { if (!r.k.includes(m)) continue; touches++; const rare = Math.log(1 + liste.length / (1 + frequence[m])); s += rare * (r.kq.includes(m) ? 3 : 1); }
    return [s * (touches / mots.length), touches / mots.length, r];
  }).filter(([s, part]) => s > 3 && part >= 0.5).sort((a, b) => b[0] - a[0]).slice(0, 3).map(([, , r]) => r);
}

async function repondre(question) {
  if (net(question).length < 3) return;
  zone.replaceChildren(creer("p", { class: "txt" }, "Recherche en cours…"));
  let index; try { index = await chargerIndex(); } catch { return zone.replaceChildren(creer("p", { class: "boite" }, "La recherche demande une connexion la première fois. Réessaie dans un instant.")); }
  const liste = index.questions.map((r) => (r.k ? r : Object.assign(r, { kq: racines(`${r.q} ${r.n}`), k: racines(`${r.q} ${r.n} ${r.r}`) })));
  const r = proches(liste, question), sortie = [];
  if (PERSO.test(net(question))) sortie.push(creer("div", { class: "boite pile g12 orange" }, creer("h2", { class: "t3" }, "Ta situation demande un professionnel"), creer("p", { class: "txt" }, "Limpide donne la règle générale, sans recommander un produit ni un choix. Un conseiller inscrit à l’Orias peut étudier ton cas."), creer("a", { class: "lien debut", href: "https://www.orias.fr/", rel: "noopener" }, "Vérifier un conseiller sur orias.fr")));
  if (r.length) sortie.push(...r.map(carte));
  else sortie.push(creer("div", { class: "boite pile g12" }, creer("h2", { class: "t3" }, "Aucune réponse publiée pour cette question"), creer("p", { class: "txt" }, "Essaie avec un mot plus simple, ou propose le sujet : il peut devenir un épisode."), creer("div", { class: "rang" }, creer("a", { class: "bt pe", href: `${adresse("/explorer/")}?q=${encodeURIComponent(racines(question)[0] ?? "")}` }, "Chercher une notion"), creer("a", { class: "bt li pe", href: adresse("/contact/#sujet") }, "Proposer le sujet"))));
  zone.replaceChildren(...sortie);
}
form.addEventListener("submit", (e) => { e.preventDefault(); repondre(champ.value); });
montrer(exemples);
tous("button", exemples).forEach((b) => b.addEventListener("click", () => { champ.value = b.textContent; repondre(b.textContent); }));
