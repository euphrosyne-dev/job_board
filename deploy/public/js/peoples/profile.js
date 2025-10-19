document.addEventListener('DOMContentLoaded', async () => {
  const pathname = window.location.pathname.replace(/\/+$/, ''); // À suprprimer si on appelle profile.js depuis profile.blade.php
  if (pathname === '/people/auth') {
    return;
  }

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

  function clearErrors(form) {
    form.querySelectorAll('.error-msg').forEach(function (el) { el.textContent = ''; });
    const formError = form.querySelector('.form-error');
    if (formError) {
      formError.textContent = '';
    }
    form.querySelectorAll('.auth-input').forEach(function (input) {
      input.classList.remove('invalid');
      input.removeAttribute('aria-invalid');
    });
  }

  function setGeneralError(form, message) {
    const formError = form.querySelector('.form-error');
    if (formError) {
      formError.textContent = message || '';
    }
  }

  function setFieldErrorByName(form, fieldName, message) {
    const input = form.querySelector('[name="' + fieldName + '"]');
    if (!input) {
      return;
    }
    const container = input.closest('.input-ctn');
    const err = container ? container.querySelector('.error-msg') : null;
    if (err) {
      err.textContent = message || '';
    }
    input.classList.add('invalid');
    input.setAttribute('aria-invalid', 'true');
  }

  function clearFieldErrorByName(form, fieldName) {
    const input = form.querySelector('[name="' + fieldName + '"]');
    if (!input) {
      return;
    }
    const container = input.closest('.input-ctn');
    const err = container ? container.querySelector('.error-msg') : null;
    if (err) {
      err.textContent = '';
    }
    input.classList.remove('invalid');
    input.removeAttribute('aria-invalid');
  }

  function renderErrors(form, fieldErrors, generalMessage) {
    clearErrors(form);
    if (generalMessage) {
      setGeneralError(form, generalMessage);
    }
    if (fieldErrors) {
      Object.entries(fieldErrors).forEach(function ([name, message]) {
        const firstMessage = Array.isArray(message) ? message[0] : message;
        setFieldErrorByName(form, name, firstMessage);
      });
    }
  }

  function validateEmail(value) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(value).toLowerCase());
  }

  function isValidPassword(password) {
    if (!password || String(password).length < 6) {
      return false;
    }
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasDigit = /\d/.test(password);
    return hasUpper && hasLower && hasDigit;
  }

  function isAtLeast16YearsOld(dateStr) {
    if (!dateStr) {
      return false;
    }
    const birthDate = new Date(dateStr);
    if (Number.isNaN(birthDate.getTime())) {
      return false;
    }
    const today = new Date();
    const sixteenYearsAgo = new Date(today.getFullYear() - 16, today.getMonth(), today.getDate());
    return birthDate <= sixteenYearsAgo;
  }

  function isValidPhoneFR(value) {
    if (!value) {
      return true;
    }
    const re = /^(?:\+33|0)[1-9](?:[ .-]?\d{2}){4}$/;
    return re.test(String(value));
  }

  function isValidZipFR(value) {
    if (!value) {
      return true;
    }
    const re = /^\d{5}$/;
    return re.test(String(value));
  }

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


    if (infoEl) {
      infoEl.innerHTML = '';
    }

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
          <div id="application-container">
            <h3 class="highlight-4">${ad.name}</h3>
            <p><strong>Entreprise:</strong> ${ad.company.name}</p>
            <p><strong>Ville:</strong> ${ad.city} - <strong>Pays:</strong> ${ad.country}</p>
            <p><strong>CV fourni:</strong> ${app.cv_path ? 'Oui' : 'Non'}</p>
            <button class="cancel-apply" data-ad-id="${ad.id}">Annuler ma candidature</button>
          </div>
        `;
        appsEl.appendChild(div);
      });
    } else {
      appsEl.innerHTML = '<p>Aucune candidature pour le moment.</p>';
    }

    const editForm = document.getElementById('people-edit-form');
    if (editForm) {
      editForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        clearErrors(editForm);

        const formData = Object.fromEntries(new FormData(editForm).entries());
        const errors = {};

        if (!formData.first_name || formData.first_name.trim().length < 2) {
          errors.first_name = 'Prénom requis (min 2 caractères)';
        }
        if (!formData.last_name || formData.last_name.trim().length < 2) {
          errors.last_name = 'Nom requis (min 2 caractères)';
        }
        if (!formData.email || !validateEmail(formData.email)) {
          errors.email = 'Email invalide';
        }
        if (!formData.gender) {
          errors.gender = 'Sélectionnez un genre';
        }
        if (!formData.birthday) {
          errors.birthday = 'Date de naissance requise';
        } else if (!isAtLeast16YearsOld(formData.birthday)) {
          errors.birthday = 'Vous devez avoir au moins 16 ans';
        }
        if (!formData.country || formData.country.trim().length < 2) {
          errors.country = 'Pays requis';
        }
        if (!formData.city || formData.city.trim().length < 2) {
          errors.city = 'Ville requise';
        }
        if (formData.password && !isValidPassword(formData.password)) {
          errors.password = 'Min 6, 1 majuscule, 1 minuscule, 1 chiffre';
        }
        if (!isValidPhoneFR(formData.phone)) {
          errors.phone = 'Téléphone invalide (FR)';
        }
        if (!isValidZipFR(formData.zip_code)) {
          errors.zip_code = 'Code postal invalide (5 chiffres)';
        }

        if (Object.keys(errors).length > 0) {
          renderErrors(editForm, errors, 'Veuillez corriger les erreurs ci-dessous.');
          return;
        }

        const body = {
          first_name: formData.first_name,
          last_name: formData.last_name,
          email: formData.email,
          gender: formData.gender,
          birthday: formData.birthday,
          country: formData.country,
          city: formData.city,
          phone: formData.phone,
          region: formData.region,
          zip_code: formData.zip_code,
        };
        if (formData.password) {
          body.password = formData.password;
        }

        const res = await fetch('/api/people/me', {
          method: 'PATCH',
          headers: {
            'Authorization': 'Bearer ' + token,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(body)
        });

        if (res.ok) {
          window.location.reload();
        } else {
          let data = null;
          try {
            data = await res.json();
          } catch (_) {}
          if (data && data.errors) {
            renderErrors(editForm, data.errors, data.message || 'Données invalides');
          } else {
            renderErrors(editForm, null, (data && data.message) || 'Erreur lors de la mise à jour.');
          }
        }
      });

      editForm.addEventListener('input', function (e) {
        if (e.target && e.target.name) {
          clearFieldErrorByName(editForm, e.target.name);
        }
      });
    }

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
