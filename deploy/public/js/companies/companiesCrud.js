const API_BASE = '/api';

function getValue(id) {
    const el = document.getElementById(id);
    return el ? el.value : '';
}

document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('register-form');
    const loginForm = document.getElementById('login-form');
    const logoutBtn = document.getElementById('logout-btn');

    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            try {
                const res = await fetch(`${API_BASE}/register`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        name: getValue('r-name'),
                        email: getValue('r-email'),
                        password: getValue('r-password'),
                        location: getValue('r-location')
                    })
                });
                const data = await res.json();
                if (!res.ok) {
                    alert((data && data.error && data.error.message) || 'Erreur lors de l\'inscription');
                    return;
                }
                if (data.token) {
                    alert('Ce mode n\'est plus supporté. Utilisez un compte People.');
                } else {
                    alert('Inscription échouée.');
                }
            } catch (_) {
                alert('Erreur réseau.');
            }
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            try {
                const res = await fetch(`${API_BASE}/login`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        email: getValue('l-email'),
                        password: getValue('l-password')
                    })
                });
                const data = await res.json();
                if (!res.ok) {
                    alert((data && data.error && data.error.message) || 'Email ou mot de passe incorrect');
                    return;
                }
                if (data.token) {
                    alert('Ce mode n\'est plus supporté. Utilisez un compte People.');
                } else {
                    alert('Connexion échouée.');
                }
            } catch (_) {
                alert('Erreur réseau.');
            }
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', async () => {
            alert('Ce mode n\'est plus supporté.');
        });
    }
});
