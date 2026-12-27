# Compte Limpide

Éteint par défaut. Sans la variable `LIMPIDE_COMPTE`, le site ne contient aucune trace du compte.

## Ce qu'il fait

1. Le visiteur saisit son adresse e-mail et reçoit un code à six chiffres.
2. Le code ouvre une session de 90 jours, gardée dans un cookie que les scripts ne lisent pas.
3. La page « Mon compte » permet de modifier l'adresse, le prénom, les thèmes et ce que le compte garde.
4. Favoris, progression et listes se synchronisent. Le bilan se synchronise seulement sur demande.
5. L'export et la suppression se font sur la page, sans écrire à personne.

Aucun mot de passe n'existe. La base contient les adresses e-mail et les données choisies. Les codes, les jetons de session et les adresses IP y figurent sous forme de signatures.

## Fichiers

- `worker.mjs` : le service. Il sert aussi le site, pour que tout réponde à la même adresse.
- `schema.sql` : les quatre tables.
- `wrangler.exemple.jsonc` : le modèle de réglage. Le vrai fichier contient un identifiant de base : il reste hors du dépôt.
- `../src/assets/js/espace.js` : les règles de tri et de fusion, partagées avec le navigateur.

## Avant de l'ouvrir

1. Acheter le domaine, puis confier sa zone DNS à Cloudflare. Recopier dans Cloudflare les enregistrements e-mail d'OVH (MX, SPF, DKIM).
2. Valider dans Brevo le domaine et l'adresse d'envoi. Créer une clé d'API réservée à cet usage.
3. Copier `wrangler.exemple.jsonc` en `wrangler.jsonc`, créer la base D1, appliquer `schema.sql`.
4. Déposer les secrets `SECRET` (au moins 32 caractères tirés au sort) et `CLE_BREVO`. Régler `ORIGINE` et `EXPEDITEUR`.
5. Faire relire les conditions du compte et la page Confidentialité par un juriste. Ajouter le compte au registre des traitements.
6. Créer la variable de dépôt `LIMPIDE_COMPTE` avec la valeur `oui`, puis publier.
7. Essayer le parcours complet avec deux appareils, puis supprimer le compte d'essai.

Changer `SECRET` déconnecte tout le monde et annule les codes en cours. Aucun compte n'est perdu.

## Limites

| Point | Valeur |
| --- | --- |
| Code | 10 minutes, 5 essais, un seul usage |
| Demandes par adresse e-mail | 3 par quart d'heure, 8 par jour |
| Demandes par visiteur | 10 par heure |
| E-mails du service | 150 par jour, réglable avec `MAX_ENVOIS` |
| Session | 90 jours, 20 appareils au plus |
| Compte sans visite | avis après un an et onze mois, suppression un mois plus tard |

Si deux appareils changent les favoris en même temps, les deux listes se réunissent. Un favori retiré sur l'un peut alors revenir.

## Contrôles

`npm run tester` rejoue le parcours complet avec une base en mémoire. Aucun e-mail ne part.
