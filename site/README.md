# Site de Limpide Finance

Site statique du média Limpide Finance. Il se construit seul à partir des fichiers publics du dépôt `medias`.
Aucun serveur, aucune base de données, aucun secret, aucun cookie.

## Ce que contient ce dossier

| Élément | Rôle |
|---|---|
| `contenus/notions/<rubrique>/<notion>.mjs` | Une notion par fichier : définition, chiffres, parties, questions, quiz, sources, mois de vérification |
| `contenus/rubriques.mjs`, `glossaire.mjs`, `chiffres.mjs`, `calendrier.mjs` | Rubriques, mots, chiffres clés et dates de l'année |
| `contenus/episodes.mjs` | Épisodes : date de sortie, format, transcription, zone d'image de la couverture |
| `contenus/carrousels/<date>.json` | Texte des images d'un carrousel, tant que la chaîne ne dépose pas `contenu.json` |
| `contenus/corrections.mjs`, `lettres.mjs` | Journal des corrections, archive de la lettre du dimanche |
| `contenus/departements.mjs` | Taux départementaux des droits de mutation |
| `lib/` | Données, composants, pages et fichiers techniques, en JavaScript simple |
| `src/pages.11ty.js`, `src/fichiers.11ty.js` | Produisent toutes les pages, puis le plan, le flux, l'agenda, la recherche, les en-têtes |
| `src/assets/js/calculs.js` | Formules des huit outils, partagées par la construction, le navigateur et les tests |
| `src/assets/` | Feuille de style, scripts, images, modèle de budget |
| `scripts/` | Récupération des publications, images de partage, tests des calculs, contrôles |
| `validations.json` | Verrou de mise en ligne des pages de conformité |
| `../.github/workflows/site.yml` | Construction et publication par GitHub |

## Voir le site sur un ordinateur

Il faut Node.js 26 (ou 22 au minimum).

```bash
cd site
npm ci --ignore-scripts
npm run donnees        # lit le dépôt public en ligne
npm run apercu         # ouvre le site sur http://localhost:8080
```

`npm run tout` enchaîne données, images, construction, tests des calculs et contrôles. Il doit finir sans erreur avant chaque pull request.
L'aperçu affiche un bandeau « Aperçu de travail » et les éléments encore à compléter.

## Modifier un contenu

1. Ouvrir le fichier de la notion dans `contenus/notions/`.
2. Changer le texte, puis `sources` et `verifie` si un chiffre a bougé.
3. Reporter le chiffre dans `chiffres.mjs`, et dans `calculs.js` si un outil l'utilise.
4. Après la mise en ligne, ajouter une ligne dans `corrections.mjs` si c'est une erreur corrigée.

Les chiffres à relire à date fixe : barème de l'impôt (`calculs.js`, loi de finances), taux des livrets (1er février et 1er août), taux d'usure (chaque trimestre), droits de mutation (`departements.mjs`), calendrier (chaque janvier).

## Variables à créer dans le dépôt

**Settings › Secrets and variables › Actions › Variables**. Ces valeurs ne sont écrites dans aucun fichier.

| Variable | Contenu | Où il apparaît |
|---|---|---|
| `LIMPIDE_EDITEUR_NOM` | Prénom et nom de l'entrepreneur | Mentions légales seulement |
| `LIMPIDE_EDITEUR_ADRESSE` | Adresse du domicile | Mentions légales seulement |
| `LIMPIDE_EDITEUR_TELEPHONE` | Numéro de téléphone | Mentions légales seulement |
| `LIMPIDE_EDITEUR_SIREN` | Numéro SIREN | Mentions légales seulement |
| `LIMPIDE_DIRECTEUR_PUBLICATION` | Facultatif, par défaut l'éditeur | Mentions légales seulement |
| `LIMPIDE_CONTACT_EMAIL` | Adresse e-mail publique du média | Mentions, confidentialité, contact |
| `LIMPIDE_FORMULAIRE_NEWSLETTER` | URL d'envoi du formulaire Brevo de la newsletter | Formulaires d'inscription |
| `LIMPIDE_FORMULAIRE_APPLICATION` | URL d'envoi du formulaire Brevo de la liste d'attente | Page Application |
| `LIMPIDE_FORMULAIRE_RAPPELS` | URL d'envoi du formulaire Brevo des rappels de dates (facultatif) | Page Calendrier |
| `LIMPIDE_HEBERGEUR` | `cloudflare`, `ovh` ou `github` | Mentions légales, confidentialité |
| `LIMPIDE_MESURE_AUDIENCE` | Identifiant de la mesure sans cookie, 32 caractères (facultatif) | Toutes les pages, avec un bouton de refus |
| `LIMPIDE_SITE_EN_LIGNE` | `oui` pour publier | Action GitHub |

Le contrôle automatique refuse la construction si une coordonnée de l'éditeur apparaît ailleurs que sur la page Mentions légales.

## Brevo : newsletter, liste d'attente et rappels

1. Créer un compte Brevo au nom du média, avec la double authentification.
2. Créer trois listes : « Newsletter », « Liste d'attente application » et « Rappels du calendrier ».
3. Créer un formulaire d'inscription par liste, avec la **double confirmation** (double opt-in).
4. Redirection après inscription : `/newsletter/merci/`, `/application/merci/` et `/calendrier/merci/`. Après confirmation : `/newsletter/confirmee/`.
5. Copier, dans le code « HTML simple » de chaque formulaire, l'adresse de l'attribut `action`. La coller dans la variable correspondante.
6. Vérifier que les noms de champs du code Brevo (`EMAIL`, `OPT_IN`, `email_address_check`, `locale`) correspondent à `lib/composants.mjs`.
7. Reprendre le texte de consentement du site dans l'e-mail de confirmation.
8. Faire une inscription d'essai, puis une désinscription, avant la mise en ligne.

Ce parcours n'a pas pu être testé sans compte Brevo.

## Mettre le site en ligne

1. Faire relire les pages Mentions légales, Confidentialité et Méthode par un juriste.
2. Passer `mentionsLegales`, `confidentialite` et `methode` à `true` dans `validations.json`.
3. Créer les variables du tableau ci-dessus.
4. **Settings › Pages › Build and deployment › Source : GitHub Actions**.
5. Créer la variable `LIMPIDE_SITE_EN_LIGNE` avec la valeur `oui`, puis relancer l'action « Site » (**Run workflow**).

Sans domaine, le site répond à l'adresse GitHub Pages du dépôt.
Le dossier `_site/` fonctionne aussi tel quel chez un autre hébergeur : `_headers` sert à Cloudflare, `.htaccess` à un hébergement Apache comme OVH.

## Comment le site se met à jour

- Chaque poussée qui touche `publications.json`, `archive.json`, un dossier daté, une couverture de Reel ou `site/` relance la construction.
- Chaque carrousel qui a ses images obtient une page `/carrousels/<date>-<titre>/`.
- Un épisode apparaît après son heure de sortie, 18 h 30 à Paris. La vidéo s'ajoute quand le Short figure dans `publications.json`.
- Une construction de secours tourne chaque jour à 13 h 17 UTC, et à 17 h 47 UTC les jours de Reel.

## Champs à ajouter par la chaîne de publication

| Fichier | Champ ou fichier | Usage |
|---|---|---|
| `publications.json`, entrée YouTube | `"couverture": "reels/ep11-dividendes-couverture.jpg"` | Relie la vidéo à son épisode (prioritaire sur la correspondance provisoire) |
| `archive.json` (racine) | Même format que `publications.json`, sans plafond de 100 | Garder tout l'historique |
| Dossier daté | `alt.txt` | Un texte alternatif par ligne |
| Dossier daté | `contenu.json` | Texte des images 2 à 7, au format de `contenus/carrousels/*.json` |

Format de `contenu.json` : `{"images": [{"surtitre": "", "titre": "", "texte": "", "repere": "Exemple", "exemple": "", "sources": ""}, …, {"titre": "Le mémo", "points": ["", "", ""]}]}`.

## Les contrôles automatiques

`npm run verifier` refuse la construction si une page :

- contient une phrase de plus de 20 mots, une expression bannie, une formule par opposition ou un « je » ;
- contient un nom de personne ou un terme privé hors des mentions légales (liste stockée en empreintes) ;
- contient un jeton, une clé ou un identifiant d'outil ;
- n'a pas de titre, de description, d'adresse canonique, de h1 unique ou de mention d'information générale ;
- contient un lien ou une ancre cassés, une image sans `alt` ou sans dimensions, un style ou un script en ligne ;
- emploie, dans la rubrique Bourse, un mot qui pousse à agir sur un placement ;
- partage son titre ou sa description avec une autre page ;
- envoie un formulaire hors des origines autorisées, ou précoche une case de consentement ;
- utilise une couleur de texte sous 4,5:1 de contraste.

## Sécurité

- Aucun secret n'est nécessaire. Ne jamais ajouter de jeton, de clé ou de mot de passe dans ce dossier : le dépôt est public.
- Les journaux d'une action GitHub sont publics dans un dépôt public. Les scripts n'y écrivent aucune variable.
- Les actions GitHub sont figées sur une version précise. Dependabot propose les mises à jour chaque mois.
- Tout ce qui vient du dépôt `medias` est traité comme une donnée : identifiants vérifiés, titres échappés, adresses reconstruites.
- Activer la double authentification sur GitHub, sur Brevo et chez le registraire du domaine.
- La politique de sécurité du contenu est posée dans chaque page, et dans les en-têtes chez Cloudflare et OVH.
- Aucun service extérieur n'est contacté au chargement. YouTube se charge après un clic.

## Licences

- Code du site : à définir par l'éditeur.
- Eleventy : MIT. Sharp : Apache-2.0. Inter : SIL Open Font License 1.1.
- Sharp embarque libvips (LGPL-3.0) pour préparer les images pendant la construction. Cette bibliothèque n'est pas publiée avec le site.
