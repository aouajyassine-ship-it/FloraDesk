# 🌿 FloraDesk

[![Statut](https://img.shields.io/badge/statut-en_d%C3%A9veloppement-F59E0B?style=flat-square)](#état-du-projet)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](#technologies)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](#technologies)
[![Open-Meteo](https://img.shields.io/badge/Open--Meteo-%C3%A0_venir-lightgrey?style=flat-square)](https://open-meteo.com/)

**FloraDesk** est une application web de gestion de pépinière. À terme, elle permettra de gérer un inventaire de plantes, de suivre les quantités en stock, de calculer la valeur totale du stock et de consulter la météo d'une ville via l'API [Open-Meteo](https://open-meteo.com/).

> [!IMPORTANT]
> Le projet est actuellement au stade de l'initialisation technique. Le socle Vite + Tailwind CSS est en place, mais **aucune fonctionnalité métier n'est encore implémentée**. Les éléments marqués « À venir » décrivent le périmètre prévu par le brief, et non des fonctionnalités disponibles.

## Sommaire

- [Présentation](#présentation)
- [État du projet](#état-du-projet)
- [Technologies](#technologies)
- [Fonctionnalités](#fonctionnalités)
- [Installation et lancement](#installation-et-lancement)
- [Structure du projet](#structure-du-projet)
- [Captures d'écran](#captures-décran)
- [Prochaines étapes](#prochaines-étapes)
- [Ressources](#ressources)
- [Licence](#licence)

## Présentation

FloraDesk vise à centraliser la gestion quotidienne d'une pépinière dans une interface web unique :

- suivre un inventaire de plantes ;
- contrôler les quantités disponibles et identifier les stocks critiques ;
- calculer la valeur totale du stock ;
- consulter la météo d'une ville pour anticiper l'entretien des plantes.

Le dépôt du projet est disponible sur GitHub : [aouajyassine-ship-it/FloraDesk](https://github.com/aouajyassine-ship-it/FloraDesk).

## État du projet

| Élément | État actuel |
| --- | --- |
| Socle Vite | ✅ Initialisé — scripts `dev`, `build` et `preview` disponibles |
| Tailwind CSS | ✅ Installé et connecté au build Vite |
| Interface utilisateur | 🚧 Non développée — le conteneur `#app` est vide |
| Fonctionnalités métier | 🚧 Non implémentées |
| API Open-Meteo | ⏳ Non intégrée |
| Jeu de données `plants.json` | ⏳ Fichier présent mais vide |
| Captures d'écran | ⏳ Aucune disponible |

## Technologies

| Technologie | Version / état | Utilisation |
| --- | --- | --- |
| HTML5 | Utilisé | Structure de la page et point d'entrée de l'application |
| Tailwind CSS | 4.x (`^4.3.5`) | Styles utilitaires, via le plugin officiel Vite |
| JavaScript Vanilla | ES6+ | Logique applicative (à développer) |
| Vite | 8.x (`^8.4.0`) | Serveur de développement et build de production |
| Open-Meteo API | Non intégrée | Widget météo (fonctionnalité prévue) |
| Git & GitHub | Dépôt local initialisé, distant configuré | Versioning du code |

## Fonctionnalités

### Socle technique en place

| Élément | Détail | Statut |
| --- | --- | --- |
| Projet Vite | `package.json` expose les scripts `dev`, `build` et `preview` | ✅ Opérationnel |
| Intégration Tailwind CSS | Plugin `@tailwindcss/vite` dans `vite.config.js` et `@import "tailwindcss"` dans `src/style.css` | ✅ Opérationnel |
| Point d'entrée | `index.html` charge `src/main.js`, qui importe la feuille de styles globale | ✅ En place |
| Configuration Git | Dépôt local initialisé avec un remote GitHub | ✅ Configuré |

### Fonctionnalités métier prévues

Le tableau ci-dessous reprend le périmètre fonctionnel du brief. **Aucune de ces fonctionnalités n'est encore disponible dans l'interface actuelle** : `src/main.js` se contente d'importer `src/style.css`.

| Fonctionnalité | Description attendue | Statut |
| --- | --- | --- |
| Tableau de bord et KPIs | Vue synthétique des indicateurs clés de la pépinière, dont la valeur totale du stock | 🚧 À venir |
| Gestion des plantes (CRUD) | Création, consultation, modification et suppression des plantes | 🚧 À venir |
| Validation des formulaires | Contrôle des champs saisis à l'aide d'expressions régulières (Regex) | 🚧 À venir |
| Détection du stock critique | Signalement des plantes dont la quantité est inférieure ou égale à 5 | 🚧 À venir |
| Recherche | Recherche d'une plante par nom commun ou nom scientifique | 🚧 À venir |
| Filtrage | Filtrage des plantes par catégorie | 🚧 À venir |
| Tri | Tri par nom, par prix ou par quantité | 🚧 À venir |
| Widget météo | Affichage de la météo d'une ville via l'API Open-Meteo | 🚧 À venir |
| Gestion des erreurs et des chargements | États de chargement et messages d'erreur lors des interactions et appels API | 🚧 À venir |

## Installation et lancement

### Prérequis

- [Node.js](https://nodejs.org/) `^20.19.0` ou `>=22.12.0` — exigence de Vite 8 ;
- npm, fourni avec Node.js ;
- Git.

### Cloner et installer le projet

```bash
# 1. Cloner le dépôt
git clone https://github.com/aouajyassine-ship-it/FloraDesk.git

# 2. Se placer dans le dossier du projet
cd FloraDesk

# 3. Installer les dépendances
npm install
```

### Lancer le serveur de développement

```bash
npm run dev
```

Vite affiche l'URL locale dans le terminal. Par défaut : [http://localhost:5173](http://localhost:5173). Ouvrez cette adresse dans un navigateur. Si le port est déjà occupé, Vite sélectionne automatiquement le suivant.

> À ce stade, la page affiche uniquement le conteneur `#app` vide. C'est le comportement attendu tant que l'interface métier n'a pas été développée.

### Construire et prévisualiser la version de production

```bash
# Générer le build dans dist/
npm run build

# Prévisualiser le build localement
npm run preview
```

Le serveur de prévisualisation utilise généralement [http://localhost:4173](http://localhost:4173).

### Scripts disponibles

| Commande | Action |
| --- | --- |
| `npm run dev` | Lance le serveur de développement Vite avec rechargement à chaud |
| `npm run build` | Génère la version de production dans `dist/` |
| `npm run preview` | Sert localement le build de production |

> Aucun script de test, de lint ou de formatage n'est configuré dans `package.json` à ce jour.

## Structure du projet

Arborescence réelle du projet (hors dossiers générés `node_modules/`, `dist/` et `.git/`) :

```text
FloraDesk/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── hero.png
│   │   ├── javascript.svg
│   │   └── vite.svg
│   ├── counter.js
│   ├── main.js
│   └── style.css
├── .gitignore
├── index.html
├── package-lock.json
├── package.json
├── plants.json
├── README.md
└── vite.config.js
```

| Chemin | Rôle actuel |
| --- | --- |
| `index.html` | Coquille HTML de l'application, avec le conteneur `#app` et le chargement de `src/main.js` |
| `src/main.js` | Point d'entrée JavaScript ; importe uniquement `src/style.css` pour l'instant |
| `src/style.css` | Feuille de styles globale important Tailwind CSS |
| `src/counter.js` | Helper de démonstration non importé par l'application actuelle |
| `src/assets/` | Visuels du modèle initial, non référencés par la page actuelle |
| `public/favicon.svg` | Favicon référencé dans `index.html` |
| `public/icons.svg` | Sprite d'icônes non référencé par la page actuelle |
| `plants.json` | Fichier de données présent mais vide, réservé à l'inventaire |
| `vite.config.js` | Configuration Vite avec le plugin Tailwind CSS |
| `package.json` | Dépendances et scripts npm du projet |
| `package-lock.json` | Versions verrouillées des dépendances |
| `.gitignore` | Fichiers et dossiers exclus du versioning |

## Captures d'écran

> 📷 **Aucune capture d'écran n'est disponible pour le moment.** L'interface n'étant pas encore développée, cette section est un emplacement réservé.

Lorsque les captures seront prêtes, créez le dossier `docs/screenshots/`, ajoutez-y les images puis décommentez les lignes ci-dessous.

| Vue | Fichier proposé | Disponibilité |
| --- | --- | --- |
| Tableau de bord | `docs/screenshots/dashboard.png` | À ajouter |
| Gestion des plantes | `docs/screenshots/plantes.png` | À ajouter |
| Widget météo | `docs/screenshots/meteo.png` | À ajouter |

```html
<!-- Décommenter après avoir ajouté les images :
![Tableau de bord FloraDesk](docs/screenshots/dashboard.png)
![Gestion des plantes](docs/screenshots/plantes.png)
![Widget météo](docs/screenshots/meteo.png)
-->
```

## Prochaines étapes

Les prochains travaux, issus du périmètre fonctionnel du brief, sont les suivants :

- construire l'interface et le tableau de bord avec les KPIs ;
- développer le CRUD des plantes et la validation des formulaires avec Regex ;
- ajouter la recherche, le filtrage, le tri et la détection du stock critique ;
- intégrer le widget météo Open-Meteo ;
- mettre en place les états de chargement et la gestion des erreurs ;
- compléter la documentation avec des captures d'écran.

## Ressources

- [Dépôt GitHub FloraDesk](https://github.com/aouajyassine-ship-it/FloraDesk)
- [Documentation officielle de Vite](https://vite.dev/)
- [Documentation officielle de Tailwind CSS](https://tailwindcss.com/)
- [API Open-Meteo](https://open-meteo.com/)

## Licence

Aucune licence n'est encore définie pour ce projet. Aucun fichier `LICENSE` n'est présent dans le dépôt.
