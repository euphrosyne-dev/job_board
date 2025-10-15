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
    <x-home-navbar />
    <section id="home" class="home">
        <div id=search-container>
            <div class="search-bar">
                <input type="text" placeholder="Rechercher un emplois..." id="search-input">
                <button id="search-button"><img src={{ asset('images/icons/icons8-chercher-100.png') }}width="10rem"></button>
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
            <img src={{ asset('images/intw.png') }}>
        </div>

        <h1>Offres disponibles</h1>

    </section>

    <div id="ads-list" class="ads show"></div>
    <button id="back-to-list" class="vanish">← Retour aux annonces</button>
    <div id="ad-details" class="vanish"></div>

    <script src="{{ asset('js/home.js') }}"></script>
</body>

</html>
