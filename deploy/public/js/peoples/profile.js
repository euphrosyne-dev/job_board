document.addEventListener('DOMContentLoaded', async () => {
  const token = localStorage.getItem('people_token');
  if (!token) {
    window.location.href = '/people/auth';
    return;
  }

  const infoEl = document.getElementById('people-info');
  const appsEl = document.getElementById('people-applications');
  const companiesEl = document.getElementById('companies-list');
  const editModal = document.getElementById('edit-modal');
  const openEditBtn = document.getElementById('open-edit-modal');
  const closeEditBtn = document.getElementById('close-edit-modal');
  const openCompanyBtn = document.getElementById('open-company-modal');
  const companyModal = document.getElementById('company-modal');
  const editOverlay = editModal ? editModal.querySelector('.modal-overlay') : null;
  const companyOverlay = companyModal ? companyModal.querySelector('.modal-overlay') : null;
  const closeCompany1 = document.getElementById('close-company-modal-1');
  const closeCompany2 = document.getElementById('close-company-modal-2');
  const logoutBtn = document.getElementById('logout-btn');
  const deleteBtn = document.getElementById('delete-account-btn');

  function showElement(element) {
    if (!element) {
      return;
    }
    element.classList.remove('vanish');
    element.classList.add('show');
  }

  function hideElement(element) {
    if (!element) {
      return;
    }
    element.classList.remove('show');
    element.classList.add('vanish');
  }

  if (openEditBtn && editModal) {
    openEditBtn.addEventListener('click', function () { showElement(editModal); });
  }
  if (closeEditBtn && editModal) {
    closeEditBtn.addEventListener('click', function () { hideElement(editModal); });
  }
  if (editOverlay && editModal) {
    editOverlay.addEventListener('click', function () { hideElement(editModal); });
  }
  if (openCompanyBtn && companyModal) {
    openCompanyBtn.addEventListener('click', function () { showElement(companyModal); });
  }
  if (closeCompany1 && companyModal) {
    closeCompany1.addEventListener('click', function () { hideElement(companyModal); });
  }
  if (closeCompany2 && companyModal) {
    closeCompany2.addEventListener('click', function () { hideElement(companyModal); });
  }
  if (companyOverlay && companyModal) {
    companyOverlay.addEventListener('click', function () { hideElement(companyModal); });
  }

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


    companiesEl.addEventListener('click', async (e) => {
      if (e.target.classList.contains('go-dashboard')) {
        const id = e.target.getAttribute('data-company-id');
        localStorage.setItem('current_company_id', id);
        window.location.href = '/companies/dashboard';
      }
    });


    infoEl.innerHTML = '';

    // Pré-remplir la modale existante (markup dans Blade)

    // Pré-remplir le modal
    function setValueById(inputId, value) {
      const input = document.getElementById(inputId);
      if (!input) {
        return;
      }
      input.value = value || '';
    }
    setValueById('e-first-name', me.first_name);
    setValueById('e-last-name', me.last_name);
    setValueById('e-email', me.email);
    setValueById('e-birthday', (me.birthday || '').toString().substring(0,10));
    setValueById('e-country', me.country);
    setValueById('e-city', me.city);
    setValueById('e-phone', me.phone);
    setValueById('e-region', me.region);
    setValueById('e-zip', me.zip_code);
    const genderSel = document.getElementById('e-gender');
    if (genderSel) genderSel.value = me.gender || 'UNDEFINED';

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
      const form = e.currentTarget;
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
      if (res.ok) {
        // recharge pour refléter les infos
        window.location.reload();
      } else {
        // afficher erreurs serveur
        const data = await res.json().catch(() => null);
        const setErr = (name, msg) => {
          const input = form.querySelector(`[name="${name}"]`);
          if (!input) return;
          const container = input.closest('.input-ctn');
          const em = container ? container.querySelector('.error-msg') : null;
          if (em) em.textContent = Array.isArray(msg) ? msg[0] : (msg || 'Champ invalide');
          input.classList.add('invalid');
        };
        const formErr = form.querySelector('.form-error');
        if (data?.errors) {
          Object.entries(data.errors).forEach(([k, v]) => setErr(k, v));
          if (formErr) formErr.textContent = data.message || 'Données invalides';
        } else if (formErr) {
          formErr.textContent = data?.message || 'Erreur lors de la mise à jour.';
        }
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

    // suppression du compte: listener déplacé en bas (hors try) pour s'attacher même en cas d'échec des fetch initiaux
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

  // Déconnexion
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      try {
        await fetch('/api/people/logout', {
          method: 'POST',
          headers: { 'Authorization': 'Bearer ' + token }
        });
      } catch (_) {}
      localStorage.removeItem('people_token');
      document.cookie = 'people_token=; Path=/; Max-Age=0; SameSite=Lax';
      window.location.href = '/people/auth';
    });
  }
  if (deleteBtn) {
    deleteBtn.addEventListener('click', async () => {
      if (!confirm('Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est définitive.')) return;
      const res = await fetch('/api/people/me', {
        method: 'DELETE',
        headers: { 'Authorization': 'Bearer ' + token }
      });
      if (res.ok) {
        localStorage.removeItem('people_token');
        document.cookie = 'people_token=; Path=/; Max-Age=0; SameSite=Lax';
        window.location.href = '/people/auth';
      }
    });
  }
});
