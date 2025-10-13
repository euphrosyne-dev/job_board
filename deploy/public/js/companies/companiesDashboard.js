document.addEventListener('DOMContentLoaded', function() {

    const token = localStorage.getItem('token');

    if (!token) {

        window.location.href = '/companies/auth'; 
        return;
    }

    fetch('/api/me', {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
            'Authorization': `Bearer ${token}`
        }
    })
    .then(response => {
        if (response.status === 401) {
            localStorage.removeItem('token');
            window.location.href = '/companies/auth';
            throw new Error('Token invalide ou expiré');
        }
        if (!response.ok) {
            throw new Error('La réponse du réseau n\'était pas ok');
        }
        return response.json();
    })
    .then(companyData => {
        
        document.getElementById('company-name').textContent = `Tableau de bord de ${companyData.name}`;

        const adsContainer = document.getElementById('advertisements-list');
        adsContainer.innerHTML = '';

        if (companyData.advertisements && companyData.advertisements.length > 0) {
            companyData.advertisements.forEach(ad => {
                const adCard = document.createElement('div');
                adCard.className = 'ad-card';
                adCard.innerHTML = `
                    <h3>${ad.title}</h3>
                    <p>${ad.description}</p>
                `;
                adsContainer.appendChild(adCard);
            });
        } else {
            adsContainer.innerHTML = '<p>Vous n\'avez encore publié aucune annonce.</p>';
        }
    })
    .catch(error => {
        console.error("Une erreur s'est produite lors de la récupération des données:", error);
    });
});
