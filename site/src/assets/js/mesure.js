// Mesure d'audience sans cookie. Elle respecte le refus du visiteur et les signaux « ne pas me suivre » du navigateur.
import { un, montrer, memoire } from "./outillage.js";
const jeton = un('meta[name="limpide-mesure"]')?.content, refus = () => memoire.lire("mesure-refus", false);
const signal = navigator.globalPrivacyControl === true || navigator.doNotTrack === "1";
if (/^[a-f0-9]{32}$/.test(jeton ?? "") && !refus() && !signal) {
  const s = document.createElement("script"); s.defer = true; s.src = "https://static.cloudflareinsights.com/beacon.min.js"; s.setAttribute("data-cf-beacon", JSON.stringify({ token: jeton })); document.head.append(s);
}
const bouton = un("[data-mesure]"), note = un("[data-mesure-note]");
if (bouton) {
  const maj = () => { bouton.textContent = refus() ? "Accepter la mesure" : "Refuser la mesure"; note.textContent = signal ? "Ton navigateur demande de ne pas être suivi : tes visites ne sont pas comptées." : refus() ? "Tes visites ne sont plus comptées sur cet appareil." : "La mesure est active sur cet appareil."; };
  montrer(bouton, !signal); maj(); bouton.addEventListener("click", () => { memoire.ecrire("mesure-refus", !refus()); maj(); });
}
