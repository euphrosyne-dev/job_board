<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>JobTonPère - @yield('title')</title>
    <link rel="stylesheet" href="{{ asset('css/index.css') }}">
    <link rel="stylesheet" href="{{ asset('css/home.css') }}">
    <link rel="stylesheet" href="{{ asset('css/companies.css') }}">
    <link rel="stylesheet" href="{{ asset('css/people/auth.css') }}">
    <link rel="stylesheet" href="{{ asset('css/people/profile.css') }}">
    <link rel="stylesheet" href="{{ asset('css/dashboard.css') }}">
</head>

<body>
    <header id="nav_bar">
        <ul class="links">
            <li class="menu-icon" id="menu-icon">
                <a href="{{ route('home.index') }}">
                    <img src={{ asset('images/icons/icons8-menu.svg') }} alt="Menu">
                </a>
            </li>
            <li><a href="{{ route('home.index') }}#ads-section" data-view="ads-list">Emplois</a></li>
            <li><a href="{{ route('companies.index') }}">Entreprises</a></li>
        </ul>
        <ul id="account" class="links">
            <li class="menu-icon">
                <a href="{{ route('people.profile') }}">
                    <img src="{{ asset('images/icons/icons8-utilisateur-96.png') }}" alt="Compte">
                </a>
            </li>
        </ul>
    </header>

    <main>
        @yield('content')
    </main>

    <footer class="site-footer">
        <div class="footer-top">
            <div class="footer-brand">
                <div class="footer-title">JobTonPère</div>
                <p class="footer-desc">Plateforme simple pour trouver et publier des offres d’emploi.</p>
            </div>
            <div class="footer-contact">
                <div class="footer-heading">Contact</div>
                <ul>
                    <li>contact@jobtonpere.example</li>
                    <li>+33 1 23 45 67 89</li>
                    <li>Paris, France</li>
                </ul>
            </div>
        </div>
        <div class="footer-bottom">
            <span>© {{ date('Y') }} JobTonPère. Tous droits réservés.</span>
        </div>
    </footer>

    @stack('scripts')

</body>
