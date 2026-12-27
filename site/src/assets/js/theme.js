// Thème clair par défaut, thème nuit en un clic. Ce script s'exécute avant l'affichage, pour éviter un éclair.
// Le choix reste sur cet appareil : la CNIL exempte de consentement un réglage demandé par le visiteur.
(function () {
  var racine = document.documentElement, theme = null;
  try { theme = localStorage.getItem("limpide-theme"); } catch (e) { /* stockage indisponible */ }
  racine.setAttribute("data-theme", theme === "nuit" ? "nuit" : "clair");
  racine.setAttribute("data-js", "");
  // Réglages de lecture choisis sur cet appareil : taille, espacement, animations.
  try {
    var l = JSON.parse(localStorage.getItem("limpide-lecture")) || {};
    if (l.taille === "grand" || l.taille === "tres-grand") racine.setAttribute("data-taille", l.taille);
    if (l.espace === "aere") racine.setAttribute("data-espace", "aere");
    if (l.calme === "oui") racine.setAttribute("data-calme", "oui");
  } catch (e) { /* réglages illisibles : la page garde sa présentation normale */ }
})();
