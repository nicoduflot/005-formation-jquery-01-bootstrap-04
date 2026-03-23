//$( document ).ready(function(){
$(function () {
    console.log('début du script après chargement');
    /* Repéere le clic sur un bouton */
    $("#welcomeButton").on("click", function () {
        alert('Bienvenue !')
    });

    $("#info").on("click", function(){
        /* Gérer l'affichage ou non d'un élément dans le DOM */
        $("#last-info").toggle();
    });

    /* Surveiller un événement sur une collection d'éléments */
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

    async function charger(target) {
        /* contrairement à fetch(), $.get() renvoi par défaut la réponse au format JSO, soit un tableau, soit un seul objet */
        let data = await $.get("https://jsonplaceholder.typicode.com/posts");
        /* vérifier si la réponse renvoi un article seul ou un itérable */
        if(!data.hasOwnProperty('length')){
            data = [data];
        }
        /* qu'il n'y ait qu'un seul article ou plusieur, le fait d'avoir toujours un tableau permet le parcourt avec un .map() quelque soit le résultat */
        data.map(function(article){
            createArticle(article, '#articles')
        });
    }

    function createArticle(element, target){
        /* Création d'un article et des éléments le composant */
        const article = $('<article></article>');
        const header = $('<header></header>');
        const h2 = $('<h2></h2>');
        const content = $('<p></p>');
        const linkUserPosts = $('<a></a>');
        const linkUser = $('<a></a>');
        article.addClass('border');
        h2.text(element.title);
        content.text(element.body);
        linkUserPosts.attr('data-userId', element.userId);
        linkUserPosts.attr('data-target', target);
        linkUserPosts.attr('href', '#');
        linkUserPosts.text('Même auteur');
        linkUser.attr('data-userId', element.userId);
        linkUser.attr('data-target', target);
        linkUser.attr('href', '#');
        linkUser.text('Voir l\'auteur');
        /* Afficher les articles du même auteur */
        linkUserPosts.on('click', function(event){
            event.preventDefault();
            event.stopPropagation();
            usersPosts(element.userId, target);
        });
        /* Afficher les information de l'auteur */
        linkUser.on('click', function(event){
            event.preventDefault();
            event.stopPropagation();
            getUser(element.userId, target);
        });
        /* Toggle de la classe zoom */
        article.on('click', function(event){
            event.preventDefault();
            $(this).toggleClass('zoom');
        });
        article.append(header);
        header.append(h2);
        article.append(content);
        article.append(linkUserPosts);
        article.append($('<br>'));
        article.append(linkUser);
        $("#articles").append(article);
    }

    /* Appel ajax pour générer les articles */
    $("#loadArticles").on("click", function(){
        $('#articles').empty();
        charger('#articles');
    });

    async function usersPosts(userId, target) {
        $(target).empty();
        const data = await $.get(`https://jsonplaceholder.typicode.com/posts/?userId=${userId}`);
        if(!data.hasOwnProperty('length')){
            data = [data];
        }
        data.forEach(article => {
            createArticle(article, target);
        });
    }

    async function getUser(userId, target){
        $(target).empty();
        const user = await $.get(`https://jsonplaceholder.typicode.com/users/${userId}`);
        createUser(user, target);
    }

    function createUser(user, target){
        const article = $('<article></article>');
        article.addClass('border');
        for(const key in user){
            const p = $('<p></p>');
            if('object' !== typeof user[key]){

                p.html(`<b>${key} : </b> ${user[key]}`);
                article.append(p);
            }
        }
        $(target).append(article);
    }

});