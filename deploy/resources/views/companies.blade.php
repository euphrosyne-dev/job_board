<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <title>Entreprises</title>
    <link rel="stylesheet" href="{{ asset('css/index.css') }}">
</head>

<body>
    <div id="nav_bar">
        <ul class="links">
            <li class="menu-icon">
                <img src="images/icons/icons8-menu.svg" alt="Menu">
            </li>
            <li><a href="home" data-view="ads-list">Emplois</a></li>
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

    <div id="companies_list"></div>
    <div id="company_details" class="vanish"></div>
    <button id="back-to-list" class="vanish">Retour à la liste</button>
    <script src=" {{ asset('js/companies/companies.js') }} "></script>
</body>

</html>
