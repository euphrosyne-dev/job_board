<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Laravel</title>
    <link rel="stylesheet" href="{{ asset('css/index.css') }}">
    <link rel="stylesheet" href="{{ asset('css/home.css') }}">
    
</head>

<body>
    <div id="nav_bar">
        <ul class="links">
            <li class="menu-icon">
                <img src="images/icons/icons8-menu.svg" alt="Menu">
            </li>
            <li><a href="#" data-view="ads-list">Emplois</a></li>
            <li><a href="companies">Entreprises</a></li>
            <li><a href="about">Informations</a></li>
        </ul>
        <ul id="account" class="links">
            <li class="menu-icon">
                <img src="images/icons/icons8-utilisateur-96.png">
            </li>
            <li class="menu-icon">
                <img src="images/icons/icons8-rappels-de-rendez-vous-96.png">
            </li>
        </ul>
    </div>

    <section id="home" class="home">
        <div id=search-container>
            <div class="search-bar">
                <input type="text" placeholder="Rechercher un emplois..." id="search-input">
                <button id="search-button"><img src="images/icons/icons8-chercher-100.png" width="10rem"></button>
            </div>
        </div>
        
        <div id="intro"> 
            <div id=Text>
                <div>
                    <h1>Job ton père</h1>
                    <h2>Rends fier ton darron</h2>
                </div>         
                <h3>Déja plus de <span class="highlight">10.000</span> chômeurs en moins</h3>
            </div>           
            <img src="images/intw.png">           
        </div>

        <h1>Offres disponibles</h1>
        
    </section>

        

    <div id="ads-list" class="ads show"></div>
    <button id="back-to-list" class="vanish">← Retour aux annonces</button>
    <div id="ad-details" class="vanish"></div>  

    <script src="{{ asset('js/home.js') }}"></script>
</body>

</html>
