@extends('layouts.public-layout')

@section('title', 'Identification')

@section('content')
    <section id="auth-section">
        <div class="auth-ctn" id="register">
            <h2>Inscription</h2>
            <form class="auth-form" id="register-form" novalidate>
                <div class="form-error" aria-live="polite"></div>
                <div class="input-ctn">
                    <label for="r-first-name">Prénom</label>
                    <input class="auth-input" name="first_name" id="r-first-name" placeholder="ex: John" required>
                    <div class="error-msg" aria-live="polite"></div>
                </div>
                <div class="input-ctn">
                    <label for="r-last-name">Nom</label>
                    <input class="auth-input" name="last_name" id="r-last-name" placeholder="ex: Dupont" required>
                    <div class="error-msg" aria-live="polite"></div>
                </div>
                <div class="input-ctn">
                    <label for="r-email">Email</label>
                    <input class="auth-input" name="email" id="r-email" placeholder="ex: exemple@test.com" type="email" required>
                    <div class="error-msg" aria-live="polite"></div>
                </div>
                <div class="input-ctn">
                    <label for="r-password">Mot de passe</label>
                    <input class="auth-input" name="password" id="r-password" placeholder="Min 6, 1 Maj, 1 min, 1 chiffre" type="password" pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}" required>
                    <div class="error-msg" aria-live="polite"></div>
                </div>
                <div class="input-ctn">
                    <label for="r-gender">Genre</label>
                    <select class="auth-input" name="gender" id="r-gender" required>
                        <option value="" disabled selected>Genre</option>
                        <option value="MALE">Homme</option>
                        <option value="FEMALE">Femme</option>
                        <option value="UNDEFINED">Je sais pas</option>
                    </select>
                    <div class="error-msg" aria-live="polite"></div>
                </div>
                <div class="input-ctn">
                    <label for="r-birthday">Date de naissance</label>
                    <input class="auth-input" name="birthday" id="r-birthday" type="date" required>
                    <div class="error-msg" aria-live="polite"></div>
                </div>
                <div class="input-ctn">
                    <label for="r-country">Pays</label>
                    <input class="auth-input" name="country" id="r-country" placeholder="ex: France" required>
                    <div class="error-msg" aria-live="polite"></div>
                </div>
                <div class="input-ctn">
                    <label for="r-city">Ville</label>
                    <input class="auth-input" name="city" id="r-city" placeholder="ex: Paris" required>
                    <div class="error-msg" aria-live="polite"></div>
                </div>
                <button type="submit" class="highlight-button">Créer un compte</button>
            </form>
        </div>

        <div class="auth-ctn" id="login">
            <h2>Connexion</h2>
            <form class="auth-form" id="login-form" novalidate>
                <div class="form-error" aria-live="polite"></div>
                <div class="input-ctn">
                    <label for="l-email">Email</label>
                    <input class="auth-input" name="email" id="l-email" placeholder="ex: exemple@test.com" type="email" required>
                    <div class="error-msg" aria-live="polite"></div>
                </div>
                <div class="input-ctn">
                    <label for="l-password">Mot de passe</label>
                    <input class="auth-input" name="password" id="l-password" placeholder="Min 6, 1 Maj, 1 min, 1 chiffre" type="password" pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}" required>
                    <div class="error-msg" aria-live="polite"></div>
                </div>
                <button type="submit" class="highlight-button">Se connecter</button>
            </form>
        </div>
    </section>
    {{-- <script src="{{ asset('js/peoples/profile.js') }}"></script> --}}
@endsection

@push('scripts')
<script src="{{ asset('js/peoples/peopleCrud.js') }}"></script>
@endpush
