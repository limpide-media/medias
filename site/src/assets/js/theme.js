// Thème clair par défaut, thème nuit en un clic. Ce script s'exécute avant l'affichage, pour éviter un éclair.
// Le choix reste sur cet appareil : la CNIL exempte de consentement un réglage demandé par le visiteur.
(function () {
  var racine = document.documentElement, theme = null;
  try { theme = localStorage.getItem("limpide-theme"); } catch (e) { /* stockage indisponible */ }
  racine.setAttribute("data-theme", theme === "nuit" ? "nuit" : "clair");
  racine.setAttribute("data-js", "");
})();
