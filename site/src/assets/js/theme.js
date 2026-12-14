// Thème clair par défaut, thème nuit en un clic. Le choix reste sur cet appareil
// (stockage local, aucune donnée envoyée). Ce stockage personnalise l'interface
// à la demande du visiteur : la CNIL l'exempte de consentement.
(function () {
  var CLE = "limpide-theme";
  var racine = document.documentElement;

  function lire() {
    try { return localStorage.getItem(CLE); } catch (e) { return null; }
  }
  function appliquer(theme) {
    racine.setAttribute("data-theme", theme === "nuit" ? "nuit" : "clair");
  }

  appliquer(lire());

  document.addEventListener("DOMContentLoaded", function () {
    var bouton = document.getElementById("bouton-theme");
    if (!bouton) return;
    function mettreAJour() {
      var nuit = racine.getAttribute("data-theme") === "nuit";
      bouton.setAttribute("aria-pressed", nuit ? "true" : "false");
    }
    bouton.hidden = false;
    mettreAJour();
    bouton.addEventListener("click", function () {
      var suivant = racine.getAttribute("data-theme") === "nuit" ? "clair" : "nuit";
      appliquer(suivant);
      try { localStorage.setItem(CLE, suivant); } catch (e) { /* stockage indisponible : le choix vaut pour cette page */ }
      mettreAJour();
    });
  });
})();
