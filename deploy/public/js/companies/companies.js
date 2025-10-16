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
                companyDetails.innerHTML = `
                    <div class="fade-in" id="company_details">
                        <div id="comp-head">           
                            <h1>${data.name}</h1><p class="highlight-3">Note: ${data.rating}</p>
                        </div>
                        <h2>${data.location}</h2>
                        <div id="activities">
                            <h3>Activités:</h3> <p class="highlight-4">${data.activities}</p>
                        </div>           
                        <p>Description: ${data.description}</p>
                        <p>Nombre de salariés: ${data.employees_number}</p>
                        <p>Email: ${data.email}</p>
                        <p>Site web: <a class="highlight-4" href="${data.website_url}" target="_blank">${data.website_url}</a></p>
                        <hr>
                    </div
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
