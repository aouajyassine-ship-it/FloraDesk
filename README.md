# FloraDesk

Application web de gestion de pépinière : catalogue de plantes, suivi des stocks et consultation météo.

## Description du projet

**FloraDesk** est une application front-end qui centralise la gestion quotidienne d'une pépinière. Elle permet de consulter un catalogue de plantes, de suivre les quantités disponibles et la valeur du stock, d'ajouter, modifier ou supprimer des plantes, et de consulter les conditions météo d'une ville afin d'adapter l'arrosage.

L'application fonctionne entièrement dans le navigateur, sans backend. Le catalogue initial est chargé depuis `public/plants.json`.

## Sommaire

- [Fonctionnalités](#fonctionnalités)
- [Technologies utilisées](#technologies-utilisées)
- [Installation](#installation)
- [Lancement du projet](#lancement-du-projet)
- [Structure du projet](#structure-du-projet)
- [Utilisation](#utilisation)
- [API météo](#api-météo)
- [Limites actuelles](#limites-actuelles)
- [Auteur](#auteur)

## Fonctionnalités

### Tableau de bord

- Affichage du nombre de références végétales.
- Calcul de la quantité totale disponible.
- Calcul de la valeur totale du stock à partir des quantités et des prix unitaires, en dirhams (DH).
- Mise à jour automatique des indicateurs après un ajout, une modification ou une suppression.

### Catalogue

- Affichage des plantes sous forme de fiches avec image, nom, nom scientifique, catégorie, exposition, quantité et prix.
- Ajout d'une plante via une fenêtre modale.
- Modification d'une plante existante avec le même formulaire.
- Suppression d'une plante après confirmation.
- Validation des champs du formulaire : nom et nom scientifique composés de lettres et d'espaces, catégorie et exposition obligatoires, quantité entière, prix supérieur à 0.
- Signalement « Stock critique » pour les plantes dont la quantité est inférieure ou égale à 5.
- Messages de confirmation après un ajout ou une modification.

### Recherche, filtrage et tri

- Recherche d'une plante par son nom.
- Filtrage par catégorie : Intérieur, Aromatique, Arbre fruitier, Succulente ou Fleur.
- Tri par nom (A à Z ou Z à A), par prix (croissant ou décroissant) ou par quantité en stock (croissante ou décroissante).
- Affichage d'un état vide lorsqu'aucune plante ne correspond à la recherche.

### Météo

- Recherche d'une ville par son nom.
- Affichage de la température actuelle, de la vitesse du vent et des précipitations.
- Conseil d'arrosage adapté aux précipitations : réduction de l'arrosage en cas de pluie, sinon arrosage recommandé selon les besoins des plantes.
- Bouton en état de chargement pendant la requête et message d'erreur en cas de ville introuvable ou d'échec de chargement.

## Technologies utilisées

| Technologie | Utilisation dans le projet |
| --- | --- |
| HTML5 | Structure de l'interface et de la fenêtre modale dans `index.html` |
| CSS et Tailwind CSS 4 (`^4.3.5`) | Mise en forme de l'interface avec les classes utilitaires, le plugin `@tailwindcss/vite` et l'import dans `src/style.css` |
| JavaScript Vanilla (modules ES) | Logique de l'application dans `src/main.js` : catalogue, formulaires, filtres, tri et météo |
| Vite 8 (`^8.4.0`) | Serveur de développement, build et prévisualisation |
| API Open-Meteo | Géocodage des villes et récupération des conditions météo actuelles, sans clé API |

## Installation

### Prérequis

- Node.js `^20.19.0` ou `>=22.12.0`, version requise par Vite 8.
- npm, fourni avec Node.js.

### Installer les dépendances

Depuis la racine du projet :

```bash
npm install
```

## Lancement du projet

Démarrer le serveur de développement :

```bash
npm run dev
```

Vite affiche l'adresse locale dans le terminal. Par défaut : [http://localhost:5173](http://localhost:5173). Si le port est déjà utilisé, Vite sélectionne automatiquement le suivant.

### Autres scripts

| Commande | Action |
| --- | --- |
| `npm run build` | Génère la version de production dans `dist/` |
| `npm run preview` | Prévisualise localement le build de production |

## Structure du projet

```text
FloraDesk/
├── public/
│   ├── images/              # Images des plantes et visuel principal
│   └── plants.json          # Catalogue initial (12 plantes)
├── src/
│   ├── assets/              # Ressources graphiques non référencées par l'interface
│   ├── counter.js           # Utilitaire de démonstration non importé
│   ├── main.js              # Logique de l'application
│   └── style.css            # Import de Tailwind CSS
├── .gitignore
├── index.html               # Structure de l'interface et fenêtre modale
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js           # Configuration de Vite et de Tailwind CSS
```

Les dossiers `node_modules/` et `dist/` sont générés localement et ignorés par Git.

## Utilisation

1. **Consulter les indicateurs** : la section « Les chiffres de votre pépinière » affiche le nombre de références, la quantité totale et la valeur du stock.
2. **Explorer la collection** : la section « La collection » présente les fiches des plantes. La recherche, le filtre par catégorie et le classement permettent d'affiner la liste.
3. **Ajouter une plante** : cliquer sur « + Ajouter une plante », remplir le formulaire, puis cliquer sur « Enregistrer la plante ». Les champs sont validés avant l'ajout.
4. **Modifier ou supprimer une plante** : utiliser le bouton « Modifier » d'une fiche pour rouvrir le formulaire, ou le bouton « supprimer » puis confirmer la suppression.
5. **Consulter la météo** : saisir une ville dans la section « Le climat du jour » et cliquer sur « Vérifier ». La température, le vent, les précipitations et un conseil d'arrosage s'affichent.

> **Données non persistées :** les ajouts, modifications et suppressions sont conservés uniquement en mémoire pendant la session. Un rechargement de la page réinitialise le catalogue à partir de `public/plants.json`. Aucun backend ni stockage local n'est utilisé.

## API météo

Le module météo repose sur deux services publics d'[Open-Meteo](https://open-meteo.com/), appelés directement depuis `src/main.js` :

1. **Géocodage** : `https://geocoding-api.open-meteo.com/v1/search` convertit le nom de ville saisi en latitude et longitude. La recherche est effectuée en français et le premier résultat est utilisé.
2. **Prévisions** : `https://api.open-meteo.com/v1/forecast` récupère les conditions actuelles aux coordonnées obtenues : température (`temperature_2m`), vitesse du vent (`wind_speed_10m`) et précipitations (`precipitation`), avec le fuseau horaire automatique.

L'interface affiche la température, le vent et les précipitations. Un conseil d'arrosage est généré selon les précipitations : s'il pleut, l'arrosage est à réduire ; sinon, il est recommandé d'arroser selon les besoins des plantes. Aucune clé API n'est nécessaire.

## Limites actuelles

- Les données ne sont pas persistées : le catalogue revient à son état initial après un rechargement de la page.
- L'application ne dispose ni de backend, ni de base de données, ni de système d'authentification.
- Aucun script de test ou de lint n'est configuré dans `package.json`.
- `src/counter.js` et les fichiers de `src/assets/` ne sont pas utilisés par l'application.

## Auteur

**Yassine Aouaj**
