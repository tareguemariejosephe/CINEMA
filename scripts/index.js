const Films=[
    {titre: "ZOOTOPIE 2", 
     years:"2025",
     poster:"https://fr.web.img2.acsta.net/c_640_360/img/73/59/7359eb5e8f1efb707304352d7066728b.jpg",
     resumé: "Judy Hopps et Nick Wilde enquêtent sur une nouvelle affaire dans la métropole de Zootopia, où des animaux de toutes espèces doivent collaborer pour résoudre un mystère qui menace la ville...",
     lien: "movie.html"},

    {titre: "F1", 
     years: "2025",
     poster:"https://gagadget.com/media/post_big/Apple_TV_F1_movie_poster.jpg.jpg",
     resumé: "Sonny Hayes, légende des circuits, accepte d'aider une écurie de Formule 1 en difficulté et son jeune pilote prodige...",
     lien: "movie.html"},

    {titre: "AVATAR: de feu et de cendres", 
     years:"2025",
     poster:"https://www.disneyphile.fr/wp-content/uploads/2025/12/avatar-3-premiers-avis-960x540.webp",
     resumé: "Jake Sully et Neytiri protègent leur famille sur Pandora face à de nouvelles menaces humaines et découvrent les secrets des océans de leur planète, dans une aventure spectaculaire et pleine d’émotions...",
     lien: "movie.html"},

    {titre: "REBEL RIDGE", 
     years:"2024",
     poster:"https://image.tmdb.org/t/p/original/sF3ycofO06op9l9rQU61PJJZlih.jpg",
     resumé: "Un ex-Marine s'attaque à la corruption dans une petite ville des États-Unis quand la police saisit injustement le sac contenant l'argent prévu pour payer la caution de son cousin...",
     lien: "movie.html"},

    {titre: "UGLIES", 
     years:"2024",
     poster:"https://image.tmdb.org/t/p/original/w5fuVeLxWgOs8iAUcBL2Gd3yNbN.jpg",
     resumé: "Dans une dystopie futuriste où règnent les normes de beauté, une ado en attente d'une chirurgie esthétique obligatoire embarque dans une aventure pour retrouver son amie disparue...",
     lien: "movie.html"},

    {titre: "JOKER:Folie à Deux", 
     years:"2024",
     poster:"https://fr.web.img6.acsta.net/img/f5/a1/f5a1012acb73bb38b4801fe371a54227.jpg",
     resumé: " A quelques jours de son procès pour les crimes commis sous les traits du Joker, Arthur Fleck rencontre le grand amour et se trouve entraîné dans une folie à deux...",
     lien: "movie.html"},

];

const container= document.getElementById('films')

function afficherFilms(n){
    for(let i=0; i<Films.length  && i<n ;i++){
        const film=Films[i];
        const div = document.createElement('div')
        div.className='movie';
        div.innerHTML=`
            <img src="${film.poster}" alt="poster du film">
            <h3>${film.titre}</h3>
            <p><strong>Année:</strong> ${film.years}</p>
            <p>${film.resumé}</p>
            <a href="${film.lien}">En savoir plus</a>`;
        container.appendChild(div);
    }
    
}
afficherFilms(3);

