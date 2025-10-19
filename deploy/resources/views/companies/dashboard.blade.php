@extends('layouts.public-layout')

@section('title', 'Profile')

@section('content')

    <header>
        <h1 id="company-name">Chargement de votre espace...</h1>
    </header>

    <section id="dashboard">
        <h2>Profil de l'entreprise</h2>
        <div class="profile-card" id="profile-section">
            <p><strong>Email de contact :</strong> <span id="company-email">Chargement...</span></p>
            <p><strong>Site web :</strong> <a href="#" id="company-website" target="_blank"
                    rel="noopener noreferrer">Chargement...</a></p>
            <p><strong>Description :</strong></p>
            <p id="company-description" style="white-space: pre-wrap;">Chargement...</p>
            <div id="invite-code-block" class="card">
                <p><strong>Code d'invitation:</strong> <span id="invite-code">—</span></p>
                <div>
                    <button id="regen-invite-btn" class="btn-secondary">Régénérer le code</button>
                    <button id="delete-company-btn" class="btn-danger">Supprimer l'entreprise</button>
                </div>
            </div>
            <div style="margin-top:12px;">
                <button id="open-edit-modal" type="button" class="btn-primary">Modifier les informations</button>
            </div>
        </div>
        <h2>Gérer mes annonces</h2>
        <button id="show-create-form-btn" class="btn-primary">Créer une nouvelle annonce</button>

        <div id="ad-form-container" class="card" style="display: none;">
            <h3 id="form-name">Créer une annonce</h3>
            <form id="ad-form">
                <input type="hidden" id="ad-id">

                <div class="ad-form-container">
                    <label for="ad-name">Titre de l'annonce</label>
                    <input type="text" id="ad-name" required>
                </div>

                <div class="ad-form-container">
                    <label for="ad-description">Description</label>
                    <textarea id="ad-description" rows="5" required></textarea>
                </div>

                <div class="ad-form-container">
                    <label for="ad-country">Pays</label>
                    <input type="text" id="ad-country" required>
                </div>

                <div class="ad-form-container">
                    <label for="ad-city">Ville</label>
                    <input type="text" id="ad-city" required>
                </div>

                <div class="ad-form-container">
                    <label for="ad-region">Région / Département</label>
                    <input type="text" id="ad-region" required>
                </div>

                <div class="ad-form-container">
                    <label for="ad-salary">Salaire annuel brut (€)</label>
                    <input type="number" id="ad-salary" required min="0">
                </div>

                <div class="ad-form-container">
                    <label for="ad-remote-work">Télétravail</label>
                    <select id="ad-remote-work" required>
                        <option value="" disabled selected>— Sélectionner —</option>
                        <option value="FULL">Télétravail complet</option>
                        <option value="HYBRID">Hybride</option>
                        <option value="NONE">Pas de télétravail</option>
                        <option value="UNKNOWN">Non spécifié</option>
                    </select>
                </div>

                <div class="ad-form-container">
                    <label for="ad-job-type">Type de contrat</label>
                    <select id="ad-job-type" required>
                        <option value="" disabled selected>— Sélectionner —</option>
                        <option value="PERMANENT">CDI</option>
                        <option value="FIXED_TERM">CDD</option>
                        <option value="INTERNSHIP">Stage</option>
                        <option value="APPRENTICESHIP">Alternance</option>
                        <option value="FREELANCE">Freelance</option>
                    </select>
                </div>

                <div class="form-actions">
                    <button type="submit" class="btn-primary">Enregistrer</button>
                    <button type="button" id="cancel-btn" class="btn-secondary">Annuler</button>
                </div>
            </form>
        </div>
        <h2>Mes Annonces Publiées</h2>
        <div id="advertisements-list">
            <p>Chargement en cours...</p>
        </div>
    </section>
    <div id="candidates-view" style="display: none;">
        <h2 id="candidates-view-title">Candidats pour l'annonce : ...</h2>
        <button id="back-to-ads-btn" class="btn-secondary">Retour aux annonces</button>
        <div id="candidates-list" class="cards-container">
        </div>
    </div>
    <div id="edit-company-modal" class="vanish">
        <div class="modal-overlay"></div>
        <div class="modal-container">
            <h3>Modifier l'entreprise</h3>
            <form id="company-edit-form" class="auth-form" novalidate>
                <div class="form-error" aria-live="polite"></div>
                <div class="input-ctn">
                    <label for="co-name">Nom</label>
                    <input class="auth-input" id="co-name" name="name" placeholder="ex: ACME" required>
                    <div class="error-msg" aria-live="polite"></div>
                </div>
                <div class="input-ctn">
                    <label for="co-email">Email</label>
                    <input class="auth-input" id="co-email" name="email" type="email" placeholder="ex: contact@acme.com">
                    <div class="error-msg" aria-live="polite"></div>
                </div>
                <div class="input-ctn">
                    <label for="co-website">Site web</label>
                    <input class="auth-input" id="co-website" name="website_url" type="url" placeholder="https://...">
                    <div class="error-msg" aria-live="polite"></div>
                </div>
                <div class="input-ctn">
                    <label for="co-location">Localisation</label>
                    <input class="auth-input" id="co-location" name="location" placeholder="ex: Paris">
                    <div class="error-msg" aria-live="polite"></div>
                </div>
                <div class="input-ctn">
                    <label for="co-employees">Nombre d'employés</label>
                    <input class="auth-input" id="co-employees" name="employees_number" type="number" min="0" placeholder="ex: 50">
                    <div class="error-msg" aria-live="polite"></div>
                </div>
                <div class="input-ctn">
                    <label for="co-description">Description</label>
                    <textarea class="auth-input" id="co-description" name="description" rows="5" placeholder="Décrivez l'entreprise..."></textarea>
                    <div class="error-msg" aria-live="polite"></div>
                </div>
                <div style="display:flex; gap:8px; justify-content:flex-end;">
                    <button type="button" id="close-edit-company-modal" class="highlight-button">Annuler</button>
                    <button type="submit" class="highlight-button">Enregistrer</button>
                </div>
            </form>
        </div>
    </div>
@endsection

@push('scripts')
<script src="{{ asset('js/companies/companiesDashboard.js') }}"></script>
@endpush
