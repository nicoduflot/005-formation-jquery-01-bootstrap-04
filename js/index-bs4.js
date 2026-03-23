$(function () {
    console.log('début du script après chargement');
    /* Repéere le clic sur un bouton */
    $("#welcomeButton").on("click", function () {
        alert('Bienvenue !')
    });

    $("#info").on("click", function(){
        /* Gérer l'affichage ou non d'un élément dans le DOM */
            $("#last-info").toggleClass('show');
            $("#last-info").toggleClass('d-none');
    });

    async function charger(target) {
        /* contrairement à fetch(), $.get() renvoi par défaut la réponse au format JSO, soit un tableau, soit un seul objet */
        $("#loader").removeClass("d-none");
        let data = await $.get("https://jsonplaceholder.typicode.com/posts");
        /* vérifier si la réponse renvoi un article seul ou un itérable */
        if(!data.hasOwnProperty('length')){
            data = [data];
        }
        $("#loader").addClass("d-none");
        /* qu'il n'y ait qu'un seul article ou plusieur, le fait d'avoir toujours un tableau permet le parcourt avec un .map() quelque soit le résultat */
        data.map(function(article){
            createArticle(article, target);
        });
    }

    function createArticle(element, target){
        /* Création d'un article et des éléments le composant */
        const article = $('<article></article>');
        article.addClass('col-md-6 col-lg-4 col-xl-3 my-2')
        const divCard = $('<div></div>');
        divCard.addClass('card');
        const divContent = $('<div></div>');
        divContent.addClass('card-body');
        const header = $('<header></header>');
        const h2 = $('<h2></h2>');
        h2.addClass('card-title');
        const content = $('<p></p>');
        const footer = $('<footer></footer>');
        footer.addClass('card-footer');
        const linkUserPosts = $('<a></a>');
        const linkUser = $('<a></a>');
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
            $(this).toggleClass('zoom');
        });
        article.append(divCard);
        divCard.append(divContent);
        divContent.append(header);
        header.append(h2);
        divContent.append(content);
        footer.append(linkUserPosts);
        footer.append($('<br>'));
        footer.append(linkUser);
        divCard.append(footer);
        $("#articles").append(article);
    }

    /* Appel ajax pour générer les articles */
    $("#loadArticles").on("click", function(){
        $('#articles').empty();
        charger('#articles');
    });

    async function usersPosts(userId, target) {
        $(target).empty();
        $("#loader").removeClass("d-none");
        const data = await $.get(`https://jsonplaceholder.typicode.com/posts/?userId=${userId}`);
        if(!data.hasOwnProperty('length')){
            data = [data];
        }
        $("#loader").addClass("d-none");
        data.forEach(article => {
            createArticle(article, target);
        });
    }

    async function getUser(userId, target){
        $(target).empty();
        $("#loader").removeClass("d-none");
        const user = await $.get(`https://jsonplaceholder.typicode.com/users/${userId}`);
        $("#loader").addClass("d-none");
        createUser(user, target);
    }

    function createUser(user, target){
        const article = $('<article></article>');
        article.addClass('col-md-6 col-lg-4 my-2');
        const divCard = $('<div></div>');
        divCard.addClass('card');
        const divContent = $('<div></div>');
        divContent.addClass('card-body');
        for(const key in user){
            const p = $('<p></p>');
            if('object' !== typeof user[key]){

                p.html(`<b>${key} : </b> ${user[key]}`);
                divContent.append(p);
            }
        }
        article.append(divCard);
        divCard.append(divContent);
        $(target).append(article);
    }
});