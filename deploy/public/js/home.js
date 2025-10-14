document.addEventListener('DOMContentLoaded', () => {
    const adsContainer = document.querySelector('.ads');
    const adDetails = document.getElementById('ad-details');
    const backBtn = document.getElementById('back-to-list');

    function show(el) {
        el.classList.remove('vanish');
        el.classList.add('show');
    }

    function hide(el) {
        el.classList.remove('show');
        el.classList.add('vanish');
    }

    function loadAds() {
        fetch('/api/advertisements')
            .then(response => response.json())
            .then(data => {
                adsContainer.innerHTML = '';
                data.forEach(ad => {
                    const div = document.createElement('div');
                    div.innerHTML = `
                        <h2><strong>${ad.name}</strong></h2>
                        <p>${ad.city} - ${ad.company.name}</p>
                        <button class="learn-more" data-id="${ad.id}">Learn More</button>
                        <hr>
                    `;
                    adsContainer.appendChild(div);
                });
                show(adsContainer);
                hide(adDetails);
                hide(backBtn);
            })
            .catch(error => console.error('Erreur API:', error));
    }

    function loadAdDetails(id) {
        fetch(`/api/advertisements/${id}`)
            .then(res => res.json())
            .then(ad => {
                const peopleToken = localStorage.getItem('people_token');
                adDetails.innerHTML = `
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
                    ${peopleToken ? `
                    <hr>
                    <h3>Postuler</h3>
                    <form id="apply-form">
                      <input type="file" id="cv" name="cv" accept=".pdf,.doc,.docx" />
                      <button type="submit">Envoyer la candidature</button>
                    </form>
                    <div id="apply-result"></div>
                    ` : ''}
                `;
                hide(adsContainer);
                show(adDetails);
                show(backBtn);
                history.pushState({ id: ad.id }, '', `/ads/${ad.id}`);

                if (peopleToken) {
                    const form = document.getElementById('apply-form');
                    form.addEventListener('submit', async (e) => {
                        e.preventDefault();
                        const fd = new FormData();
                        const file = document.getElementById('cv').files[0];
                        if (file) fd.append('cv', file);
                        const res = await fetch(`/api/advertisements/${id}/apply`, {
                            method: 'POST',
                            headers: { 'Authorization': 'Bearer ' + peopleToken },
                            body: fd,
                        });
                        const result = document.getElementById('apply-result');
                        if (res.ok) {
                            const data = await res.json();
                            result.textContent = 'Candidature envoyée.';
                        } else {
                            result.textContent = 'Erreur lors de la candidature.';
                        }
                    });
                }
            })
            .catch(error => {
                adDetails.innerHTML = '<p>Annonce introuvable.</p>';
                console.error(error);
            });
    }

    adsContainer.addEventListener('click', e => {
        if (e.target.classList.contains('learn-more')) {
            loadAdDetails(e.target.dataset.id);
        }
    });

    backBtn.addEventListener('click', () => {
        history.pushState({}, '', '/');
        loadAds();
    });

    window.addEventListener('popstate', e => {
        if (e.state && e.state.id) {
            loadAdDetails(e.state.id);
        } else {
            loadAds();
        }
    });

    const currentId = window.location.pathname.split('/').pop();
    if (window.location.pathname.startsWith('/ads/') && currentId) {
        loadAdDetails(currentId);
    } else {
        loadAds();
    }
});
