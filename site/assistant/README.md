# Assistant de la page « Pose ta question »

Éteint par défaut. Sans la variable `LIMPIDE_ASSISTANT_URL`, le site ne contient aucune trace de l'assistant.

## Ce qu'il fait

1. Le visiteur pose une question. Le site cherche d'abord dans ses propres réponses, dans le navigateur.
2. Un bouton propose une réponse rédigée par une IA. Rien ne part avant ce clic.
3. La question et cinq extraits au plus partent vers ce service. Le modèle répond avec ces extraits seulement.

## Avant de l'allumer

- Créer une clé d'API réservée à cet usage, avec un plafond de dépense mensuel.
- Créer le service (Cloudflare Workers), l'espace KV `COMPTEUR` et le secret `CLE_API`.
- Régler `ORIGINE`, `MAX_PAR_JOUR` et, si besoin, `MODELE`.
- Ajouter le service à la page Confidentialité : envoi de la question, prestataire, pays, durée. Faire relire.
- Relire trente réponses avant l'ouverture, avec des questions pièges.
- Créer la variable de dépôt `LIMPIDE_ASSISTANT_URL`.

## Contrôles

`npm run tester` vérifie les refus (origine, taille, plafond) et le tri des pages citées, sans appeler l'API.
