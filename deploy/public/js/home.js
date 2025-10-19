document.addEventListener('DOMContentLoaded', () => {
    const homeContainer = document.getElementById('home');
    const adsContainer = document.querySelector('.ads');
    const adDetails = document.getElementById('ad-details');
    const backBtn = document.getElementById('back-to-list');
    const BtnFiller = document.getElementById('button-filler');

    let appliedAds = new Set();
    let appliedLoaded = false;

    // Charge une fois les candidatures de l’utilisateur dans appliedAds
    function ensureAppliedLoaded() {
        if (appliedLoaded) return Promise.resolve();
        const token = localStorage.getItem('people_token');
        if (!token) {
            appliedLoaded = true;
            return Promise.resolve();
        }
        return fetch('/api/people/applications', { headers: { 'Authorization': 'Bearer ' + token } })
            .then(r => r.ok ? r.json() : [])
            .then(apps => {
                apps.forEach(app => {
                    const id = (app.advertisement_id || (app.advertisement && app.advertisement.id));
                    if (id != null) appliedAds.add(String(id));
                });
                appliedLoaded = true;
            })
            .catch(() => { appliedLoaded = true; });
    }

    function show(el) {
        el.classList.remove('vanish');
        el.classList.add('show');
    }

    function hide(el) {
        el.classList.remove('show');
        el.classList.add('vanish');
    }

    function validateEmail(value) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(value).toLowerCase());
    }

    function isAtLeast16YearsOld(dateStr) {
        if (!dateStr) return false;
        const birthDate = new Date(dateStr);
        if (Number.isNaN(birthDate.getTime())) return false;
        const today = new Date();
        const sixteenYearsAgo = new Date(today.getFullYear() - 16, today.getMonth(), today.getDate());
        return birthDate <= sixteenYearsAgo;
    }

    function isValidPhoneFR(value) {
        if (!value) return true;
        const re = /^(?:\+33|0)[1-9](?:[ .-]?\d{2}){4}$/;
        return re.test(String(value));
    }

    function isValidZipFR(value) {
        if (!value) return true;
        const re = /^\d{5}$/;
        return re.test(String(value));
    }

    function formatRemoteWork(value) {
        if (!value) return 'Pas renseigné';
        const v = String(value).toUpperCase();
        switch (v) {
            case 'FULL':
                return 'Télétravail complet';
            case 'HYBRID':
                return 'Hybride';
            case 'NONE':
                return 'Pas de télétravail';
            case 'UNKNOWN':
                return 'Pas renseigné';
            default:
                return 'Pas renseigné';
        }
    }

    function formatJobType(value) {
        if (!value) return 'Pas renseigné';
        const v = String(value).toUpperCase();
        switch (v) {
            case 'PERMANENT':
                return 'CDI';
            case 'FIXED_TERM':
                return 'CDD';
            case 'INTERNSHIP':
                return 'Stage';
            case 'APPRENTICESHIP':
                return 'Alternance';
            case 'FREELANCE':
                return 'Freelance';
            default:
                return 'Pas renseigné';
        }
    }

    function clearErrors(form) {
        form.querySelectorAll('.error-msg').forEach(function (el) { el.textContent = ''; });
        const formError = form.querySelector('.form-error');
        if (formError) formError.textContent = '';
        form.querySelectorAll('.auth-input').forEach(function (input) {
            input.classList.remove('invalid');
            input.removeAttribute('aria-invalid');
        });
    }

    function setGeneralError(form, message) {
        const formError = form.querySelector('.form-error');
        if (formError) formError.textContent = message || '';
    }

    function setFieldErrorByName(form, fieldName, message) {
        const input = form.querySelector('[name="' + fieldName + '"]');
        if (!input) return;
        const container = input.closest('.input-ctn');
        const err = container ? container.querySelector('.error-msg') : null;
        if (err) err.textContent = message || '';
        input.classList.add('invalid');
        input.setAttribute('aria-invalid', 'true');
    }

    function clearFieldErrorByName(form, fieldName) {
        const input = form.querySelector('[name="' + fieldName + '"]');
        if (!input) return;
        const container = input.closest('.input-ctn');
        const err = container ? container.querySelector('.error-msg') : null;
        if (err) err.textContent = '';
        input.classList.remove('invalid');
        input.removeAttribute('aria-invalid');
    }

    function validateApplyForm(form) {
        const errors = {};
        const data = Object.fromEntries(new FormData(form).entries());
        if (!data.first_name || data.first_name.trim().length < 2) {
            errors.first_name = 'Prénom requis (min 2 caractères)';
        }
        if (!data.last_name || data.last_name.trim().length < 2) {
            errors.last_name = 'Nom requis (min 2 caractères)';
        }
        if (!data.email || !validateEmail(data.email)) {
            errors.email = 'Email invalide';
        }
        if (!data.country || data.country.trim().length < 2) {
            errors.country = 'Pays requis';
        }
        if (!data.city || data.city.trim().length < 2) {
            errors.city = 'Ville requise';
        }
        if (data.birthday && !isAtLeast16YearsOld(data.birthday)) {
            errors.birthday = 'Vous devez avoir au moins 16 ans';
        }
        if (!isValidPhoneFR(data.phone)) {
            errors.phone = 'Téléphone invalide (FR)';
        }
        if (!isValidZipFR(data.zip_code)) {
            errors.zip_code = 'Code postal invalide (5 chiffres)';
        }
        return errors;
    }

    // Construit la modale de candidature et gère ouverture / soumission / fermeture
    function buildApplyModal(adId, token) {
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay vanish';

        const container = document.createElement('div');
        container.className = 'modal-container vanish';
        container.innerHTML = `
            <h3>Postuler</h3>
            <form id="apply-modal-form" class="auth-form" novalidate>
                <div class="form-error" aria-live="polite"></div>
                <div class="input-ctn"><label>Prénom</label><input class="auth-input" name="first_name" placeholder="ex: John" required><div class="error-msg" aria-live="polite"></div></div>
                <div class="input-ctn"><label>Nom</label><input class="auth-input" name="last_name" placeholder="ex: Dupont" required><div class="error-msg" aria-live="polite"></div></div>
                <div class="input-ctn"><label>Email</label><input class="auth-input" name="email" type="email" placeholder="ex: exemple@test.com" required><div class="error-msg" aria-live="polite"></div></div>
                <div class="input-ctn"><label>Téléphone</label><input class="auth-input" name="phone" type="tel" inputmode="tel" placeholder="ex: 06 01 02 03 04"><div class="error-msg" aria-live="polite"></div></div>
                <div class="input-ctn"><label>Pays</label><input class="auth-input" name="country" placeholder="ex: France" required><div class="error-msg" aria-live="polite"></div></div>
                <div class="input-ctn"><label>Ville</label><input class="auth-input" name="city" placeholder="ex: Paris" required><div class="error-msg" aria-live="polite"></div></div>
                <div class="input-ctn"><label>Région</label><input class="auth-input" name="region" placeholder="ex: Île-de-France"><div class="error-msg" aria-live="polite"></div></div>
                <div class="input-ctn"><label>Code postal</label><input class="auth-input" name="zip_code" inputmode="numeric" placeholder="ex: 75001"><div class="error-msg" aria-live="polite"></div></div>
                <div class="input-ctn"><label>Genre</label>
                    <select class="auth-input" name="gender">
                        <option value="">Genre</option>
                        <option value="MALE">Homme</option>
                        <option value="FEMALE">Femme</option>
                        <option value="UNDEFINED">Je sais pas</option>
                    </select>
                    <div class="error-msg" aria-live="polite"></div>
                </div>
                <div class="input-ctn"><label>Date de naissance</label><input class="auth-input" name="birthday" type="date"><div class="error-msg" aria-live="polite"></div></div>
                <div id="cv-container" class="input-ctn"><label>CV</label><input type="file" id="cv-file" name="cv" accept=".pdf,.doc,.docx" /><div class="error-msg" aria-live="polite"></div></div>
                <div style="display:flex; gap:8px; justify-content:flex-end; margin-top:8px;">
                    <button type="button" id="close-apply-modal" class="highlight-button">Annuler</button>
                    <button type="submit" id="highlight-button">Envoyer la candidature</button>
                </div>
                <div id="apply-result" style="margin-top:8px;"></div>
            </form>
        `;

        function openModal() {
            show(overlay);
            show(container);
            // Prefill with profile data
            fetch('/api/people/me', { headers: { 'Authorization': 'Bearer ' + token } })
                .then(r => r.json())
                .then(me => {
                    const form = container.querySelector('#apply-modal-form');
                    const set = (name, val) => { const inp = form.querySelector('[name="' + name + '"]'); if (inp) inp.value = val || ''; };
                    set('first_name', me.first_name);
                    set('last_name', me.last_name);
                    set('email', me.email);
                    set('phone', me.phone);
                    set('country', me.country);
                    set('city', me.city);
                    set('region', me.region);
                    set('zip_code', me.zip_code);
                    const genderSel = form.querySelector('[name="gender"]'); if (genderSel) genderSel.value = me.gender || '';
                    set('birthday', (me.birthday || '').toString().substring(0, 10));
                })
                .catch(() => { });
        }

        function closeModal() {
            hide(overlay);
            hide(container);
        }

        overlay.addEventListener('click', closeModal);
        container.querySelector('#close-apply-modal').addEventListener('click', closeModal);

        const form = container.querySelector('#apply-modal-form');
        form.addEventListener('input', function (e) {
            if (e.target && e.target.name) clearFieldErrorByName(form, e.target.name);
        });
        form.addEventListener('submit', async function (e) {
            e.preventDefault();
            clearErrors(form);
            const errors = validateApplyForm(form);
            if (Object.keys(errors).length) {
                setGeneralError(form, 'Veuillez corriger les erreurs ci-dessous.');
                Object.entries(errors).forEach(function ([name, message]) { setFieldErrorByName(form, name, message); });
                return;
            }
            const fd = new FormData();
            const data = Object.fromEntries(new FormData(form).entries());
            ['first_name', 'last_name', 'email', 'phone', 'country', 'city', 'region', 'zip_code', 'gender', 'birthday'].forEach(function (k) {
                if (data[k]) fd.append(k, data[k]);
            });
            const file = document.getElementById('cv-file').files[0];
            if (file) fd.append('cv', file);

            const res = await fetch(`/api/advertisements/${adId}/apply`, {
                method: 'POST',
                headers: { 'Authorization': 'Bearer ' + token },
                body: fd,
            });
            const result = container.querySelector('#apply-result');
            if (res.ok) {
                result.textContent = 'Candidature envoyée avec succès.';
                setTimeout(closeModal, 800);
            } else {
                let dataJson = null;
                try { dataJson = await res.json(); } catch (_) { }
                result.textContent = (dataJson && dataJson.message) || 'Erreur lors de l’envoi de la candidature.';
            }
        });

        document.body.appendChild(overlay);
        document.body.appendChild(container);

        return { openModal, closeModal };
    }

    function loadAds() {
        ensureAppliedLoaded()
            .then(() => fetch('/api/advertisements'))
            .then(response => response.json())
            .then(data => {
                adsContainer.innerHTML = '';
                const peopleToken = localStorage.getItem('people_token');
                data.forEach(ad => {
                    const div = document.createElement('div');
                    const alreadyApplied = appliedAds.has(String(ad.id));
                    div.innerHTML = `
                        <div class="ads-container">
                            <h2>${ad.name}</h2>
                            <p class="highlight-2">${ad.company.name}</p>
                            <p>${ad.city} - ${ad.country}</p>
                            <p class="highlight-3">${ad.salary}€ / mois - ${formatJobType(ad.job_type)}</p>
                            <button class="learn-more" id="highlight-button" data-id="${ad.id}">Voir plus</button>
                            ${peopleToken ? `
                            <button class="apply-direct" id="highlight-button" data-id="${ad.id}">${alreadyApplied ? 'Modifier ma candidature' : 'Postuler'}</button>
                            ` : `
                            <a class="login-to-apply" id="highlight-button" href="/people/auth?redirect=${encodeURIComponent(`/ads/${ad.id}#apply-form`)}">Se connecter pour postuler</a>
                            `}
                            ${alreadyApplied ? `<p class="highlight-4">Candidature déjà envoyée — re-postuler modifiera les informations fournies</p>` : ''}
                            <hr>
                        </div>
                    `;
                    adsContainer.appendChild(div);
                });
                show(adsContainer);
                show(homeContainer);
                hide(adDetails);
                hide(backBtn);
                hide(BtnFiller);
            })
            .catch(error => console.error('Erreur API:', error));
    }

    function loadAdDetails(id) {
        ensureAppliedLoaded()
            .then(() => fetch(`/api/advertisements/${id}`))
            .then(res => res.json())
            .then(ad => {
                const peopleToken = localStorage.getItem('people_token');
                const alreadyApplied = appliedAds.has(String(ad.id));
                adDetails.innerHTML = `
                    <div id="ad-head"><h1>${ad.name}</h1><p class="highlight-3">Salaire :</strong> ${ad.salary} €</p></div>
                    <p>Description :</strong> ${ad.description}</p>
                    <div id="ad-info">
                        <p>Entreprise :</strong> ${ad.company.name}</p>
                        <p>Pays :</strong> ${ad.country}</p>
                        <p>Région :</strong> ${ad.region}</p>
                        <p>Ville :</strong> ${ad.city}</p>
                        <p>Télétravail :</strong> ${formatRemoteWork(ad.remote_work)}</p>
                        <p>Type de contrat :</strong> ${formatJobType(ad.job_type)}</p>
                    </div>
                    <p>Publié le :</strong> ${new Date(ad.created_at).toLocaleDateString()}</p>
                    ${alreadyApplied ? `<p class="highlight-4">Vous avez déjà postulé ! Re-postuler modifiera les informations fournies</p>` : ''}
                    ${peopleToken ? `
                    <hr>
                    <div class="apply-actions">
                        <button id="open-apply-modal" class="learn-more">${alreadyApplied ? 'Modifier ma candidature' : 'Postuler'}</button>
                    </div>
                    ` : `
                    <hr>
                    <div class="login-cta">
                        <p>Connectez-vous pour postuler à cette annonce.</p>
                        <a id="highlight-button" href="/people/auth?redirect=${encodeURIComponent(`/ads/${id}#apply-form`)}">Se connecter / S'inscrire</a>
                    </div>
                    `}
                `;
                hide(adsContainer);
                hide(homeContainer);
                show(adDetails);
                show(backBtn);
                show(BtnFiller);
                history.pushState({ id: ad.id }, '', `/ads/${ad.id}`);

                if (peopleToken) {
                    const { openModal } = buildApplyModal(id, peopleToken);
                    const openBtn = document.getElementById('open-apply-modal');
                    if (openBtn) {
                        openBtn.addEventListener('click', function () { openModal(); });
                    }
                }

                if (window.location.hash === '#apply-form' || window.location.hash === '#apply-modal') {
                    if (peopleToken) {
                        // auto-open modal
                        const buttons = document.querySelectorAll('#open-apply-modal');
                        if (buttons && buttons[0]) {
                            buttons[0].click();
                        }
                    }
                }
            })
            .catch(error => {
                adDetails.innerHTML = '<p>Annonce introuvable.</p>';
                console.error(error);
            });
    }

    adsContainer.addEventListener('click', e => {
        if (e.target.classList.contains('learn-more')) {
            loadAdDetails(e.target.dataset.id);
        }
        if (e.target.classList.contains('apply-direct')) {
            const id = e.target.getAttribute('data-id');
            loadAdDetails(id);
            history.replaceState(history.state, '', `/ads/${id}#apply-form`);
        }
    });

    backBtn.addEventListener('click', () => {
        history.pushState({}, '', '/');
        loadAds();
    });

    window.addEventListener('popstate', e => {
        if (e.state && e.state.id) {
            loadAdDetails(e.state.id);
        } else {
            loadAds();
        }
    });

    const currentId = window.location.pathname.split('/').pop();
    if (window.location.pathname.startsWith('/ads/') && currentId) {
        loadAdDetails(currentId);
    } else {
        loadAds();
    }
});
