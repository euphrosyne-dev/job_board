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
                        <h2><strong>Nom de l'entreprise :</strong> ${company.name}</h2>
                        <p><strong>Description :</strong> ${company.description}</p>
                        <p><strong>Emplacement :</strong> ${company.location}</p>
                        <p><strong>Nombre de salariés :</strong> ${company.employees_number}</p>
                        <button class="learn-more" data-id="${company.id}">Learn More</button>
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
                    <p><strong>Description :</strong> ${data.description}</p>
                    <p><strong>Activités :</strong> ${data.activities}</p>
                    <p><strong>Emplacement :</strong> ${data.location}</p>
                    <p><strong>Nombre de salariés :</strong> ${data.employees_number}</p>
                    <p><strong>Email :</strong> ${data.email}</p>
                    <p><strong>Site web :</strong> <a href="${data.website_url}" target="_blank">${data.website_url}</a></p>
                    <p><strong>Note :</strong> ${data.rating}</p>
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
