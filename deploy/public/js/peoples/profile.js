document.addEventListener('DOMContentLoaded', async () => {
  const token = localStorage.getItem('people_token');
  if (!token) {
    window.location.href = '/people/auth';
    return;
  }

  const infoEl = document.getElementById('people-info');
  const appsEl = document.getElementById('people-applications');
  const companiesEl = document.getElementById('companies-list');
  const deleteBtnId = 'delete-account-btn';

  try {
    const [meRes, appsRes, companiesRes] = await Promise.all([
      fetch('/api/people/me', { headers: { 'Authorization': 'Bearer ' + token } }),
      fetch('/api/people/applications', { headers: { 'Authorization': 'Bearer ' + token } }),
      fetch('/api/people/companies', { headers: { 'Authorization': 'Bearer ' + token } })
    ]);

    const me = await meRes.json();
    const apps = await appsRes.json();
    const companies = await companiesRes.json();
    companiesEl.innerHTML = '';
    const hasCompany = Array.isArray(companies) && companies.length > 0;
    if (hasCompany) {
      companies.forEach(c => {
        const div = document.createElement('div');
        div.className = 'card';
        div.innerHTML = `
          <h3>${c.name}</h3>
          <p><strong>Annonces:</strong> ${c.advertisements_count || 0}</p>
          <button class="go-dashboard" data-company-id="${c.id}">Gérer sur le dashboard</button>
        `;
        companiesEl.appendChild(div);
      });
    } else {
      companiesEl.innerHTML = '<p>Aucune entreprise.</p>';
    }

    if (hasCompany) {
      const createForm = document.getElementById('create-company-form');
      const joinForm = document.getElementById('join-company-form');
      if (createForm) {
        createForm.style.display = 'none';
        const h3 = createForm.previousElementSibling;
        if (h3 && h3.tagName === 'H3') h3.style.display = 'none';
      }
      if (joinForm) {
        joinForm.style.display = 'none';
        const h3 = joinForm.previousElementSibling;
        if (h3 && h3.tagName === 'H3') h3.style.display = 'none';
      }
    }

    companiesEl.addEventListener('click', async (e) => {
      if (e.target.classList.contains('go-dashboard')) {
        const id = e.target.getAttribute('data-company-id');
        localStorage.setItem('current_company_id', id);
        window.location.href = '/companies/dashboard';
      }
    });


    infoEl.innerHTML = `
      <form id="people-edit-form">
        <label>First name</label><br>
        <input id="e-first-name" value="${me.first_name || ''}"><br>
        <label>Last name</label><br>
        <input id="e-last-name" value="${me.last_name || ''}"><br>
        <label>Email</label><br>
        <input id="e-email" value="${me.email || ''}"><br>
        <label>Password (laisser vide pour ne pas changer)</label><br>
        <input id="e-password" type="password" placeholder="Nouveau mot de passe"><br>
        <label>Gender</label><br>
        <select id="e-gender">
          <option value="MALE" ${me.gender === 'MALE' ? 'selected' : ''}>Male</option>
          <option value="FEMALE" ${me.gender === 'FEMALE' ? 'selected' : ''}>Female</option>
          <option value="UNDEFINED" ${me.gender === 'UNDEFINED' ? 'selected' : ''}>Undefined</option>
        </select><br>
        <label>Birthday</label><br>
        <input id="e-birthday" type="date" value="${(me.birthday || '').toString().substring(0,10)}"><br>
        <label>Country</label><br>
        <input id="e-country" value="${me.country || ''}"><br>
        <label>City</label><br>
        <input id="e-city" value="${me.city || ''}"><br>
        <label>Phone</label><br>
        <input id="e-phone" value="${me.phone || ''}"><br>
        <label>Region</label><br>
        <input id="e-region" value="${me.region || ''}"><br>
        <label>Zip code</label><br>
        <input id="e-zip" value="${me.zip_code || ''}"><br>
        <button type="submit">Enregistrer</button>
        <span id="edit-result"></span>
      </form>
      <br>
      <button id="${deleteBtnId}" style="color:#a00">Supprimer mon compte</button>
    `;

    appsEl.innerHTML = '';
    if (Array.isArray(apps) && apps.length) {
      apps.forEach(app => {
        const ad = app.advertisement;
        const div = document.createElement('div');
        div.innerHTML = `
          <h3>${ad.name}</h3>
          <p><strong>Entreprise:</strong> ${ad.company.name}</p>
          <p><strong>Ville:</strong> ${ad.city} - <strong>Pays:</strong> ${ad.country}</p>
          <p><strong>CV fourni:</strong> ${app.cv_path ? 'Oui' : 'Non'}</p>
          <button class="cancel-apply" data-ad-id="${ad.id}">Annuler ma candidature</button>
          <hr>
        `;
        appsEl.appendChild(div);
      });
    } else {
      appsEl.innerHTML = '<p>Aucune candidature pour le moment.</p>';
    }

    document.getElementById('people-edit-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const body = {
        first_name: document.getElementById('e-first-name').value,
        last_name: document.getElementById('e-last-name').value,
        email: document.getElementById('e-email').value,
        gender: document.getElementById('e-gender').value,
        birthday: document.getElementById('e-birthday').value,
        country: document.getElementById('e-country').value,
        city: document.getElementById('e-city').value,
        phone: document.getElementById('e-phone').value,
        region: document.getElementById('e-region').value,
        zip_code: document.getElementById('e-zip').value,
      };
      const password = document.getElementById('e-password').value;
      if (password) body.password = password;

      const res = await fetch('/api/people/me', {
        method: 'PATCH',
        headers: {
          'Authorization': 'Bearer ' + token,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      });
      const editResult = document.getElementById('edit-result');
      if (res.ok) {
        editResult.textContent = 'Profil mis à jour.';
      } else {
        editResult.textContent = 'Erreur lors de la mise à jour.';
      }
    });

    appsEl.addEventListener('click', async (e) => {
      if (e.target.classList.contains('cancel-apply')) {
        const adId = e.target.getAttribute('data-ad-id');
        const res = await fetch(`/api/advertisements/${adId}/apply`, {
          method: 'DELETE',
          headers: { 'Authorization': 'Bearer ' + token }
        });
        if (res.ok) {
          e.target.closest('div').remove();
        }
      }
    });

    document.getElementById(deleteBtnId).addEventListener('click', async () => {
      if (!confirm('Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est définitive.')) return;
      const res = await fetch('/api/people/me', {
        method: 'DELETE',
        headers: { 'Authorization': 'Bearer ' + token }
      });
      if (res.ok) {
        localStorage.removeItem('people_token');
        window.location.href = '/people/auth';
      }
    });
  } catch (e) {
    infoEl.innerHTML = '<p>Erreur lors du chargement des informations.</p>';
    appsEl.innerHTML = '';
    if (companiesEl) companiesEl.innerHTML = '';
  }

  document.getElementById('create-company-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const res = await fetch('/api/people/companies', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + token,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: document.getElementById('c-name').value,
        location: document.getElementById('c-location').value
      })
    });
    const target = document.getElementById('create-company-result');
    if (res.ok) {
      target.textContent = 'Entreprise créée';
      window.location.reload();
    } else {
      target.textContent = 'Erreur lors de la création';
    }
  });

  document.getElementById('join-company-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const res = await fetch('/api/people/companies/join', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + token,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ invite_code: document.getElementById('invite-code').value })
    });
    const target = document.getElementById('join-company-result');
    if (res.ok) {
      target.textContent = 'Rejoint avec succès';
      window.location.reload();
    } else {
      target.textContent = 'Code invalide';
    }
  });
});
