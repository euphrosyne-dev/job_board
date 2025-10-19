@extends('layouts.public-layout')

@section('title', 'Accueil')

@section('content')
    <section id="home" class="home">
        {{-- <div id=search-container>
            <div class="search-bar">
                <input type="text" placeholder="Rechercher un emplois..." id="search-input">
                <button id="search-button">🔍</button>
            </div>
        </div> --}}
        <div id="intro" class="fade-in">
            <div id=Text>
                <div>
                    <h1>Job ton père</h1>
                    <h2>Rends fier ton darron</h2>
                </div>
                <h3>Déja plus de <span class="highlight">10.000</span> chômeurs en moins</h3>
            </div>
            <img src="{{ asset('images/intw.svg') }}" alt="Intw">{{-- non reconnu par w3c mais c'est normal --}}
        </div>

        <h1>Offres disponibles</h1>

    </section>
    <section id="ads-section">
        <div id="ads-list" class="ads show"></div>
        <div id="button-filler" class="vanish">
            <button id="back-to-list" class="vanish">Retour aux annonces</button>
        </div>
        <div id="ad-details" class="vanish"></div>
    </section>
@endsection

@push('scripts')
<script src="{{ asset('js/home.js') }}"></script>
@endpush
