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

    regenInviteBtn?.addEventListener('click', async () => {
        const res = await fetch(`/api/people/companies/${selectedCompanyId}/invite/regenerate`, {
            method: 'POST', headers
        });
        if (res.ok) {
            const data = await res.json();
            if (inviteCodeSpan) inviteCodeSpan.textContent = data.invite_code;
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
