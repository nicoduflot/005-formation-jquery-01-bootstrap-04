window.addEventListener('DOMContentLoaded', function () {

    /* bonjour */
    document.getElementById('welcomeButton').addEventListener('click', function () {
        alert('Bienvenue !')
    });

    function afficheInfo() {
        document.getElementById('last-info').classList.toggle('hidden');
    }

    document.getElementById('info').addEventListener('click', () => afficheInfo());

    document.getElementById('close-info').addEventListener('click', () => afficheInfo());

    async function getUser(userId, target){
        const reponse = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
        const user = await reponse.json();
        createUser(user, target);
    }

    function erase_childs(node) {
        if (node.childNodes) {
            let childs = node.childNodes;
            while (childs.length > 0) {
                node.removeChild(node.lastChild);
            }
        }
    }

    async function charger(target) {
        erase_childs(document.getElementById(target));
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data = await response.json();
        data.forEach(article => {
            createArticle(article, target);
        });
    }

    function createArticle(element, target) {
        const article = document.createElement('article');
        const header = document.createElement('header');
        const h2 = document.createElement('h2');
        const content = document.createElement('p');
        const linkUserPosts = document.createElement('a');
        const linkUser = document.createElement('a');
        article.classList.add('border');
        h2.append(document.createTextNode(element.title));
        header.append(h2);
        article.append(header);
        content.append(document.createTextNode(element.body));
        article.append(content);
        linkUserPosts.setAttribute('data-userId', element.userId);
        linkUserPosts.setAttribute('data-target', target);
        linkUserPosts.setAttribute('href', '#');
        linkUserPosts.append(document.createTextNode('Même auteur'));
        
        linkUserPosts.addEventListener('click', function (event) {
            event.preventDefault();
            event.stopPropagation();
            usersPosts(element.userId, target);
        });
        article.append(linkUserPosts);
        article.append(document.createElement('br'));
        linkUser.setAttribute('data-userId', element.userId);
        linkUser.setAttribute('data-target', target);
        linkUser.setAttribute('href', '#');
        linkUser.append(document.createTextNode('Voir l\'auteur'));

        linkUser.addEventListener('click', function (event) {
            event.preventDefault();
            event.stopPropagation();
            getUser(element.userId, target);
        });
        article.append(linkUser);
        
        article.addEventListener('click', function(event){
            event.stopPropagation();
            this.classList.toggle('zoom');
        });
    
        document.getElementById(target).append(article);
    }
    
    document.getElementById('loadArticles').addEventListener('click', () => charger('articles'));

    /*charger();*/

    async function usersPosts(userId, target) {
        erase_childs(document.getElementById(target));
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/?userId=${userId}`);
        const data = await response.json();
        data.forEach(article => {
            createArticle(article, target);
        });
    }

    function createUser(user, target){
        erase_childs(document.getElementById(target));
        const article = document.createElement('article');
        article.classList.add('border');
        for(const key in user){
            const p = document.createElement('p');
            if('object' !== typeof user[key]){

                p.innerHTML = `<b>${key} : </b> ${user[key]}`;
                article.append(p);
            }
        }
        document.getElementById(target).append(article);
    }
    
});