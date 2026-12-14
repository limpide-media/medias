// Réglages communs du site.
// Aucun nom, aucune adresse, aucun jeton dans ce fichier : les coordonnées de l'éditeur et les adresses
// des formulaires Brevo viennent des variables du dépôt GitHub, lues au moment de la construction.
const lire = (cle) => (process.env[cle] || "").trim();
const url = (lire("SITE_URL") || "http://localhost:8080").replace(/\/$/, "");

// Adresse d'un formulaire Brevo : seule une URL https du domaine sibforms.com est acceptée.
function formulaire(cle) {
  const valeur = lire(cle);
  if (!valeur) return null;
  if (!/^https:\/\/[a-z0-9-]{1,63}\.sibforms\.com\/serve\/[A-Za-z0-9+/=_-]{10,400}$/.test(valeur)) {
    throw new Error(`${cle} : adresse de formulaire Brevo invalide`);
  }
  return { action: valeur, origine: new URL(valeur).origin };
}

const formulaires = {
  newsletter: formulaire("LIMPIDE_FORMULAIRE_NEWSLETTER"),
  application: formulaire("LIMPIDE_FORMULAIRE_APPLICATION"),
};

const editeur = {
  nom: lire("LIMPIDE_EDITEUR_NOM"),
  adresse: lire("LIMPIDE_EDITEUR_ADRESSE"),
  telephone: lire("LIMPIDE_EDITEUR_TELEPHONE"),
  siren: lire("LIMPIDE_EDITEUR_SIREN"),
  directeur: lire("LIMPIDE_DIRECTEUR_PUBLICATION") || lire("LIMPIDE_EDITEUR_NOM"),
};
editeur.complet = Boolean(editeur.nom && editeur.adresse && editeur.telephone && editeur.siren);

const contact = lire("LIMPIDE_CONTACT_EMAIL");
if (contact && !/^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i.test(contact)) throw new Error("LIMPIDE_CONTACT_EMAIL invalide");

export default {
  nom: "Limpide",
  url,
  langue: "fr",
  promesse: "L’argent, expliqué en moins d’une minute.",
  description:
    "Limpide, média français d’éducation financière : épargne, impôts, crédit, retraite et marchés, avec ce que ça change pour toi.",
  mention: "Information générale, pas un conseil en investissement.",
  risqueCrypto: "Son prix peut monter ou baisser fortement en quelques heures. Une perte est possible.",
  mentionIA: "Les vidéos utilisent une voix de synthèse (elevenlabs.io) et des images générées par IA.",
  reseaux: [
    { nom: "Instagram", url: "https://www.instagram.com/limpide.finance/", detail: "Un carrousel chaque jour" },
    { nom: "YouTube", url: "https://www.youtube.com/@limpide.finance", detail: "Des vidéos courtes sur une notion" },
    { nom: "TikTok", url: "https://www.tiktok.com/@limpide.finance", detail: "Les mêmes vidéos, au même format" },
  ],
  editeur,
  contact: contact || null,
  formulaires,
  // Origines autorisées à recevoir un formulaire (politique de sécurité du contenu)
  formAction: ["'self'", ...new Set(Object.values(formulaires).filter(Boolean).map((f) => f.origine))].join(" "),
};
