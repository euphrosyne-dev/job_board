fetch('/api/advertisements')
    .then(response => response.json())
    .then(data => {
        const container = document.querySelector('.ads');
        data.forEach(ad => {
            const div = document.createElement('div');
            div.innerHTML = `
                <h2><strong>Nom de l'annonce:</strong> ${ad.name}</h2>
                <p><strong>Description de l'annonce:</strong> ${ad.description}</p>
                <p><strong>Ville de l'annonce:</strong> ${ad.city}</p>
                <p><strong>Entreprise qui poste l'annonce:</strong> ${ad.company.name}</p>
                <a href="/ads/${ad.id}">
                    <button>Learn More</button>
                </a>
                <hr>
                `;
            container.appendChild(div);
        });
    })
    .catch(error => console.error('Erreur API:', error));
