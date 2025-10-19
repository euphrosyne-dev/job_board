document.addEventListener('DOMContentLoaded', () => {
    const companiesContainer = document.querySelector('#companies_list');
    const companyDetails = document.getElementById('company_details');
    const backBtn = document.getElementById('back-to-list');
    const BtnFiller = document.getElementById('button-filler');

    function show(el) {
        el.classList.remove('vanish');
        el.classList.add('show');
    }

    function hide(el) {
        el.classList.remove('show');
        el.classList.add('vanish');
    }

    // Retourne la valeur texte nettoyée ou un fallback lisible
    function textOr(value, fallback = 'Non renseigné') {
        if (value === null || value === undefined) return fallback;
        const str = String(value).trim();
        if (!str || str.toLowerCase() === 'null' || str.toLowerCase() === 'undefined') return fallback;
        return str;
    }

    // Transforme "activities" en tableau de chaînes propre
    function normalizeActivities(value) {
        if (Array.isArray(value)) {
            return value.filter(Boolean);
        }
        if (typeof value === 'string') {
            try {
                const parsed = JSON.parse(value);
                if (Array.isArray(parsed)) return parsed.filter(Boolean);
            } catch (_) {}
            return value.split(',').map(s => s.trim()).filter(Boolean);
        }
        return [];
    }

    function loadCompanies() {
        fetch('/api/companies')
            .then(response => response.json())
            .then(data => {
                companiesContainer.innerHTML = '';
                data.forEach(company => {
                    const div = document.createElement('div');
                    div.innerHTML = `
                        <div class="fade-in">
                            <div class="companies-container">
                                <h2>${company.name}</h2>
                                <h3>Emplacement: ${company.location}</h3>
                                <p>Description: ${company.description}</p>
                                <p>${company.employees_number} salariés</p>
                                <button class="learn-more" id="highlight-button" data-id="${company.id}">Voir plus</button>
                            </div>
                            <hr>
                        </div>
                    `;
                    companiesContainer.appendChild(div);
                });
                show(companiesContainer);
                hide(companyDetails);
                hide(backBtn);
                hide(BtnFiller);
            })
            .catch(error => console.error('Erreur API:', error));
    }

    function loadCompanyDetails(id) {
        fetch(`/api/company/${id}`)
            .then(response => response.json())
            .then(data => {
                const activities = normalizeActivities(data.activities);
                const name = textOr(data.name, 'Entreprise');
                const rating = textOr(data.rating, '—');
                const location = textOr(data.location, 'Localisation inconnue');
                const description = textOr(data.description, 'Aucune description');
                const employees = textOr(data.employees_number, '—');
                const email = textOr(data.email, 'Non renseigné');
                const website = textOr(data.website_url, 'Non renseigné');
                const websiteHtml = (website && website !== 'Non renseigné')
                    ? `<a class="highlight-4" href="${website}" target="_blank" rel="noopener noreferrer">${website}</a>`
                    : `<span class="highlight-4">Non renseigné</span>`;
                companyDetails.innerHTML = `
                    <div class="fade-in" id="company_details">
                        <div id="comp-head">
                            <h1>${name}</h1><p class="highlight-3">Note: ${rating}</p>
                        </div>
                        <h2>${location}</h2>
                        <div id="activities">
                            <h3>Activités :</h3>
                            <div class="highlight-4">
                                ${activities.length
                                    ? activities.map(act => `<span class="tag">${act}</span>`).join(', ')
                                    : '<span class="tag">Aucune activité spécifiée</span>'}
                            </div>
                        </div>
                        <p>Description: ${description}</p>
                        <p>Nombre de salariés: ${employees}</p>
                        <p>Email: ${email}</p>
                        <p>Site web: ${websiteHtml}</p>
                        <hr>
                    </div>
                `;
                hide(companiesContainer);
                show(companyDetails);
                show(backBtn);
                show(BtnFiller);
                history.pushState({ id: data.id }, '', `/companies/${data.id}`);
            })
            .catch(error => {
                companyDetails.innerHTML = '<p>Entreprise introuvable.</p>';
                console.error('Erreur API:', error);
            });
    }

    companiesContainer.addEventListener('click', e => {
        if (e.target.classList.contains('learn-more')) {
            loadCompanyDetails(e.target.dataset.id);
        }
    });

    backBtn.addEventListener('click', () => {
        history.pushState({}, '', '/companies');
        loadCompanies();
    });

    window.addEventListener('popstate', e => {
        if (e.state && e.state.id) {
            loadCompanyDetails(e.state.id);
        } else {
            loadCompanies();
        }
    });

    const currentId = window.location.pathname.split('/').pop();
    const isCompaniesDetail = window.location.pathname.startsWith('/companies/');
    const isNumericId = /^\d+$/.test(currentId);
    if (isCompaniesDetail && isNumericId) {
        loadCompanyDetails(currentId);
    } else {
        loadCompanies();
    }
});
