document.addEventListener('DOMContentLoaded', () => {
    const PEOPLE_API = '/api/people';
    const TOKEN_KEY = 'people_token';

    const registerForm = document.getElementById('register-form');
    const loginForm = document.getElementById('login-form');
    const authSection = document.getElementById('auth-section');
    const userSection = document.getElementById('user-section');
    const userName = document.getElementById('user-name');
    const userEmail = document.getElementById('user-email');
    const logoutBtn = document.getElementById('logout-btn');

    function showEl(el) {
        if (!el) return;
        el.classList.add('show');
        el.classList.remove('vanish');
    }

    function hideEl(el) {
        if (!el) return;
        el.classList.add('vanish');
        el.classList.remove('show');
    }

    function setTokenCookie(token) {
        const maxAge = 60 * 60 * 24 * 30;
        document.cookie = `people_token=${encodeURIComponent(token)}; Path=/; Max-Age=${maxAge}; SameSite=Lax`;
    }

    function clearTokenCookie() {
        document.cookie = 'people_token=; Path=/; Max-Age=0; SameSite=Lax';
    }

    const birthdayInput = document.getElementById('r-birthday');
    if (birthdayInput) {
        const today = new Date();
        const maxDate = new Date(today.getFullYear() - 16, today.getMonth(), today.getDate());
        const yyyy = maxDate.getFullYear();
        const mm = String(maxDate.getMonth() + 1).padStart(2, '0');
        const dd = String(maxDate.getDate()).padStart(2, '0');
        birthdayInput.max = `${yyyy}-${mm}-${dd}`;
    }

    function clearErrors(form) {
        form.querySelectorAll('.error-msg').forEach((el) => { el.textContent = ''; });
        const formError = form.querySelector('.form-error');
        if (formError) formError.textContent = '';
        form.querySelectorAll('.auth-input').forEach((input) => {
            input.classList.remove('invalid');
            input.removeAttribute('aria-invalid');
        });
    }

    function setGeneralError(form, message) {
        const formError = form.querySelector('.form-error');
        if (formError) formError.textContent = message || '';
    }

    function setFieldErrorByName(form, fieldName, message) {
        const input = form.querySelector(`[name="${fieldName}"]`);
        if (!input) return;
        const container = input.closest('.input-ctn');
        const err = container ? container.querySelector('.error-msg') : null;
        if (err) err.textContent = message || '';
        input.classList.add('invalid');
        input.setAttribute('aria-invalid', 'true');
    }

    function clearFieldErrorByName(form, fieldName) {
        const input = form.querySelector(`[name="${fieldName}"]`);
        if (!input) return;
        const container = input.closest('.input-ctn');
        const err = container ? container.querySelector('.error-msg') : null;
        if (err) err.textContent = '';
        input.classList.remove('invalid');
        input.removeAttribute('aria-invalid');
    }

    function validateEmail(value) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(value).toLowerCase());
    }

    function isValidPassword(password) {
        if (!password || String(password).length < 6) return false;
        const hasUpper = /[A-Z]/.test(password);
        const hasLower = /[a-z]/.test(password);
        const hasDigit = /\d/.test(password);
        return hasUpper && hasLower && hasDigit;
    }

    function isAtLeast16YearsOld(dateStr) {
        if (!dateStr) return false;
        const birthDate = new Date(dateStr);
        if (Number.isNaN(birthDate.getTime())) return false;
        const today = new Date();
        const sixteenYearsAgo = new Date(
            today.getFullYear() - 16,
            today.getMonth(),
            today.getDate()
        );
        return birthDate <= sixteenYearsAgo;
    }

    function validateRegisterForm() {
        const errors = {};
        const data = Object.fromEntries(new FormData(registerForm).entries());

        if (!data.first_name || data.first_name.trim().length < 2) {
            errors.first_name = 'Prénom requis (min 2 caractères)';
        }
        if (!data.last_name || data.last_name.trim().length < 2) {
            errors.last_name = 'Nom requis (min 2 caractères)';
        }
        if (!data.email || !validateEmail(data.email)) {
            errors.email = 'Email invalide';
        }
        if (!isValidPassword(data.password)) {
            errors.password = 'Min 6, 1 majuscule, 1 minuscule, 1 chiffre';
        }
        if (!data.gender) {
            errors.gender = 'Sélectionnez un genre';
        }
        if (!data.birthday) {
            errors.birthday = 'Date de naissance requise';
        } else if (!isAtLeast16YearsOld(data.birthday)) {
            errors.birthday = 'Vous devez avoir au moins 16 ans';
        }
        if (!data.country || data.country.trim().length < 2) {
            errors.country = 'Pays requis';
        }
        if (!data.city || data.city.trim().length < 2) {
            errors.city = 'Ville requise';
        }

        return errors;
    }

    function validateLoginForm() {
        const errors = {};
        const data = Object.fromEntries(new FormData(loginForm).entries());

        if (!data.email || !validateEmail(data.email)) {
            errors.email = 'Email invalide';
        }
        if (!data.password || String(data.password).length === 0) {
            errors.password = 'Mot de passe requis';
        }
        return errors;
    }

    function renderErrors(form, fieldErrors, generalMessage) {
        clearErrors(form);
        if (generalMessage) setGeneralError(form, generalMessage);
        if (fieldErrors) {
            Object.entries(fieldErrors).forEach(([name, message]) => {
                const firstMessage = Array.isArray(message) ? message[0] : message;
                setFieldErrorByName(form, name, firstMessage);
            });
        }
    }

    async function parseJson(response) {
        try {
            return await response.json();
        } catch (e) {
            return null;
        }
    }

    async function handleApiResponse(response) {
        const data = await parseJson(response);
        return { ok: response.ok, status: response.status, data };
    }

    async function peopleRegister(event) {
        event.preventDefault();
        clearErrors(registerForm);

        const fieldErrors = validateRegisterForm();
        if (Object.keys(fieldErrors).length > 0) {
            renderErrors(registerForm, fieldErrors, 'Veuillez corriger les erreurs ci-dessous.');
            return;
        }

        const body = JSON.stringify(Object.fromEntries(new FormData(registerForm).entries()));

        try {
            const res = await fetch(`${PEOPLE_API}/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body
            });

            const { ok, data } = await handleApiResponse(res);

            if (!ok) {
                if (data?.errors) {
                    renderErrors(registerForm, data.errors, data.message || 'Validation échouée');
                } else {
                    renderErrors(registerForm, null, data?.message || 'Une erreur est survenue');
                }
                return;
            }

            if (data?.token) {
                localStorage.setItem(TOKEN_KEY, data.token);
                setTokenCookie(data.token);
                const url = new URL(window.location.href);
                const redirectParam = url.searchParams.get('redirect');
                const redirectTarget = (redirectParam && redirectParam.startsWith('/')) ? redirectParam : '/people/profile';
                window.location.href = redirectTarget;
            }
        } catch (err) {
            setGeneralError(registerForm, 'Erreur réseau. Veuillez réessayer.');
        }
    }

    async function peopleLogin(event) {
        event.preventDefault();
        clearErrors(loginForm);

        const fieldErrors = validateLoginForm();
        if (Object.keys(fieldErrors).length > 0) {
            renderErrors(loginForm, fieldErrors, 'Veuillez corriger les erreurs ci-dessous.');
            return;
        }

        const body = JSON.stringify(Object.fromEntries(new FormData(loginForm).entries()));

        try {
            const res = await fetch(`${PEOPLE_API}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body
            });

            const { ok, data } = await handleApiResponse(res);

            if (!ok) {
                if (data?.errors) {
                    renderErrors(loginForm, data.errors, data.message || 'Identifiants invalides');
                } else {
                    renderErrors(loginForm, null, data?.message || 'Une erreur est survenue');
                }
                return;
            }

            if (data?.token) {
                localStorage.setItem(TOKEN_KEY, data.token);
                setTokenCookie(data.token);
                const url = new URL(window.location.href);
                const redirectParam = url.searchParams.get('redirect');
                const redirectTarget = (redirectParam && redirectParam.startsWith('/')) ? redirectParam : '/people/profile';
                window.location.href = redirectTarget;
            }
        } catch (err) {
            setGeneralError(loginForm, 'Erreur réseau. Veuillez réessayer.');
        }
    }

    async function peopleLogout() {
        const token = localStorage.getItem(TOKEN_KEY);

        try {
            await fetch(`${PEOPLE_API}/logout`, {
                method: 'POST',
                headers: { 'Authorization': 'Bearer ' + token, 'Accept': 'application/json' }
            });
        } finally {
            localStorage.removeItem(TOKEN_KEY);
            clearTokenCookie();
            hideEl(userSection);
            showEl(authSection);
        }
    }

    // Vérifie le token et choisit la redirection
    async function peopleCheck() {
        const token = localStorage.getItem(TOKEN_KEY);
        if (!token) {
            return;
        }

        const res = await fetch(`${PEOPLE_API}/me`, {
            headers: { 'Authorization': 'Bearer ' + token, 'Accept': 'application/json' }
        });

        if (res.ok) {
            if (window.location && window.location.pathname === '/people/auth') {
                const url = new URL(window.location.href);
                const redirectParam = url.searchParams.get('redirect');
                const redirectTarget = (redirectParam && redirectParam.startsWith('/')) ? redirectParam : '/people/profile';
                window.location.href = redirectTarget;
                return;
            }
            const user = await res.json();
            showPeople(user);
        } else {
            hideEl(userSection);
            showEl(authSection);
        }
    }

    function showPeople(user) {
        if (userName) userName.innerText = `${user.first_name || ''} ${user.last_name || ''}`.trim();
        if (userEmail) userEmail.innerText = user.email || '';
        if (authSection) hideEl(authSection);
        if (userSection) showEl(userSection);
    }

    if (registerForm) registerForm.addEventListener('submit', peopleRegister);
    if (loginForm) loginForm.addEventListener('submit', peopleLogin);
    if (registerForm) registerForm.addEventListener('input', (e) => {
        if (e.target && e.target.name) clearFieldErrorByName(registerForm, e.target.name);
    });
    if (loginForm) loginForm.addEventListener('input', (e) => {
        if (e.target && e.target.name) clearFieldErrorByName(loginForm, e.target.name);
    });
    if (logoutBtn) logoutBtn.addEventListener('click', peopleLogout);

    peopleCheck();
});
