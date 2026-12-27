// Réglages communs du site.
// Aucun nom, aucune adresse, aucun jeton dans ce fichier : les coordonnées de l'éditeur, l'adresse de contact,
// les formulaires Brevo et la mesure d'audience viennent des variables du dépôt GitHub, lues à la construction.
const lire = (cle) => (process.env[cle] || "").trim();

export const mode = process.env.LIMPIDE_MODE === "production" ? "production" : "apercu";
export const url = (lire("SITE_URL") || "http://localhost:8080").replace(/\/$/, "");
export const prefixe = (process.env.PATH_PREFIX || "/").replace(/\/?$/, "/");

// Adresse d'un formulaire Brevo : seule une URL https du domaine sibforms.com est acceptée.
function formulaire(cle) {
  const valeur = lire(cle);
  if (!valeur) return null;
  if (!/^https:\/\/[a-z0-9-]{1,63}\.sibforms\.com\/serve\/[A-Za-z0-9+/=_-]{10,400}$/.test(valeur)) throw new Error(`${cle} : adresse de formulaire Brevo invalide`);
  return { action: valeur, origine: new URL(valeur).origin };
}
export const formulaires = {
  newsletter: formulaire("LIMPIDE_FORMULAIRE_NEWSLETTER"),
  application: formulaire("LIMPIDE_FORMULAIRE_APPLICATION"),
  rappels: formulaire("LIMPIDE_FORMULAIRE_RAPPELS"),
};

export const editeur = {
  nom: lire("LIMPIDE_EDITEUR_NOM"),
  adresse: lire("LIMPIDE_EDITEUR_ADRESSE"),
  telephone: lire("LIMPIDE_EDITEUR_TELEPHONE"),
  siren: lire("LIMPIDE_EDITEUR_SIREN"),
  directeur: lire("LIMPIDE_DIRECTEUR_PUBLICATION") || lire("LIMPIDE_EDITEUR_NOM"),
};
editeur.complet = Boolean(editeur.nom && editeur.adresse && editeur.telephone && editeur.siren);

export const contact = lire("LIMPIDE_CONTACT_EMAIL") || null;
if (contact && !/^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i.test(contact)) throw new Error("LIMPIDE_CONTACT_EMAIL invalide");

// Hébergeurs possibles. Le choix se fait par la variable LIMPIDE_HEBERGEUR ; il change la page des mentions légales.
const HEBERGEURS = {
  cloudflare: { nom: "Cloudflare, Inc.", service: "Cloudflare", adresse: "101 Townsend Street, San Francisco, CA 94107, États-Unis", telephone: "+1 888 993 5273", pays: "aux États-Unis" },
  ovh: { nom: "OVH SAS", service: "OVHcloud", adresse: "2 rue Kellermann, 59100 Roubaix, France", telephone: "1007", pays: "en France" },
  github: { nom: "GitHub, Inc.", service: "GitHub Pages", adresse: "88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis", telephone: "+1 877 448 4820", pays: "aux États-Unis" },
};
const choix = lire("LIMPIDE_HEBERGEUR").toLowerCase();
if (choix && !HEBERGEURS[choix]) throw new Error("LIMPIDE_HEBERGEUR : valeurs acceptées cloudflare, ovh ou github");
export const hebergeur = HEBERGEURS[choix] ?? null;

// Mesure d'audience sans cookie (Cloudflare Web Analytics, utilisable avec tous les hébergeurs).
export const mesure = lire("LIMPIDE_MESURE_AUDIENCE") || null;
if (mesure && !/^[a-f0-9]{32}$/.test(mesure)) throw new Error("LIMPIDE_MESURE_AUDIENCE : 32 caractères hexadécimaux attendus");

// Fiche de l'application sur Google Play : la page de téléchargement et son code à scanner apparaissent avec cette variable.
export const googlePlay = lire("LIMPIDE_GOOGLE_PLAY") || null;
if (googlePlay && !/^https:\/\/play\.google\.com\/store\/apps\/details\?id=[a-zA-Z0-9_.]+$/.test(googlePlay)) throw new Error("LIMPIDE_GOOGLE_PLAY : adresse de la fiche Google Play attendue");

// Assistant IA facultatif (dossier assistant/) : sans cette variable, aucune trace de l'assistant dans les pages.
export const assistant = lire("LIMPIDE_ASSISTANT_URL") || null;
if (assistant && !/^https:\/\/[a-z0-9.-]+\/[a-z0-9/-]*$/.test(assistant)) throw new Error("LIMPIDE_ASSISTANT_URL : adresse https attendue");

// Compte facultatif (dossier compte/) : le service répond à la même adresse que le site, sous /api/compte/.
// Sans cette variable, aucune trace du compte dans les pages : « Mon espace » reste sur l'appareil.
const reponseCompte = lire("LIMPIDE_COMPTE").toLowerCase();
if (reponseCompte && !["oui", "non"].includes(reponseCompte)) throw new Error("LIMPIDE_COMPTE : valeurs acceptées oui ou non");
export const compte = reponseCompte === "oui" ? "/api/compte/" : null;
if (compte && prefixe !== "/") throw new Error("LIMPIDE_COMPTE : le compte demande un site publié à la racine de son domaine");

export const nom = "Limpide Finance";
export const promesse = "L'argent, expliqué en moins d'une minute.";
export const mention = "Information générale, pas un conseil en investissement.";
export const risqueCrypto = "Son prix peut monter ou baisser fortement en quelques heures. Une perte est possible.";
export const reseaux = [
  { nom: "Instagram", url: "https://www.instagram.com/limpide.finance/" },
  { nom: "YouTube", url: "https://www.youtube.com/@limpide.finance" },
  { nom: "TikTok", url: "https://www.tiktok.com/@limpide.finance" },
];

// Politique de sécurité du contenu, commune à la page et aux en-têtes du serveur.
const origines = [...new Set(Object.values(formulaires).filter(Boolean).map((f) => f.origine))];
export const csp = [
  "default-src 'self'",
  `script-src 'self'${mesure ? " https://static.cloudflareinsights.com" : ""}`,
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  `connect-src 'self'${mesure ? " https://cloudflareinsights.com" : ""}${assistant ? ` ${new URL(assistant).origin}` : ""}`,
  "frame-src https://www.youtube-nocookie.com",
  "manifest-src 'self'",
  "worker-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  `form-action ${["'self'", ...origines].join(" ")}`,
].join("; ");
