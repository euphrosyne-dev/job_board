const adId = window.location.pathname.split('/').pop();

fetch(`/api/advertisements/${adId}`)
    .then(res => res.json())
    .then(ad => {
        const div = document.getElementById('ad-details');
        div.innerHTML = `
                    <h1>${ad.name}</h1>
                    <p><strong>Description :</strong> ${ad.description}</p>
                    <p><strong>Entreprise :</strong> ${ad.company.name}</p>
                    <p><strong>Pays :</strong> ${ad.country}</p>
                    <p><strong>Région :</strong> ${ad.region}</p>
                    <p><strong>Ville :</strong> ${ad.city}</p>
                    <p><strong>Télétravail :</strong> ${ad.remote_work}</p>
                    <p><strong>Type de contrat :</strong> ${ad.job_type}</p>
                    <p><strong>Salaire :</strong> ${ad.salary} €</p>
                    <p><strong>Publié le :</strong> ${new Date(ad.created_at).toLocaleDateString()}</p>
                `;
    })
    .catch(err => {
        document.getElementById('ad-details').innerHTML = '<p>Annonce introuvable.</p>';
        console.error(err);
    });
