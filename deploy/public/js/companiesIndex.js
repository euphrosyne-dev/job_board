fetch('/api/companies')
    .then(response => response.json())
    .then(data => {
        const container = document.querySelector('#companies_list');
        data.forEach(companies => {
            const div = document.createElement('div');
            div.innerHTML = `
                <h2><strong>Nom de l'entreprise:</strong> ${companies.name}</h2>
                <p><strong>Description d'entreprise:</strong> ${companies.description}</p>
                <p><strong>Emplacement:</strong> ${companies.location}</p>
                <p><strong>Nombre de salariés:</strong> ${companies.employees_number}</p>
                <p><strong>Description:</strong> ${companies.description}</p>  
                <a href="/companies/${companies.companyId}">
                    <button>Learn More</button>
                </a>              
                <hr>
                `;
            container.appendChild(div);
        });
    })
    .catch(error => console.error('Erreur API:', error));
