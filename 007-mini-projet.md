# Mini-projet : “Portail d’actualités d’une association”

Un petit site qui :

* affiche des articles
* charge des données dynamiquement
* utilise une interface Bootstrap

Stack du projet :

* HTML
* CSS / Bootstrap
* JavaScript
* jQuery
* API JSON

## Fil rouge global

Contexte :

>Une association possède un site lancé il y a quelques années.
>Le site fonctionne mais doit être amélioré et maintenu.

Mission des stagiaires :

>Comprendre le code existant et ajouter des fonctionnalités.

## JOUR 1
Comprendre et manipuler le DOM
Situation

La page d’accueil affiche une structure HTML simple :
```html
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mon asso - Accueil</title>
    <link rel="stylesheet" href="./css/index.css" />
    <script src="./js/index.js" defer></script>
</head>
<body>
    <header>
        <div class="conteneur">
            <h1>Mon Asso</h1>
        </div>
    </header>
    <nav>
        <div class="conteneur">
            <ul role="navigation" class="navigation">
                <li><a href="./index.html" title="lien vers l'accueil">Accueil</a></li>
                <li><a href="./index-jq.html" title="lien vers l'accueil JQuery">Accueil JQ</a></li>
            </ul>
        </div>
    </nav>
    <aside class="conteneur">
        <div id="last-info" class="hidden">
            <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem repudiandae atque voluptatem reiciendis quod! Rem error animi, corrupti laudantium officia, ipsa suscipit nobis maiores eius aperiam dolor et molestiae architecto!
            </p>
            <p>
                <button id="close-info" class="btn btn-neutre">Fermer</button>
            </p>
        </div>
    </aside>
    <main class="conteneur">
        <h2>Actualités de l'association</h2>
        <p>
            <button role="button" class="btn btn-info" id="welcomeButton">Bienvenue</button>
        </p>
        <p>
            <button role="button" class="btn btn-info" id="info">Afficher informations</button>
        </p>
        <p>
            <button role="button" id="loadArticles" class="btn btn-ok">Charger les articles</button>
        </p>
        <section id="articles" class="catalog">
        </section>
    </main>
    <footer>
        <div class="conteneur">
            &copy; DAWAN 2026  
        </div>
    </footer>
</body>
</html>
```

Et un CSS simple :
```css
:root{
    font-family: Arial, Helvetica, sans-serif;
    font-size: 1.2rem;
    line-height: 1.5rem;
    --bg-color-main: white;
    --nav-link: rgb(25, 88, 147);
    --info-bg-color: rgb(179, 208, 241);
    --info-bg-color-active: rgb(113, 152, 196);
    --info-color: white;
    --info-border-color: rgb(98, 146, 202);
    --info-border-color-active: rgb(58, 87, 121);
    --ok-bg-color: rgb(114, 203, 114);
    --ok-bg-color-active: rgb(22, 198, 22);
    --ok-color: white;
    --ok-border-color: rgb(31, 192, 31);
    --ok-border-color-active: rgb(25, 155, 25);
    --neutre-bg-color: rgb(203, 203, 203);
    --neutre-bg-color-active: rgb(114, 114, 114);
    --neutre-color: white;
    --neutre-border-color: rgb(114, 114, 114);
    --neutre-border-color-active: #333;
}

*, *::before, *::after{
    box-sizing: border-box;
}

body{
    margin: 0;
}

.btn{
    padding: 0.2rem 0.5rem;
    border-radius: 0.2rem;
    border-style: solid;
    border-color: transparent;
    background-color: transparent;
}

.btn-info{
    background-color: var(--info-bg-color);
    border-color: var(--info-border-color);
}

.btn-info:hover,
.btn-info:focus,
.btn-info:focus-visible{
    outline: 0;
    background-color: var(--info-bg-color-active);
    color: var(--info-color);
    border-color: var(--info-border-color-active);
}

.btn-ok{
    background-color: var(--ok-bg-color);
    border-color: var(--ok-border-color);
}

.btn-ok:hover,
.btn-ok:focus,
.btn-ok:focus-visible{
    outline: 0;
    background-color: var(--neutre-bg-color-active);
    color: var(--neutre-color);
    border-color: var(--neutre-border-color-active);
}

.btn-neutre{
    background-color: var(--neutre-bg-color);
    border-color: var(--neutre-border-color);
}

.btn-neutre:hover,
.btn-neutre:focus,
.btn-neutre:focus-visible{
    outline: 0;
    background-color: var(--neutre-bg-color-active);
    color: var(--neutre-color);
    border-color: var(--neutre-border-color-active);
}

.conteneur{
    width: 100%;
    padding-left: 0.5rem;
    padding-right: 0.5rem;
    margin-left: auto;
    margin-right: auto;
}

ul.navigation{
    list-style-type: none;
    padding: 0;
}

ul.navigation a{
    color: var(--nav-link);
    text-decoration: none;
    display: block;
    padding-left: 0.5rem;
    padding-right: 0.5rem;
}

ul.navigation a:hover,
ul.navigation a:focus, 
ul.navigation a:focus-visible{
    outline: 0;
    background-color: var(--nav-link);
    color: var(--bg-color-main);
}

.hidden{
    display: none;
}

.border{
    border: 1px solid black;
}


.catalog > *{
    max-width: 100%;
    margin-top: 0.5rem;
    margin-bottom: 0.5rem;
    padding: 0.5rem;
    border-radius: 0.2rem;
}

.catalog article:hover{
    box-shadow: 1px 1px 2px #333;
}

.catalog .highlight{
    transform: scale(1.1);
}

.zoom{
    transform: scale(1.1);
}

.catalog article{
    background-color: white;
}

@media screen AND (min-width: 600px) {
    .conteneur{
        width: 90%;
    }
    
    .navigation{
        display: flex;
        flex-wrap: wrap;
    }
    
    .catalog{
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
    }

    .catalog > *{
        max-width: calc( 50% - 0.5rem);
    }
}

@media screen AND (min-width: 1000px) {
    .conteneur{
        width: 80%;
    }

    .catalog > *{
        max-width: calc( (100% / 3) - 0.5rem);
    }
}
```

**Objectif :**

Ajouter des interactions JavaScript modernes.

### Fonctionnalités à créer

#### Interaction 1

Afficher un message au clic :
```
Bouton "Bienvenue"
→ affiche une notification
```

>Utilisation d'un alert

#### Interaction 2

Afficher / masquer une zone :
```
Bouton "Afficher informations"
→ toggle d’un bloc
```

>toggle de la class hidden sur l'élément d'information

#### Interaction 3
Charger des données et les afficher :
```
Charger les articles depuis https://jsonplaceholder.typicode.com/posts
```

>les stagiares utiliseront le modèle simple suivante pour créer les éléments dynamiquement et les afficher dans la section

```html
<article class="border">
    <header>
        <h2>Titre</h2>
    </header>
    <p>
        corps
    </p>
</article>
```

#### Interaction 4

Manipuler dynamiquement des classes :
```
Mettre en évidence un article
```

>Au clic sur un article, ajouter la classe zoom

### Notions utilisées

* querySelector
* addEventListener
* classList
* dataset
* manipulation DOM

**Résultat du jour 1**

Les stagiaires doivent savoir :

* manipuler le DOM
* créer des interactions simples
* modifier dynamiquement la page

## JOUR 2
Réécrire les interactions avec jQuery

Le projet du client utilise déjà jQuery.

Objectif :

>comprendre et réécrire les interactions avec jQuery.

**Situation**

Les interactions du jour 1 doivent être intégrées dans un projet legacy.

Fonctionnalités à créer
Interaction 1

**Afficher un message :**
```js
$("#welcomeButton").on("click", function () {
    alert('Bienvenue !')
});
```
**Interaction 2**

Afficher / masquer une zone :
```js
$("#info").on("click", function(){
    $("#last-info").toggle();
});
```
**Interaction 3**

Mettre en évidence un article :

```js
$("#articles article").addClass('zoom');
```
**Interaction 4**

Liste dynamique d’articles

Créer une liste d’articles HTML puis :
```js
$("#articles article").on("click", function(){
    /*
    //en utilisant hasClass pour vérifier la présence de la classe "zoom"
    if($(this).hasClass('zoom')){
        $(this).removeClass('zoom');
    }else{
        $(this).addClass('zoom');
    }
    */
    /* en utilisant toggleClass('zoom') <=> this.classList.toggle('zoom'); */
    $(this).toggleClass('zoom');
});
```
**Notions utilisées**

* sélecteurs jQuery
* manipulation DOM
* addClass / removeClass
* événements .on()
* délégation d’événement

**Résultat du jour 2**

Les stagiaires savent :

* lire du code jQuery
* manipuler des éléments avec jQuery
* créer des interactions dynamiques

## JOUR 3
Charger les articles via API

Objectif :

>récupérer les données des articles depuis une API.

Situation

Les articles ne sont plus statiques.

Ils doivent être chargés dynamiquement.

**API utilisée**

Exemple :
```
https://jsonplaceholder.typicode.com/posts
```
**Fonctionnalité 1**

Bouton :
```
Charger les articles
```
Code jQuery :
```js
$.get("https://jsonplaceholder.typicode.com/posts", function(data){

});
```

Afficher :

* titre
* contenu

**Fonctionnalité 2**

Cliquer sur un article :
```
Afficher / masquer le contenu
```
**Fonctionnalité 3**

Comparer avec fetch :

Refaire le chargement avec JS natif.

**Notions utilisées**

* Ajax jQuery
* JSON
* fetch
* création DOM dynamique

**Résultat du jour 3**

Le site peut :

* charger des articles
* afficher dynamiquement du contenu

## JOUR 4

### Interface avec Bootstrap

Le site doit maintenant être amélioré visuellement.

On introduit Bootstrap.

**Situation**

Le site doit avoir :

* une navigation
* un menu mobile
* des modales

**Fonctionnalité 1**

Navbar Bootstrap

**Fonctionnalité 2**

Modal Bootstrap :

Afficher le contenu complet d’un article.

**Fonctionnalité 3**

Collapse :

Afficher / masquer les détails d’un article.

**Fonctionnalité 4**

Dropdown :

Filtrer les articles par catégorie.

**Notions utilisées**

* classes Bootstrap
* attributs ```data-*```
* composants interactifs

**Résultat du jour 4**

Le site possède :

* une interface responsive
* des interactions Bootstrap

## JOUR 5
Accessibilité des interactions

Objectif :

>rendre les interactions accessibles.

**Situation**

Le site fonctionne mais :

* certaines interactions ne sont pas accessibles
* les lecteurs d’écran ne comprennent pas l’état des menus

**Fonctionnalité 1**

Menu accessible

Ajouter :
```
aria-expanded
```
**Fonctionnalité 2**

Gestion du focus dans une modal.

**Fonctionnalité 3**

Navigation clavier.

**Fonctionnalité 4**

Synchroniser DOM visuel et DOM accessible.

Notions utilisées

* ARIA
* aria-expanded
* aria-hidden
* focus
* navigation clavier

## Résultat final du mini projet

Les stagiaires auront construit un site qui :

* charge des données
* utilise jQuery
* utilise Bootstrap
* possède des interactions dynamiques
* respecte des bases d’accessibilité