const companyId = window.location.pathname.split('/').pop();

fetch(`/api/company/${companyId}`)
    .then(response => response.json())
    .then(data => {
        const container = document.querySelector('#company_details');
        const div = document.createElement('div');
        div.innerHTML = `
                <h2><strong>Nom de l'entreprise:</strong> ${data.name}</h2>
                <p><strong>Description d'entreprise:</strong> ${data.description}</p>
                <p><strong>Emplacement:</strong> ${data.location}</p>
                <p><strong>Nombre de salariés:</strong> ${data.employees_number}</p>
                <p><strong>Description:</strong> ${data.description}</p>                
                <hr>
                `;
        container.appendChild(div);
    })
    .catch(error => console.error('Erreur API:', error));
