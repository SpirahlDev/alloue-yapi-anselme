# Suivi des visiteurs

Le site compte les visites, les clics sur le CV et sur les liens de contact, par origine du visiteur. Les données sont écrites dans la collection Firestore `events`. Le suivi reste désactivé tant que la configuration ci-dessous n'est pas renseignée.

## Mise en place

1. Créer un projet sur la console Firebase, puis y ajouter une application Web.
2. Copier la configuration Web (`apiKey`, `authDomain`, `projectId`, `appId`) dans `src/environments/environment.prod.ts`, sous `tracking.firebase`. Ces valeurs sont publiques par conception : la sécurité repose sur les règles Firestore et sur App Check.
3. Activer Firestore (mode production), puis publier les règles du fichier `firestore.rules` :
   `firebase deploy --only firestore:rules`
4. Activer App Check avec le fournisseur reCAPTCHA v3, copier la clé du site dans `tracking.appCheckSiteKey`, puis activer l'application stricte (« Enforce ») pour Firestore.
5. Passer `tracking.enabled` à `true` dans `environment.prod.ts`.
6. Dans la console Firebase, ajouter `spirahldev.github.io` aux domaines autorisés.

Pour tester en local, renseigner aussi `environment.ts` et passer `tracking.enabledInDev` à `true`. Les événements s'affichent alors dans la console du navigateur.

## Origine du visiteur

Partager un lien avec un paramètre `src` : `https://spirahldev.github.io/alloue-yapi-anselme/?src=scv`. Les paramètres `ref` et `utm_source` sont aussi lus. Sans paramètre, l'origine est le site de provenance (par exemple `linkedin.com`), sinon `direct`. La valeur est mise en minuscules, limitée à 40 caractères, et ne garde que les lettres, chiffres, points, tirets et soulignés.

## Événements

| Champ | Sens |
| --- | --- |
| `type` | `visit`, `section_view`, `cv_download` ou `contact_click` |
| `source` | Origine du visiteur |
| `sessionId` | Identifiant aléatoire de la visite en cours, propre à l'onglet |
| `device` | `mobile` ou `desktop` |
| `location` | Où se trouvait le clic (`hero`, `profil`, `menu`, `contact`, `email`, `phone`, `linkedin`, `github`) |
| `section` | Section affichée (pour `section_view`) |
| `ts` | Horodatage du serveur |

## Vie privée

- Aucun bandeau : le suivi est anonyme et limité à la visite en cours.
- `sessionId` est gardé dans le `sessionStorage` de l'onglet et disparaît à sa fermeture. Rien n'est conservé d'une visite à l'autre, aucun identifiant persistant, aucune adresse IP, aucune empreinte de navigateur.
- Les signaux « Ne pas me suivre » et Global Privacy Control désactivent le suivi.
- Les robots et navigateurs automatisés sont ignorés.
- Le pied de page indique que les visites sont comptées de façon anonyme.

## Lire les chiffres

Dans la console Firestore, filtrer la collection `events`. Pour compter, utiliser l'agrégation `count()` d'une requête, par exemple les documents où `type == cv_download` et `source == scv`.

- visites : documents `visit` ;
- ce qu'a fait une visite : tous les documents qui ont le même `sessionId`, triés par `ts` ;
- une visite qui a téléchargé le CV : un `sessionId` présent à la fois dans un `visit` et dans un `cv_download`.

Pour un tableau de bord plus confortable, voir `docs/prompt-tableau-de-bord.md`.

## Supprimer des événements

Le site n'a pas le droit de supprimer : les règles l'interdisent. Les suppressions se font avec le compte administrateur, dans la console Firestore (menu à trois points de la collection, « Supprimer la collection ») ou en ligne de commande :
`firebase firestore:delete events -r --project my-portfolio-d1230`
