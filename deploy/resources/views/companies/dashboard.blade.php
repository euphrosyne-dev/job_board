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
                        <option value="UNKNOWN">Non spécifié</option>
                        <option value="FULL">Télétravail complet</option>
                        <option value="HYBRID">Hybride</option>
                        <option value="NONE">Pas de télétravail</option>
                    </select>
                </div>

                <div class="ad-form-container">
                    <label for="ad-job-type">Type de contrat</label>
                    <select id="ad-job-type" required>
                        <option value="PERMANENT">CDI</option>
                        <option value="INTERNSHIP">Stage</option>
                        <option value="FIXED_TERM">CDD</option>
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
@endsection

@push('scripts')
<script src="{{ asset('js/companies/companiesDashboard.js') }}"></script>
@endpush
