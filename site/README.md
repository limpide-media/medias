# Site de Limpide

Site statique du média Limpide. Il se construit seul à partir des fichiers publics du dépôt `medias` et se publie sur GitHub Pages.
Aucun serveur, aucune base de données, aucun secret.

## Ce que contient ce dossier

| Élément | Rôle |
|---|---|
| `src/` | Pages, gabarits, feuille de style, données éditoriales |
| `src/outils/` et `src/assets/js/outils.js` | Règle 50-30-20, capacité d'emprunt, âge de départ à la retraite |
| `src/_data/glossaire.json` | Termes du glossaire, chacun avec `valide: true` ou `false` |
| `src/_data/themes.json`, `familles.json` | Libellés des thèmes et regroupement en quatre familles |
| `src/_data/couvertures-videos.json` | Correspondance provisoire entre un Short et sa couverture, en attendant le champ `couverture` |
| `src/assets/img/application/` | Captures de l'application, tirées des maquettes avec des données fictives |
| `validations.json` | Verrou de mise en ligne des pages de conformité |
| `scripts/recuperer-publications.mjs` | Lit les listes, les slides et les couvertures, valide tout, prépare les images |
| `scripts/verifier-site.mjs` | Contrôles automatiques avant publication |
| `../.github/workflows/site.yml` | Construction et publication par GitHub |

## Installation dans le dépôt

1. Copier le dossier `site/` et le dossier `.github/` à la racine du dépôt `limpide-media/medias`, sur une branche.
2. Ouvrir une pull request vers `main`. L'action « Site » construit et contrôle un aperçu, sans rien publier et sans lire les variables du dépôt.
3. Ouvrir l'onglet **Actions** du dépôt, ou l'onglet **Checks** de la pull request, pour voir le résultat de la construction et des contrôles.
4. Après la fusion dans `main`, l'action se relance ; elle ne publie que si `LIMPIDE_SITE_EN_LIGNE` vaut `oui`.

## Voir le site sur un ordinateur

Il faut Node.js 26 (ou 22 au minimum).

```bash
cd site
npm ci --ignore-scripts
npm run donnees        # lit le dépôt public en ligne
npm run apercu         # ouvre le site sur http://localhost:8080
```

L'aperçu affiche un bandeau « Aperçu de travail » et les éléments encore à compléter.

## Variables à créer dans le dépôt

**Settings › Secrets and variables › Actions › Variables**. Ces valeurs ne sont écrites dans aucun fichier.

| Variable | Contenu | Où il apparaît |
|---|---|---|
| `LIMPIDE_EDITEUR_NOM` | Prénom et nom de l'entrepreneur | Mentions légales seulement |
| `LIMPIDE_EDITEUR_ADRESSE` | Adresse du domicile | Mentions légales seulement |
| `LIMPIDE_EDITEUR_TELEPHONE` | Numéro de téléphone | Mentions légales seulement |
| `LIMPIDE_EDITEUR_SIREN` | Numéro SIREN | Mentions légales seulement |
| `LIMPIDE_DIRECTEUR_PUBLICATION` | Facultatif, par défaut l'éditeur | Mentions légales seulement |
| `LIMPIDE_CONTACT_EMAIL` | Adresse e-mail publique du média | Mentions, confidentialité, à propos |
| `LIMPIDE_FORMULAIRE_NEWSLETTER` | URL d'envoi du formulaire Brevo de la newsletter | Formulaires d'inscription |
| `LIMPIDE_FORMULAIRE_APPLICATION` | URL d'envoi du formulaire Brevo de la liste d'attente | Page Application |
| `LIMPIDE_SITE_EN_LIGNE` | `oui` pour publier | Action GitHub |

Le contrôle automatique refuse la construction si une coordonnée de l'éditeur apparaît ailleurs que sur la page Mentions légales.

## Brevo : newsletter et liste d'attente

1. Créer un compte Brevo au nom du média, avec la double authentification.
2. Créer deux listes : « Newsletter » et « Liste d'attente application ».
3. Créer un formulaire d'inscription par liste, avec la **double confirmation** (double opt-in).
4. Redirection après inscription : `/newsletter/merci/` et `/application/merci/`. Après confirmation : `/newsletter/confirmee/`.
5. Copier, dans le code « HTML simple » de chaque formulaire, l'adresse de l'attribut `action`. La coller dans la variable correspondante.
6. Vérifier que les noms de champs du code Brevo (`EMAIL`, `OPT_IN`, `email_address_check`, `locale`) correspondent à `src/_includes/formulaire.njk`.
7. Reprendre le texte de consentement du site dans l'e-mail de confirmation.
8. Faire une inscription d'essai, puis une désinscription, avant la mise en ligne.

Ce parcours n'a pas pu être testé sans compte Brevo.

## Mettre le site en ligne

1. Faire relire les pages Mentions légales, Confidentialité et Méthode par un juriste.
2. Passer `mentionsLegales`, `confidentialite` et `methode` à `true` dans `validations.json`.
3. Créer les variables du tableau ci-dessus.
4. **Settings › Pages › Build and deployment › Source : GitHub Actions**.
5. Créer la variable `LIMPIDE_SITE_EN_LIGNE` avec la valeur `oui`, puis relancer l'action « Site » (**Run workflow**).

Sans domaine, le site répond à l'adresse GitHub Pages du dépôt. Pour un domaine : **Settings › Pages › Custom domain**, puis **Enforce HTTPS**.

## Comment le site se met à jour

- Chaque poussée qui touche `publications.json`, `archive.json`, un dossier daté ou une couverture de Reel relance la construction.
- Chaque carrousel qui a ses slides obtient une page `/publications/<date>-<titre>/`.
- Les vidéos s'affichent dans une rangée à part, avec leur couverture entière au format vertical. Sans couverture, une carte texte la remplace.
- Les textes déposés à côté des slides apparaissent sur la page : `alt.txt` (un texte alternatif par ligne), `legende.txt`, `contenu.json`.
- Un nouveau terme du glossaire ne part en ligne qu'avec `valide: true`.
- Une construction de secours tourne chaque jour à 13 h 17 UTC.

## Champs à ajouter par la chaîne de publication

| Fichier | Champ ou fichier | Usage |
|---|---|---|
| `publications.json`, entrée YouTube | `"couverture": "reels/ep11-dividendes-couverture.jpg"` | Couverture verticale de la vidéo (prioritaire sur la correspondance provisoire) |
| `archive.json` (racine) | Même format que `publications.json`, sans plafond de 100 | Garder tout l'historique |
| Dossier daté | `alt.txt`, `legende.txt`, `contenu.json` | Texte lisible et référencé sur la page du carrousel |

## Les contrôles automatiques

`npm run verifier` refuse la construction si une page :

- contient une phrase de plus de 20 mots, une expression bannie, une formule par opposition ou un « je » ;
- contient un nom de personne ou un terme privé hors des mentions légales (liste stockée en empreintes) ;
- contient un jeton, une clé ou un identifiant d'outil ;
- n'a pas de titre, de description, d'adresse canonique, de h1 unique ou de mention d'information générale ;
- contient un lien interne cassé, une image sans `alt`, un style ou un script en ligne ;
- envoie un formulaire hors des origines autorisées, ou précoche une case de consentement ;
- utilise une couleur de texte sous 4,5:1 de contraste.

## Sécurité

- Aucun secret n'est nécessaire. Ne jamais ajouter de jeton, de clé ou de mot de passe dans ce dossier : le dépôt est public.
- Les journaux d'une action GitHub sont publics dans un dépôt public. Les scripts n'y écrivent aucune variable.
- Les actions GitHub sont figées sur une version précise. Dependabot propose les mises à jour chaque mois.
- Tout ce qui vient du dépôt `medias` est traité comme une donnée : identifiants vérifiés, titres échappés, adresses reconstruites.
- Activer la double authentification sur GitHub, sur Brevo et chez le registraire du domaine.
- GitHub Pages n'accepte pas d'en-têtes HTTP personnalisés : la politique de sécurité du contenu est posée dans chaque page.

## Licences

- Code du site : à définir par l'éditeur.
- Eleventy : MIT. Sharp : Apache-2.0. Inter : SIL Open Font License 1.1.
- Sharp embarque libvips (LGPL-3.0) pour préparer les images pendant la construction. Cette bibliothèque n'est pas publiée avec le site.
