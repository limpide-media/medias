// Outils de calcul de Limpide. Tout se calcule dans le navigateur : rien n'est envoyé ni enregistré.
(function () {
  "use strict";

  var euros = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

  // Accepte « 2 100,50 », « 2100.5 » ou « 2 100 € ».
  function nombre(champ) {
    if (!champ) return NaN;
    var brut = String(champ.value).replace(/[\s  €%]/g, "").replace(",", ".");
    if (brut === "") return NaN;
    var n = Number(brut);
    return Number.isFinite(n) ? n : NaN;
  }
  function ecrire(racine, nom, texte) {
    var cible = racine.querySelector('[data-sortie="' + nom + '"]');
    if (cible) cible.textContent = texte;
  }
  function message(racine, texte) {
    var zone = racine.querySelector("[data-message]");
    if (!zone) return;
    zone.textContent = texte || "";
    zone.hidden = !texte;
  }

  // Règle 50-30-20
  function budget(racine) {
    var revenu = nombre(racine.querySelector("#revenu"));
    if (!(revenu > 0)) {
      ["besoins", "envies", "epargne"].forEach(function (n) { ecrire(racine, n, "—"); });
      message(racine, Number.isNaN(revenu) ? "" : "Indique un revenu supérieur à zéro.");
      return;
    }
    message(racine, "");
    ecrire(racine, "besoins", euros.format(revenu * 0.5));
    ecrire(racine, "envies", euros.format(revenu * 0.3));
    ecrire(racine, "epargne", euros.format(revenu * 0.2));
  }

  // Capacité d'emprunt : charges de crédit plafonnées à 35 % des revenus nets avant impôt, assurance comprise.
  function emprunt(racine) {
    var revenus = nombre(racine.querySelector("#revenus"));
    var encours = nombre(racine.querySelector("#encours"));
    var duree = Number(racine.querySelector("#duree").value);
    var taux = nombre(racine.querySelector("#taux"));
    var assurance = nombre(racine.querySelector("#assurance"));
    if (Number.isNaN(encours)) encours = 0;
    if (Number.isNaN(assurance)) assurance = 0;

    ["mensualite", "capital", "interets"].forEach(function (n) { ecrire(racine, n, "—"); });
    if (!(revenus > 0)) { message(racine, Number.isNaN(revenus) ? "" : "Indique des revenus supérieurs à zéro."); return; }
    if (encours < 0 || assurance < 0 || assurance > 2) { message(racine, "Vérifie les mensualités en cours et le taux d’assurance."); return; }

    var mensualite = revenus * 0.35 - encours;
    if (mensualite <= 0) {
      message(racine, "Avec ces crédits en cours, la règle des 35 % est déjà atteinte.");
      return;
    }
    ecrire(racine, "mensualite", euros.format(mensualite));
    if (Number.isNaN(taux) || taux < 0 || taux > 20) { message(racine, "Indique le taux du crédit pour estimer le montant."); return; }

    var n = duree * 12;
    var t = taux / 100 / 12;
    var a = assurance / 100 / 12;
    var facteur = t > 0 ? t / (1 - Math.pow(1 + t, -n)) : 1 / n;
    var capital = mensualite / (facteur + a);
    var interets = capital * facteur * n - capital;
    message(racine, "");
    ecrire(racine, "capital", euros.format(capital));
    ecrire(racine, "interets", euros.format(interets));
  }

  // Âge légal et trimestres requis, régime général, retraites prenant effet à partir du 1er septembre 2026.
  function regles(annee, mois) {
    if (annee === 1963 || annee === 1964 || (annee === 1965 && mois <= 3)) return { ans: 62, mois: 9, trimestres: 170 };
    if (annee === 1965) return { ans: 63, mois: 0, trimestres: 171 };
    if (annee === 1966) return { ans: 63, mois: 3, trimestres: 172 };
    if (annee === 1967) return { ans: 63, mois: 6, trimestres: 172 };
    if (annee === 1968) return { ans: 63, mois: 9, trimestres: 172 };
    return { ans: 64, mois: 0, trimestres: 172 };
  }
  function moisAtteint(annee, mois, ans, plusMois) {
    var total = (annee + ans) * 12 + (mois - 1) + plusMois;
    return MOIS[total % 12] + " " + Math.floor(total / 12);
  }
  function retraite(racine) {
    var mois = Number(racine.querySelector("#mois-naissance").value);
    var annee = nombre(racine.querySelector("#annee-naissance"));
    ["age", "date-age", "trimestres", "date-plein"].forEach(function (n) { ecrire(racine, n, "—"); });
    if (Number.isNaN(annee) || !mois) { message(racine, ""); return; }
    var anneeMax = new Date().getFullYear() - 14;
    if (annee < 1963) { message(racine, "Pour une naissance avant 1963, consulte les règles de ta génération sur service-public.fr."); return; }
    if (annee > anneeMax || annee % 1 !== 0) { message(racine, "Indique une année de naissance entre 1963 et " + anneeMax + "."); return; }
    var r = regles(annee, mois);
    message(racine, "");
    ecrire(racine, "age", r.ans + " ans" + (r.mois ? " et " + r.mois + " mois" : ""));
    ecrire(racine, "date-age", "Âge atteint en " + moisAtteint(annee, mois, r.ans, r.mois) + ".");
    ecrire(racine, "trimestres", r.trimestres + " trimestres");
    ecrire(racine, "date-plein", "Taux plein automatique à 67 ans, en " + moisAtteint(annee, mois, 67, 0) + ".");
  }

  var calculs = { budget: budget, emprunt: emprunt, retraite: retraite };

  document.addEventListener("DOMContentLoaded", function () {
    var blocs = document.querySelectorAll("[data-outil]");
    Array.prototype.forEach.call(blocs, function (racine) {
      var calcul = calculs[racine.getAttribute("data-outil")];
      var formulaire = racine.querySelector("form");
      if (!calcul || !formulaire) return;
      racine.querySelectorAll("[data-sans-script]").forEach(function (e) { e.hidden = true; });
      formulaire.addEventListener("input", function () { calcul(racine); });
      formulaire.addEventListener("change", function () { calcul(racine); });
      formulaire.addEventListener("submit", function (e) { e.preventDefault(); calcul(racine); });
      calcul(racine);
    });
  });
})();
