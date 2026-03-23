# Webmaster Intermédiaire : jQuery, Bootstrap, Accessibilité

> Plan 2026

## MODULE 1 - Contexte & Écosystème

### 1.1 Historique du JavaScript front

* DOM natif (ES5)
* jQuery : pourquoi il a dominé
* Frameworks modernes
* Où en est le marché en 2026

### 1.2 Positionnement professionnel

* Maintenance de legacy
* Migration progressive
* CMS et thèmes historiques

## MODULE 2 - Rappels JavaScript moderne

* ES6+ (let, const, arrow functions)
* querySelector / addEventListener
* fetch()
* Manipulation DOM native

## MODULE 3 - jQuery 2026 (version 4.x)

### 3.1 Installation et inclusion

* CDN
* Bundles
* Compatibilité

### 3.2 Sélecteurs et DOM

* Sélecteurs CSS
* Manipulation
* Classes
* Attributs

### 3.3 Gestion des événements

* on()
* Délégation d’événement
* Différences avec JS natif

### 3.4 Effets et animations

* hide/show
* fade
* slide

### 3.5 Ajax

* $.ajax()
* get / post
* JSON
* Comparaison avec fetch()

## MODULE 4 - Bootstrap et dépendances

### 4.1 Historique

* Bootstrap 3 et 4 → jQuery
* Bootstrap 5 → plus de jQuery

### 4.2 Intégration dans un projet existant

* Fichiers dist
* bundle vs séparé
* ordre de chargement

### 4.3 Interactions utilisateurs

* Collapse
* Modal
* Dropdown
* Quand le JS Bootstrap suffit

## MODULE 5 - Accessibilité et interactions dynamiques

* aria-expanded
* aria-hidden
* Focus management
* Interaction clavier
* Impact des modifications DOM dynamiques

**Cas pratique :**
rendre accessible un menu dynamique codé en jQuery

## Découpage

### JOUR 1 - Contexte & JavaScript moderne

#### Objectif

Comprendre l’évolution du front-end et maîtriser le DOM natif.

#### Matin - Contexte & Écosystème
##### MODULE 1 - Contexte & Écosystème

* Historique du JS front
* DOM ES5
* Pourquoi jQuery a dominé
* Frameworks modernes
* État du marché 2026
* CMS et legacy

**Discussion + analyse de code existant.**

#### Après-midi - JavaScript moderne
##### MODULE 2 - Rappels JavaScript moderne

**TP progressifs :**

* let / const
* arrow functions
* querySelector / querySelectorAll
* addEventListener
* classList
* dataset
* fetch()
* Manipulation DOM native

**Exercice :**
* Créer des interactions dynamiques sans jQuery.

### JOUR 2 - jQuery Fondamentaux
#### Objectif

Maîtriser la syntaxe et la logique jQuery.

#### Matin - Installation & Sélecteurs
##### MODULE 3.1 & 3.2

* CDN
* Versions (3.x vs 4.x rapidement)
* Sélecteurs CSS
* Manipulation DOM
* Classes
* Attributs

**TP :**
* Reproduire les exercices du jour 1 en jQuery.

#### Après-midi - Événements & Effets
##### MODULE 3.3 & 3.4

* on()
* Délégation
* hide/show
* fade/slide
* Animation vs CSS
**Mini comparaison avec JS natif.**

### JOUR 3 - Ajax & Données
#### Objectif

Manipuler des données dynamiques.

#### Matin - Ajax avec jQuery
##### MODULE 3.5

* $.ajax()
* $.get()
* $.post()
* JSON
* Gestion des erreurs

**TP :**
* Consommer une API simulée locale.

#### Après-midi - Comparaison avec fetch()

* Refaire un appel en fetch
* Différences de syntaxe
* Promesses
* async/await

**Exercice :**
Même fonctionnalité en jQuery puis en JS natif.

### JOUR 4 - Bootstrap & Interactions
#### Objectif

Comprendre les dépendances et intégrer Bootstrap correctement.

#### Matin - Historique & dépendances
##### MODULE 4.1 & 4.2

* Bootstrap 3 & 4 → dépendance jQuery
* Bootstrap 5 → Vanilla JS
* Fichiers dist
* bundle vs séparé
* ordre de chargement

**TP :**
* Corriger une erreur liée à un mauvais ordre de scripts.

#### Après-midi - Interactions Bootstrap
##### MODULE 4.3

* Collapse
* Modal
* Dropdown
* Quand le JS Bootstrap suffit
* Quand ajouter du jQuery personnalisé
* **Exercice pratique complet sur une page type.**

### JOUR 5 - Accessibilité & Interactions dynamiques

#### Objectif

Rendre les interactions conformes aux bonnes pratiques d’accessibilité.

#### Matin - Principes essentiels
##### MODULE 5

* aria-expanded
* aria-hidden
* Focus management
* Interaction clavier
* Impact des modifications DOM dynamiques
* Exemples concrets.
* Début d’après-midi - Cas pratique guidé
* Rendre accessible un menu dynamique codé en jQuery.
* Ajout des attributs ARIA
* Gestion du focus
* Test clavier