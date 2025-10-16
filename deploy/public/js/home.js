document.addEventListener('DOMContentLoaded', () => {
    const homeContainer = document.getElementById('home');
    const adsContainer = document.querySelector('.ads');
    const adDetails = document.getElementById('ad-details');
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

    function loadAds() {
        fetch('/api/advertisements')
            .then(response => response.json())
            .then(data => {
                adsContainer.innerHTML = '';
                data.forEach(ad => {
                    const div = document.createElement('div');
                    div.innerHTML = `
                        <div class="ads-container">
                            <h2>${ad.name}</h2>
                            <p class="highlight-2">${ad.company.name}</p>
                            <p>${ad.city} - ${ad.country}</p>
                            <p class="highlight-3">${ad.salary}€ / mois - ${ad.job_type}</p>
                            <button class="learn-more" id="highlight-button" data-id="${ad.id}">Voir plus</button>
                            <hr>
                        </div>
                    `;
                    adsContainer.appendChild(div);
                });
                show(adsContainer);
                show(homeContainer);
                hide(adDetails);
                hide(backBtn);
                hide(BtnFiller);
            })
            .catch(error => console.error('Erreur API:', error));
    }

    function loadAdDetails(id) {
        fetch(`/api/advertisements/${id}`)
            .then(res => res.json())
            .then(ad => {
                const peopleToken = localStorage.getItem('people_token');
                adDetails.innerHTML = `  
                    <div id="ad-head"><h1>${ad.name}</h1><p class="highlight-3">Salaire :</strong> ${ad.salary} €</p></div>
                    <p>Description :</strong> ${ad.description}</p>
                    <div id="ad-info">
                        <p>Entreprise :</strong> ${ad.company.name}</p>
                        <p>Pays :</strong> ${ad.country}</p>
                        <p>Région :</strong> ${ad.region}</p>
                        <p>Ville :</strong> ${ad.city}</p>
                        <p>Télétravail :</strong> ${ad.remote_work}</p>
                        <p>Type de contrat :</strong> ${ad.job_type}</p>
                    </div>               
                    <p>Publié le :</strong> ${new Date(ad.created_at).toLocaleDateString()}</p>
                    ${peopleToken ? `
                    <hr>
                    <h3>Postuler</h3>
                    <form id="apply-form">
                        <div id="cv-container">
                            <span class="file-text">📎 Importer un CV</span>
                            <input type="file" id="cv" name="cv" accept=".pdf,.doc,.docx" />
                        </div>
                                            
                      <button type="submit" id="highlight-button">Envoyer la candidature</button>
                    </form>
                    <div id="apply-result"></div>
                    ` : ''}
                `;
                hide(adsContainer);
                hide(homeContainer);
                show(adDetails);
                show(backBtn);
                show(BtnFiller);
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
                            result.textContent = 'Candidature envoyée avec succès.';
                        } else {
                            result.textContent = 'Erreur lors de l’envoi de la candidature.';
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
