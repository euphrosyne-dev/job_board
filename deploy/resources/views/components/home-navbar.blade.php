<header id="nav_bar">
    <ul class="links">
        <li class="menu-icon">
            <a href="{{ route('home.index') }}">
                <img src={{ asset('images/icons/icons8-menu.svg') }} alt="Menu">
            </a>
        </li>
        <li><a href="#" data-view="ads-list">Emplois</a></li>
        <li><a href="{{ route('companies.index') }}">Entreprises</a></li>
        <li><a href="about">Informations</a></li>
    </ul>
    <ul id="account" class="links">
        <li class="menu-icon">
            <img src={{ asset('images/icons/icons8-utilisateur-96.png') }}>
        </li>
        <li class="menu-icon">
            <img src={{ asset('images/icons/icons8-rappels-de-rendez-vous-96.png') }}>
        </li>
    </ul>
</header>
