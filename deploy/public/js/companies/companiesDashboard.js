document.addEventListener('DOMContentLoaded', function () {
    const pathname = window.location.pathname.replace(/\/+$/, '');
    if (pathname !== '/companies/dashboard') {
        return;
    }

    const peopleToken = localStorage.getItem('people_token');
    const selectedCompanyId = localStorage.getItem('current_company_id');

    if (!peopleToken) {
        window.location.href = '/people/auth';
        return;
    }
    if (!selectedCompanyId) {
        window.location.href = '/people/profile';
        return;
    }

    const headers = {
        'Accept': 'application/json',
        'Authorization': `Bearer ${peopleToken}`,
        'Content-Type': 'application/json'
    };

    const formContainer = document.getElementById('ad-form-container');
    const adForm = document.getElementById('ad-form');
    const formTitle = document.getElementById('form-name');
    const adIdInput = document.getElementById('ad-id');
    const adNameInput = document.getElementById('ad-name');
    const adDescriptionInput = document.getElementById('ad-description');
    const adsListContainer = document.getElementById('advertisements-list');
    const profileContainer = document.getElementById('profile-section');
    const openEditCompanyBtn = document.getElementById('open-edit-modal');
    const editCompanyModal = document.getElementById('edit-company-modal');
    const closeEditCompanyBtn = document.getElementById('close-edit-company-modal');
    const adCountryInput = document.getElementById('ad-country');
    const adCityInput = document.getElementById('ad-city');
    const adRegionInput = document.getElementById('ad-region');
    const adSalaryInput = document.getElementById('ad-salary');
    const adRemoteWorkInput = document.getElementById('ad-remote-work');
    const adJobTypeInput = document.getElementById('ad-job-type');
    const mainDashboardView = document.getElementById('advertisements-list').parentElement;
    const candidatesView = document.getElementById('candidates-view');
    const candidatesList = document.getElementById('candidates-list');
    const candidatesViewTitle = document.getElementById('candidates-view-title');
    const backToAdsBtn = document.getElementById('back-to-ads-btn');
    const inviteCodeSpan = document.getElementById('invite-code');
    const regenInviteBtn = document.getElementById('regen-invite-btn');
    const deleteCompanyBtn = document.getElementById('delete-company-btn');

    async function fetchAndDisplayAllData() {
        try {
            const [companyRes, adsRes] = await Promise.all([
                fetch(`/api/company/${selectedCompanyId}`),
                fetch(`/api/people/companies/${selectedCompanyId}/advertisements`, { headers })
            ]);
            const companyData = await companyRes.json();
            const ads = await handleApiResponse(adsRes);
            displayProfile(companyData);
            prefillCompanyForm(companyData);
            displayAdvertisements(ads || []);
        } catch {
            adsListContainer.innerHTML = `<p>Impossible de charger les données.</p>`;
        }
    }

    async function handleApiResponse(response) {
        if (response.status === 401) {
            localStorage.removeItem('people_token');
            window.location.href = '/people/auth';
            throw new Error('Token invalide ou expiré');
        }

        if (response.status === 204) {
            return null;
        }

        const data = await response.json().catch(() => null);

        if (!response.ok) {
            throw new Error(data?.message || 'Erreur de requête');
        }

        return data;
    }

    async function displayProfile(company) {
        document.getElementById('company-name').textContent = `Tableau de bord de ${company.name}`;

        if (!profileContainer) {
            return;
        }

        profileContainer.querySelector('#company-email').textContent = company.email || 'Non renseigné';
        const site = profileContainer.querySelector('#company-website');
        site.textContent = company.website_url || 'Non renseigné';
        site.href = company.website_url || '#';
        profileContainer.querySelector('#company-description').textContent = company.description || 'Non renseignée';
        if (inviteCodeSpan) inviteCodeSpan.textContent = company.invite_code || '—';

        try {
            const meRes = await fetch('/api/people/me', { headers });
            if (meRes.ok) {
                const me = await meRes.json();
                if (deleteCompanyBtn && company.owner_people_id && me?.id !== company.owner_people_id) {
                    deleteCompanyBtn.style.display = 'none';
                }
            }
        } catch (_) { }
    }

    function showElement(el) {
        if (!el) return;
        el.classList.remove('vanish');
        el.classList.add('show');
    }

    function hideElement(el) {
        if (!el) return;
        el.classList.remove('show');
        el.classList.add('vanish');
    }

    function clearErrors(form) {
        form.querySelectorAll('.error-msg').forEach(el => el.textContent = '');
        const formError = form.querySelector('.form-error');
        if (formError) formError.textContent = '';
        form.querySelectorAll('.auth-input').forEach(input => {
            input.classList.remove('invalid');
            input.removeAttribute('aria-invalid');
        });
    }

    function setFieldError(form, name, message) {
        const input = form.querySelector(`[name="${name}"]`);
        if (!input) return;
        const container = input.closest('.input-ctn');
        const err = container ? container.querySelector('.error-msg') : null;
        if (err) err.textContent = message || '';
        input.classList.add('invalid');
        input.setAttribute('aria-invalid', 'true');
    }

    function setGeneralError(form, message) {
        const formError = form.querySelector('.form-error');
        if (formError) formError.textContent = message || '';
    }

    function renderErrors(form, fieldErrors, generalMessage) {
        clearErrors(form);
        if (generalMessage) setGeneralError(form, generalMessage);
        if (fieldErrors) {
            Object.entries(fieldErrors).forEach(([name, msg]) => {
                const first = Array.isArray(msg) ? msg[0] : msg;
                setFieldError(form, name, first);
            });
        }
    }

    function prefillCompanyForm(company) {
        const f = document.getElementById('company-edit-form');
        if (!f) return;
        const set = (id, v) => { const el = document.getElementById(id); if (el) el.value = v || ''; };
        set('co-name', company.name);
        set('co-email', company.email);
        set('co-website', company.website_url);
        set('co-location', company.location);
        set('co-employees', company.employees_number);
        const desc = document.getElementById('co-description');
        if (desc) desc.value = company.description || '';
    }

    regenInviteBtn?.addEventListener('click', async () => {
        const res = await fetch(`/api/people/companies/${selectedCompanyId}/invite/regenerate`, {
            method: 'POST', headers
        });
        if (res.ok) {
            const data = await res.json();
            if (inviteCodeSpan) inviteCodeSpan.textContent = data.invite_code;
        }
    });

    // Open/close modal
    openEditCompanyBtn?.addEventListener('click', () => showElement(editCompanyModal));
    const modalOverlay = editCompanyModal ? editCompanyModal.querySelector('.modal-overlay') : null;
    modalOverlay?.addEventListener('click', () => hideElement(editCompanyModal));
    closeEditCompanyBtn?.addEventListener('click', () => hideElement(editCompanyModal));

    // Submit company form
    const companyForm = document.getElementById('company-edit-form');
    companyForm?.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!companyForm) return;
        clearErrors(companyForm);

        const formData = Object.fromEntries(new FormData(companyForm).entries());

        const fieldErrors = {};
        if (!formData.name || String(formData.name).trim().length < 2) {
            fieldErrors.name = 'Nom requis (min 2 caractères)';
        }
        if (formData.email) {
            const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRe.test(String(formData.email))) {
                fieldErrors.email = 'Email invalide';
            }
        }
        if (formData.website_url) {
            try { new URL(String(formData.website_url)); } catch (_) { fieldErrors.website_url = 'URL invalide'; }
        }
        if (Object.keys(fieldErrors).length) {
            renderErrors(companyForm, fieldErrors, 'Veuillez corriger les erreurs.');
            return;
        }

        const payload = {};
        ['name','email','website_url','description','location','employees_number'].forEach(k => {
            if (formData[k] !== undefined && formData[k] !== null) {
                if (k === 'employees_number' && formData[k] !== '') {
                    payload[k] = parseInt(formData[k], 10);
                } else if (k !== 'employees_number') {
                    payload[k] = formData[k];
                }
            }
        });

        try {
            const res = await fetch(`/api/people/companies/${selectedCompanyId}`, {
                method: 'PATCH',
                headers,
                body: JSON.stringify(payload)
            });
            if (res.ok) {
                hideElement(editCompanyModal);
                fetchAndDisplayAllData();
            } else {
                let data = null;
                try { data = await res.json(); } catch (_) {}
                if (data && data.errors) {
                    renderErrors(companyForm, data.errors, data.message || 'Données invalides');
                } else {
                    renderErrors(companyForm, null, (data && data.message) || 'Erreur lors de la mise à jour.');
                }
            }
        } catch (_) {
            renderErrors(companyForm, null, 'Erreur réseau.');
        }
    });

    deleteCompanyBtn?.addEventListener('click', async () => {
        if (!confirm("Supprimer l'entreprise ? Cette action supprimera aussi les annonces et retirera tous les membres.")) return;
        const res = await fetch(`/api/people/companies/${selectedCompanyId}`, { method: 'DELETE', headers });
        if (res.status === 403) {
            alert('Seul le créateur peut supprimer cette entreprise.');
            return;
        }
        if (res.ok || res.status === 204) {
            localStorage.removeItem('current_company_id');
            window.location.href = '/people/profile';
        } else {
            alert('Suppression impossible.');
        }
    });

    function displayAdvertisements(ads) {
        adsListContainer.innerHTML = '';

        if (!ads?.length) {
            adsListContainer.innerHTML = '<p>Vous n\'avez encore publié aucune annonce.</p>';
            return;
        }

        ads.forEach(ad => {
            const adCard = document.createElement('div');
            adCard.className = 'card';
            adCard.dataset.adId = ad.id;
            adCard.innerHTML = `
                <h3>${ad.name}</h3>
                <p>${ad.description}</p>
                <div class="ad-actions">
                    <button class="view-candidates-btn btn-primary">Voir les candidats</button>
                    <button class="edit-btn btn-secondary">Modifier</button>
                    <button class="delete-btn btn-danger">Supprimer</button>
                </div>
            `;
            adsListContainer.appendChild(adCard);
        });
    }

    function displayCandidates(applications, adName) {
        candidatesList.innerHTML = '';
        candidatesViewTitle.textContent = `Candidats pour l'annonce : ${adName}`;

        if (!applications?.length) {
            candidatesList.innerHTML = '<p>Aucun candidat n\'a postulé à cette annonce.</p>';
            return;
        }

        applications.forEach(app => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <h4>${app.applicant_first_name} ${app.applicant_last_name}</h4>
                <p>Email : ${app.applicant_email}</p>
                <p>Téléphone : ${app.applicant_phone || '—'}</p>
                <p>Localisation : ${app.applicant_city || '—'}${app.applicant_city || app.applicant_country ? ', ' : ''}${app.applicant_country || '—'}</p>
                ${app.cv_path ? `<p><button class="download-cv" data-app-id="${app.id}">Voir le CV</button></p>` : ''}
            `;
            candidatesList.appendChild(card);
        });

        candidatesList.addEventListener('click', async (e) => {
            const btn = e.target.closest('.download-cv');
            if (!btn) return;
            const appId = btn.getAttribute('data-app-id');
            try {
                const res = await fetch(`/api/people/companies/${selectedCompanyId}/applications/${appId}/cv`, { headers });
                if (!res.ok) {
                    alert('Téléchargement impossible (code ' + res.status + ').');
                    return;
                }
                const blob = await res.blob();
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'cv.pdf';
                document.body.appendChild(a);
                a.click();
                a.remove();
                window.URL.revokeObjectURL(url);
            } catch (_) {
                alert('Erreur réseau lors du téléchargement.');
            }
        });
    }

    function showForm(mode = 'create', ad = null) {
        formContainer.style.display = 'block';
        adForm.reset();
        adIdInput.value = '';

        if (mode === 'edit' && ad) {
            formTitle.textContent = 'Modifier une annonce';
            adIdInput.value = ad.id;
            adNameInput.value = ad.name;
            adDescriptionInput.value = ad.description;
            adCountryInput.value = ad.country;
            adCityInput.value = ad.city;
            adRegionInput.value = ad.region;
            adSalaryInput.value = ad.salary;
            adRemoteWorkInput.value = ad.remote_work;
            adJobTypeInput.value = ad.job_type;
        } else {
            formTitle.textContent = 'Créer une annonce';
        }

        adNameInput.focus();
    }

    function hideForm() {
        formContainer.style.display = 'none';
    }

    document.getElementById('show-create-form-btn').addEventListener('click', () => {
        showForm('create');
    });

    document.getElementById('cancel-btn').addEventListener('click', () => {
        hideForm();
    });

    adsListContainer.addEventListener('click', async e => {
        const card = e.target.closest('.card[data-ad-id]');
        if (!card) {
            return;
        }

        const adId = card.dataset.adId;
        const adName = card.querySelector('h3').textContent;

        if (e.target.classList.contains('edit-btn')) {
            try {
                const url = `/api/people/companies/${selectedCompanyId}/advertisements/${adId}`;
                const response = await fetch(url, { headers });
                const ad = await handleApiResponse(response);
                showForm('edit', ad);
            } catch {
                throw new Error(`Erreur lors de la récupération de l'annonce ${adId}`);
            }
        }

        if (e.target.classList.contains('delete-btn')) {
            if (!confirm('Supprimer cette annonce ?')) {
                return;
            }

            try {
                const url = `/api/people/companies/${selectedCompanyId}/advertisements/${adId}`;
                const response = await fetch(url, { method: 'DELETE', headers });
                await handleApiResponse(response);
                fetchAndDisplayAllData();
            } catch {
                throw new Error(`Erreur lors de la suppression de l'annonce ${adId}`);
            }
        }

        if (e.target.classList.contains('view-candidates-btn')) {
            try {
                const url = `/api/people/companies/${selectedCompanyId}/advertisements/${adId}/candidates`;
                const response = await fetch(url, { headers });
                const candidates = await handleApiResponse(response);
                displayCandidates(candidates, adName);
                mainDashboardView.style.display = 'none';
                candidatesView.style.display = 'block';
            } catch {
                throw new Error(`Erreur lors de la récupération des candidats pour l'annonce ${adId}`);
            }
        }
    });

    adForm.addEventListener('submit', async e => {
        e.preventDefault();

        const id = adIdInput.value;
        const isUpdating = !!id;

        const adData = {
            name: adNameInput.value,
            description: adDescriptionInput.value,
            country: adCountryInput.value,
            city: adCityInput.value,
            region: adRegionInput.value,
            salary: parseInt(adSalaryInput.value, 10),
            remote_work: adRemoteWorkInput.value,
            job_type: adJobTypeInput.value
        };

        const url = isUpdating
            ? `/api/people/companies/${selectedCompanyId}/advertisements/${id}`
            : `/api/people/companies/${selectedCompanyId}/advertisements`;
        const method = isUpdating ? 'PUT' : 'POST';

        try {
            const response = await fetch(url, { method, headers, body: JSON.stringify(adData) });
            await handleApiResponse(response);
            hideForm();
            fetchAndDisplayAllData();
        } catch {
            throw new Error('Erreur lors de la sauvegarde de l’annonce');
        }
    });

    backToAdsBtn.addEventListener('click', () => {
        candidatesView.style.display = 'none';
        mainDashboardView.style.display = 'block';
    });

    fetchAndDisplayAllData();
});
