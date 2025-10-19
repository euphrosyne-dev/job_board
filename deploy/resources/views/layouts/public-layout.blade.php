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
            {{-- <li><a href="https://www.youtube.com/watch?v=87tGTzUJHfQ">Solutions</a></li> --}}
        </ul>
        <ul id="account" class="links">
            <li class="menu-icon">
                <img src={{ asset('images/icons/icons8-utilisateur-96.png') }} alt="Compte">
            </li>
            <li class="menu-icon">
                <img src={{ asset('images/icons/icons8-rappels-de-rendez-vous-96.png') }} alt="Notification">
            </li>
        </ul>
    </header>

    <main>
        @yield('content')
    </main>

    <footer style="background-color: black; display: flex; align-items: center; justify-content: center;">
        <ul style="display: flex; color: white;">
            <li>Condition Générale</li>
            <li>Confidentialité</li>
        </ul>
    </footer>

    <script src="{{ asset('js/home.js') }}"></script>
    <script src=" {{ asset('js/companies/companies.js') }} "></script>
    <script src="{{ asset('js/peoples/peopleCrud.js') }}"></script>
    <script src="{{ asset('js/peoples/profile.js') }}"></script>
    <script src="{{ asset('js/companies/companiesDashboard.js') }}" defer></script>

</body>
