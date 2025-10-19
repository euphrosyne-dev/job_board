@extends('layouts.public-layout')

@section('title', 'Profile')

@section('content')
    <div id="profile-page">
        <h1>Mon profil</h1>
        <div id="profile-container">
            <section id="corporate-section">
                <h2>Mes entreprises</h2>
                <div id="companies-list"></div>
                <button id="open-company-modal" type="button" class="learn-more">Créer/Rejoindre une entreprise</button>
            </section>

            <section id="application-list">
                <h2>Mes candidatures</h2>
                <div id="people-applications"></div>
            </section>

            <div id="edit-modal" class="vanish">
                <div class="modal-overlay"></div>
                <div class="modal-container">
                    <h3>Modifier mon profil</h3>
                    <form id="people-edit-form" class="auth-form" novalidate>
                        <div class="form-error" aria-live="polite"></div>
                        <div class="input-ctn">
                            <label for="e-first-name">Prénom</label>
                            <input class="auth-input" id="e-first-name" name="first_name" placeholder="ex: John" required>
                            <div class="error-msg" aria-live="polite"></div>
                        </div>
                        <div class="input-ctn">
                            <label for="e-last-name">Nom</label>
                            <input class="auth-input" id="e-last-name" name="last_name" placeholder="ex: Dupont" required>
                            <div class="error-msg" aria-live="polite"></div>
                        </div>
                        <div class="input-ctn">
                            <label for="e-email">Email</label>
                            <input class="auth-input" id="e-email" name="email" type="email"
                                placeholder="ex: exemple@test.com" required>
                            <div class="error-msg" aria-live="polite"></div>
                        </div>
                        <div class="input-ctn">
                            <label for="e-password">Mot de passe (laisser vide pour ne pas changer)</label>
                            <input class="auth-input" id="e-password" name="password" type="password"
                                placeholder="Min 6, 1 Maj, 1 min, 1 chiffre" pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).{6,}">
                            <div class="error-msg" aria-live="polite"></div>
                        </div>
                        <div class="input-ctn">
                            <label for="e-gender">Genre</label>
                            <select class="auth-input" id="e-gender" name="gender" required>
                                <option value="" disabled selected>— Sélectionner —</option>
                                <option value="MALE">Homme</option>
                                <option value="FEMALE">Femme</option>
                                <option value="UNDEFINED">Je sais pas</option>
                            </select>
                            <div class="error-msg" aria-live="polite"></div>
                        </div>
                        <div class="input-ctn">
                            <label for="e-birthday">Date de naissance</label>
                            <input class="auth-input" id="e-birthday" name="birthday" type="date" required>
                            <div class="error-msg" aria-live="polite"></div>
                        </div>
                        <div class="input-ctn">
                            <label for="e-country">Pays</label>
                            <input class="auth-input" id="e-country" name="country" placeholder="ex: France" required>
                            <div class="error-msg" aria-live="polite"></div>
                        </div>
                        <div class="input-ctn">
                            <label for="e-city">Ville</label>
                            <input class="auth-input" id="e-city" name="city" placeholder="ex: Paris" required>
                            <div class="error-msg" aria-live="polite"></div>
                        </div>
                        <div class="input-ctn">
                            <label for="e-phone">Téléphone</label>
                            <input class="auth-input" id="e-phone" name="phone" type="tel" inputmode="tel"
                                placeholder="ex: 06 01 02 03 04" pattern="^(?:\\+33|0)[1-9](?:[ .-]?\\d{2}){4}$"
                                title="Format FR: 0X XX XX XX XX ou +33 X XX XX XX XX">
                            <div class="error-msg" aria-live="polite"></div>
                        </div>
                        <div class="input-ctn">
                            <label for="e-region">Région</label>
                            <input class="auth-input" id="e-region" name="region" placeholder="ex: Île-de-France">
                            <div class="error-msg" aria-live="polite"></div>
                        </div>
                        <div class="input-ctn">
                            <label for="e-zip">Code postal</label>
                            <input class="auth-input" id="e-zip" name="zip_code" inputmode="numeric"
                                placeholder="ex: 75001" pattern="^\\d{5}$" title="5 chiffres (FR)">
                            <div class="error-msg" aria-live="polite"></div>
                        </div>
                        <div style="display:flex; gap:8px; justify-content:flex-end;">
                            <button type="button" id="close-edit-modal" class="highlight-button">Annuler</button>
                            <button type="submit" class="highlight-button">Enregistrer</button>
                        </div>
                    </form>
                </div>
            </div>

            <div id="company-modal" class="vanish">
                <div class="modal-overlay"></div>
                <div class="modal-container">
                    <h3>Entreprise</h3>
                    <div class="card" style="margin-bottom:12px;">
                        <h4>Créer une entreprise</h4>
                        <form id="create-company-form" class="auth-form" novalidate>
                            <div class="form-error" aria-live="polite"></div>
                            <div class="input-ctn">
                                <label for="c-name">Nom</label>
                                <input class="auth-input" id="c-name" name="name" placeholder="ex: ACME" required>
                                <div class="error-msg" aria-live="polite"></div>
                            </div>
                            <div class="input-ctn">
                                <label for="c-location">Localisation</label>
                                <input class="auth-input" id="c-location" name="location" placeholder="ex: Paris"
                                    required>
                                <div class="error-msg" aria-live="polite"></div>
                            </div>
                            <div style="display:flex; gap:8px; justify-content:center;">
                                <button type="button" id="close-company-modal-1" class="highlight-button">Annuler</button>
                                <button type="submit" class="highlight-button">Créer</button>
                            </div>
                            <span id="create-company-result"></span>
                        </form>
                    </div>

                    <div class="card">
                        <h4>Rejoindre avec un code</h4>
                        <form id="join-company-form" class="auth-form" novalidate>
                            <div class="form-error" aria-live="polite"></div>
                            <div class="input-ctn">
                                <label for="invite-code">Code d'invitation</label>
                                <input class="auth-input" id="invite-code" name="invite_code" placeholder="ex: ABCD1234"
                                    required>
                                <div class="error-msg" aria-live="polite"></div>
                            </div>
                            <div style="display:flex; gap:8px; justify-content:center;">
                                <button type="button" id="close-company-modal-2" class="highlight-button">Annuler</button>
                                <button type="submit" class="highlight-button">Rejoindre</button>
                            </div>
                            <span id="join-company-result"></span>
                        </form>
                    </div>
                </div>
            </div>

        </div>
        <div id="profile-buttons">
            <button id="open-edit-modal" type="button" class="learn-more">Modifier mon profil</button>
            <button id="delete-account-btn" type="button" class="learn-more" style="background:#800;">Supprimer mon
                compte</button>
            <button id="logout-btn" type="button" class="learn-more" style="background:#555;">Déconnexion</button>
        </div>
    </div>

@endsection

@push('scripts')
<script src="{{ asset('js/peoples/profile.js') }}"></script>
@endpush
