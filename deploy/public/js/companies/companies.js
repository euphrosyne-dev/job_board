document.addEventListener('DOMContentLoaded', () => {
    const companiesContainer = document.querySelector('#companies_list');
    const companyDetails = document.getElementById('company_details');
    const backBtn = document.getElementById('back-to-list');

    function show(el) {
        el.classList.remove('vanish');
        el.classList.add('show');
    }

    function hide(el) {
        el.classList.remove('show');
        el.classList.add('vanish');
    }

    function loadCompanies() {
        fetch('/api/companies')
            .then(response => response.json())
            .then(data => {
                companiesContainer.innerHTML = '';
                data.forEach(company => {
                    const div = document.createElement('div');
                    div.innerHTML = `
                        <div class="companies-container">
                            <h2>${company.name}</h2>
                            <p>Description: ${company.description}</p>
                            <p class=highlight-4>Emplacement: ${company.location}</p>
                            <p>${company.employees_number} salariés</p>
                            <button class="learn-more" data-id="${company.id}">Voir plus</button>
                        </div>
                        <hr>
                    `;
                    companiesContainer.appendChild(div);
                });
                show(companiesContainer);
                hide(companyDetails);
                hide(backBtn);
            })
            .catch(error => console.error('Erreur API:', error));
    }

    function loadCompanyDetails(id) {
        fetch(`/api/company/${id}`)
            .then(response => response.json())
            .then(data => {
                companyDetails.innerHTML = `
                    <h1>${data.name}</h1>
                    <p>Description :</strong> ${data.description}</p>
                    <p>Activités :</strong> ${data.activities}</p>
                    <p>Emplacement :</strong> ${data.location}</p>
                    <p>Nombre de salariés :</strong> ${data.employees_number}</p>
                    <p>Email :</strong> ${data.email}</p>
                    <p>Site web :</strong> <a href="${data.website_url}" target="_blank">${data.website_url}</a></p>
                    <p>Note :</strong> ${data.rating}</p>
                    <hr>
                `;
                hide(companiesContainer);
                show(companyDetails);
                show(backBtn);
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
