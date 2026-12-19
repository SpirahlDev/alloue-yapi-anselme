# Prompt : tableau de bord local des statistiques du portfolio

À copier tel quel dans une session d'agent de code, lancée à la racine du projet `anselme-alloue`.

---

## Rôle

Tu es un développeur front-end expérimenté. Tu construis un petit tableau de bord web, entièrement local, qui lit les événements de visite de mon portfolio dans Firestore et les affiche de façon claire. L'interface est en français.

## Contexte

Mon portfolio est une application Angular publiée sur GitHub Pages (`https://spirahldev.github.io/alloue-yapi-anselme/`). Il écrit des événements de suivi anonymes dans la collection Firestore `events` du projet Firebase `my-portfolio-d1230`. Le code d'écriture est dans `src/app/core/tracking/`. La notice est dans `docs/suivi-visiteurs.md`. Lis ces deux éléments avant de commencer.

Les règles Firestore actuelles (`firestore.rules`) interdisent toute lecture publique. Le tableau de bord devra donc lire avec une connexion Google, et je donnerai le droit de lecture à mon compte seulement.

## Ce que je veux savoir

1. Combien de visites, et d'où viennent-elles (origine = valeur du paramètre `?src=` du lien partagé, par exemple `scv` ou `lkd`).
2. Combien de personnes ont téléchargé mon CV, et quelle origine convertit le mieux.
3. Ce que fait une visite : quelles sections elle lit, dans quel ordre, combien de temps, si elle clique sur le CV ou sur un contact.
4. Comment ça évolue dans le temps.

## Modèle de données (collection `events`)

Un document par événement :

| Champ | Type | Sens |
| --- | --- | --- |
| `type` | chaîne | `visit`, `section_view`, `cv_download` ou `contact_click` |
| `source` | chaîne | Origine, libre, en minuscules (`scv`, `lkd`, `direct`, un nom de domaine comme `linkedin.com`, `test-local`...) |
| `sessionId` | chaîne | Identifiant aléatoire de la visite, propre à un onglet. Relie les événements d'une même visite |
| `device` | chaîne | `mobile` ou `desktop` |
| `location` | chaîne, facultatif | Pour les clics : `hero`, `profil`, `menu`, `contact` (CV) ou `email`, `phone`, `linkedin`, `github` (contact) |
| `section` | chaîne, facultatif | Pour `section_view` : `accueil`, `propos`, `expriences`, `projets`, `stack-technique`, `formation`, `contact` |
| `ts` | horodatage Firestore | Heure du serveur |

Remarques :
- Une visite normale produit un `visit`, puis des `section_view` (une fois par section), éventuellement des clics.
- La base contient aussi d'anciens documents de test, avec d'autres champs (`consent`, `visitorId`, `isNew`) et parfois sans `sessionId`. Ne casse pas dessus : ignore les champs inconnus et regroupe les événements sans `sessionId` dans « sans visite identifiée ».
- La source `test-local` correspond à mes essais. Prévois un réglage `HIDDEN_SOURCES = ['test-local']` en haut du code et une case « Masquer les sources de test », cochée par défaut.

## Contraintes techniques

- Dossier à créer : `dashboard-stats/` à la racine du projet (hors de `src/` et de `public/`, donc jamais publié). Ne touche à aucun autre fichier du projet.
- Site statique : `index.html`, `styles.css`, `app.js` (modules ES), `config.js`, `README.md`. Pas de framework, pas d'étape de build, pas de `npm`.
- Firebase JS SDK v12, importé en modules ES depuis `https://www.gstatic.com/firebasejs/12.8.0/` (version exacte, jamais `latest`). Modules utiles : `firebase-app`, `firebase-auth`, `firebase-firestore`.
- Graphiques : soit du SVG écrit à la main, soit Chart.js en version exacte épinglée (`chart.js@4.4.7` sur jsDelivr). Pas d'autre dépendance externe, pas de police téléchargée, pas de statistiques tierces.
- Le site est servi en local avec `python3 -m http.server 8080` dans le dossier, puis ouvert sur `http://localhost:8080` (la connexion Google ne marche pas en `file://`). Indique-le dans le README.
- Configuration Firebase (valeurs publiques) à mettre dans `config.js` :

```js
export const firebaseConfig = {
  apiKey: 'AIzaSyDEW_uccZ5EFdbGow1wkyDoGDH9qzStyjY',
  authDomain: 'my-portfolio-d1230.firebaseapp.com',
  projectId: 'my-portfolio-d1230',
  appId: '1:677385160234:web:4ed74410d792f67ea72553',
};
```

- Sécurité : aucune clé d'administration, aucun compte de service, aucun secret dans le dossier. Le tableau de bord lit avec ma connexion Google, rien d'autre.

## Accès aux données

1. Connexion avec `signInWithPopup` et le fournisseur Google. Avant la connexion, la page n'affiche que le bouton « Se connecter avec Google ».
2. Après connexion, affiche mon identifiant (`uid`) dans un bandeau discret, avec un bouton « Copier ».
3. Si la lecture est refusée (`permission-denied`), affiche un message clair en français avec la règle à ajouter, mon `uid` déjà inséré :

```
match /events/{eventId} {
  allow create: if isValidEvent(request.resource.data);
  allow read, delete: if request.auth != null && request.auth.uid == 'MON_UID';
  allow update: if false;
}
```

Précise que cette règle remplace le bloc `match /events/{eventId}` du fichier `firestore.rules` dans la console Firebase (onglet Règles, bouton Publier). Ne modifie pas toi-même `firestore.rules` du projet.
4. Le README explique comment activer le fournisseur Google (console Firebase, Authentication, Sign-in method) et que `localhost` est autorisé par défaut.

## Consommation de quota (important)

Le projet est sur l'offre gratuite (50 000 lectures par jour). Donc :
- Charge les événements d'une période choisie, pas toute la collection : `query(collection(db, 'events'), where('ts', '>=', debut), where('ts', '<=', fin), orderBy('ts', 'desc'), limit(5000))`. Cette requête n'utilise que le champ `ts` et n'a pas besoin d'index composite. Fais tous les autres filtres (source, type, appareil) côté navigateur.
- Si la limite de 5 000 est atteinte, affiche un avertissement : « Période tronquée, réduisez-la ».
- Garde les données en mémoire. Pas de rafraîchissement automatique : un bouton « Actualiser » seulement.
- Affiche en permanence « N documents lus » pour que je voie le coût.
- Pour les totaux de l'en-tête, tu peux utiliser `getCountFromServer`, qui coûte très peu.

## Fonctionnalités

Période : 24 h, 7 jours, 30 jours (par défaut), 90 jours, plage personnalisée. Les heures sont affichées dans le fuseau du navigateur, au format français.

1. **Vue d'ensemble.** Cartes : visites, visites ayant lu au moins une section, téléchargements du CV, taux de téléchargement (visites avec un `cv_download` divisées par les visites), clics de contact. Courbe ou barres par jour : visites et téléchargements du CV.
2. **Par origine.** Tableau trié, cliquable sur les colonnes : origine, visites, visites avec CV, téléchargements, taux, clics de contact, part de mobile. Un graphique en barres des visites par origine.
3. **Parcours.** Pour chaque section, le nombre et le pourcentage de visites (sessions) qui l'ont atteinte, dans l'ordre de la page, avec libellés lisibles (`propos` devient « À propos », `expriences` devient « Expériences », `stack-technique` devient « Stack technique »). Indique aussi la durée médiane d'une visite (dernier `ts` moins premier `ts` d'une session).
4. **Clics.** Téléchargements du CV par emplacement (`hero`, `profil`, `menu`, `contact`) et clics de contact par emplacement (`email`, `phone`, `linkedin`, `github`). Répartition mobile et ordinateur.
5. **Visites (sessions).** Liste des visites, la plus récente d'abord : heure de début, origine, appareil, nombre d'événements, durée, dernière section atteinte, CV oui ou non. Filtres : origine, appareil, avec ou sans CV, recherche par `sessionId`. Un clic dépliant affiche la chronologie exacte de la visite, événement par événement, avec le temps écoulé depuis le début (`+0 s`, `+12 s`, `+1 min 03 s`) et un libellé clair (« Section Projets », « Clic CV (hero) », « Clic contact (email) »).
6. **Maintenance (facultative, sur un onglet à part).** Supprimer des événements : par origine, ou plus anciens qu'une date. Montre d'abord le nombre de documents concernés, demande de taper `SUPPRIMER` pour confirmer, supprime par lots de 500 avec une barre de progression. Désactive cette fonction tant que la règle `delete` n'est pas active, et précise que c'est irréversible.

## Interface

- Responsive, lisible sur ordinateur et téléphone. HTML sémantique, navigation au clavier, contrastes d'au moins 4,5:1.
- Aucun emoji, aucun tiret cadratin (tiret long) dans les textes affichés ou les commentaires.
- Style cohérent avec la charte du portfolio : fond blanc `#ffffff`, zones secondaires `#efeee4`, texte `#171c16`, texte secondaire `#525a4c`, vert forêt `#202c1d`, filets `#dadccf`, accent citron `#ddfb75` utilisé seulement comme aplat derrière un texte foncé, jamais comme couleur de texte sur fond clair. Rayons de 8 px et 12 px, pas d'ombre. Police système (`system-ui`), aucun téléchargement.
- Pour les graphiques, utilise le vert forêt et des nuances, avec des étiquettes et pas seulement des couleurs pour distinguer les séries.
- États vides, chargement et erreurs expliqués en français.

## Mode démonstration

Ajoute un mode `?demo=1` qui génère en mémoire environ 300 visites crédibles (origines `scv`, `lkd`, `direct`, `linkedin.com`, `test-local`, répartition mobile et ordinateur, parcours variés, quelques téléchargements du CV, horodatages répartis sur 60 jours). Ce mode ne se connecte pas à Firebase. Il sert à développer et tester l'interface sans toucher à la base.

## Livrables et vérification

1. Les fichiers du dossier `dashboard-stats/`.
2. Un `README.md` en français : lancer le site, activer la connexion Google, trouver son `uid`, ajouter la règle de lecture, utiliser `?demo=1`.
3. Teste avec le mode démonstration dans un navigateur : chaque vue s'affiche, les filtres fonctionnent, la liste des visites se déplie, les chiffres de l'en-tête correspondent aux tableaux. Vérifie aussi la mise en page sur une largeur de 375 px.
4. À la fin, donne un résumé : ce qui a été testé, ce qui ne l'a pas été (en particulier la lecture réelle de Firestore, que tu ne peux pas vérifier sans ma connexion), et les limites connues.

## Ce que tu ne fais pas

- Tu ne modifies rien hors de `dashboard-stats/`.
- Tu n'ajoutes ni backend, ni compte de service, ni clé secrète.
- Tu ne publies et ne déploies rien.
- Tu ne lances aucune suppression sur la vraie base.
