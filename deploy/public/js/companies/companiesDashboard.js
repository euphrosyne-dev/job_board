document.addEventListener('DOMContentLoaded', function () {

    const token = localStorage.getItem('token');

    if (!token) {
        window.location.href = '/companies/auth';
        return;
    }

    const headers = {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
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

    async function fetchAndDisplayAllData() {
        try {
            const response = await fetch('/api/me', { method: 'GET', headers });
            const companyData = await handleApiResponse(response);

            displayProfile(companyData);
            const adsArg = companyData?.advertisements || [];
            displayAdvertisements(adsArg);
        } catch (error) {
            console.error("Erreur lors de la récupération des données initiales:", error);
            adsListContainer.innerHTML = `<p style="color: red;">Impossible de charger les données. Veuillez vous reconnecter.</p>`;
        }
    }

    async function handleApiResponse(response) {
        if (response.status === 401) {
            localStorage.removeItem('token');
            window.location.href = '/companies/auth';
            throw new Error('Token invalide ou expiré');
        }
        if (!response.ok) {
            const errorData = await response.json();
            console.error('Erreur API:', errorData);
            throw new Error(errorData.message || 'La réponse du réseau n\'était pas ok');
        }

        if (response.status === 204) {
            return null;
        }
        return await response.json();
    }

    function displayProfile(company) {
        document.getElementById('company-name').textContent = `Tableau de bord de ${company.name}`;
        if (profileContainer) {
            profileContainer.innerHTML = `
            <h3>Profil de l'entreprise</h3>
            <p><strong>Email :</strong> ${company.email || 'Non renseigné'}</p>
            <p><strong>Site web :</strong> ${company.website_url || 'Non renseigné'}</p>
            <p><strong>Description :</strong> ${company.description || 'Non renseignée'}</p>
        `;
        } else {
            console.warn("L'élément avec l'ID 'profile-section' est introuvable dans le HTML.");
        }
    }

    function displayAdvertisements(ads) {
        adsListContainer.innerHTML = '';
        if (ads && ads.length > 0) {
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
        } else {
            adsListContainer.innerHTML = '<p>Vous n\'avez encore publié aucune annonce.</p>';
        }
    }

    function displayCandidates(candidates, adName) {
        candidatesList.innerHTML = '';
        candidatesViewTitle.textContent = `Candidats pour l'annonce : ${adName}`;
        if (candidates && candidates.length > 0) {
            candidates.forEach(candidate => {
                const candidateCard = document.createElement('div');
                candidateCard.className = 'card';
                candidateCard.innerHTML = `
                    <h4>${candidate.first_name} ${candidate.last_name}</h4>
                    <p>Email : ${candidate.email}</p>
                `;
                candidatesList.appendChild(candidateCard);
            });
        } else {
            candidatesList.innerHTML = '<p>Aucun candidat n\'a postulé à cette annonce pour le moment.</p>';
        }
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

    document.getElementById('show-create-form-btn').addEventListener('click', () => showForm('create'));
    document.getElementById('cancel-btn').addEventListener('click', hideForm);
    adsListContainer.addEventListener('click', async function (event) {
        const adCard = event.target.closest('.card[data-ad-id]');
        if (!adCard) return;
        const adId = adCard.dataset.adId;
        const adName = adCard.querySelector('h3').textContent;


        if (event.target.classList.contains('edit-btn')) {
            try {
                const response = await fetch(`/api/advertisements/${adId}`, { headers });
                const ad = await handleApiResponse(response);
                showForm('edit', ad);
            } catch (error) {
                console.error(`Erreur lors de la récupération de l'annonce ${adId}:`, error);
            }
        }

        if (event.target.classList.contains('delete-btn')) {
            if (confirm('Êtes-vous sûr de vouloir supprimer cette annonce ?')) {
                try {
                    const response = await fetch(`/api/advertisements/${adId}`, { method: 'DELETE', headers });
                    await handleApiResponse(response);
                    fetchAndDisplayAllData();
                } catch (error) {
                    console.error(`Erreur lors de la suppression de l'annonce ${adId}:`, error);
                }
            }
        }
                if (event.target.classList.contains('view-candidates-btn')) {
            try {
                const response = await fetch(`/api/advertisements/${adId}/candidates`, { headers });
                const candidates = await handleApiResponse(response);

                displayCandidates(candidates, adName);

                mainDashboardView.style.display = 'none';
                candidatesView.style.display = 'block';

            } catch (error) {
                console.error(`Erreur lors de la récupération des candidats pour l'annonce ${adId}:`, error);
                alert('Impossible de charger les candidats.');
            }
        }

    });

    adForm.addEventListener('submit', async function (event) {
        event.preventDefault();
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
            job_type: adJobTypeInput.value,
        };

        const url = isUpdating ? `/api/advertisements/${id}` : '/api/advertisements';
        const method = isUpdating ? 'PUT' : 'POST';

        try {
            const response = await fetch(url, { method, headers, body: JSON.stringify(adData) });
            await handleApiResponse(response);
            hideForm();
            fetchAndDisplayAllData();
        } catch (error) {
            console.error("Erreur lors de l'enregistrement de l'annonce:", error);
            alert("Une erreur est survenue. Vérifiez la console pour plus de détails.");
        }
    });

    backToAdsBtn.addEventListener('click', () => {
        candidatesView.style.display = 'none';
        mainDashboardView.style.display = 'block';
    });

    fetchAndDisplayAllData();
});
