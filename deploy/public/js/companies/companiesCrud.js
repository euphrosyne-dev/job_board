const API_URL = '/api';

async function register() {
    const res = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            name: document.getElementById('r-name').value,
            email: document.getElementById('r-email').value,
            password: document.getElementById('r-password').value,
            location: document.getElementById('r-location').value
        })
    });
    const data = await res.json();
    if (data.token) {
        localStorage.removeItem('people_token');
        localStorage.setItem('token', data.token);
        showUser(data.company);
    } else {
        alert('Erreur d’inscription');
    }
}

async function login() {
    const res = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            email: document.getElementById('l-email').value,
            password: document.getElementById('l-password').value
        })
    });
    const data = await res.json();
    if (data.token) {
        localStorage.removeItem('people_token');
        localStorage.setItem('token', data.token);
        showUser(data.company);
    } else {
        alert('Email ou mot de passe incorrect');
    }
}

async function logout() {
    const token = localStorage.getItem('token');
    await fetch(`${API_URL}/logout`, {
        method: 'POST',
        headers: { 'Authorization': 'Bearer ' + token }
    });
    localStorage.removeItem('token');
    document.getElementById('user-section').style.display = 'none';
    document.getElementById('auth-section').style.display = 'block';
}

async function checkUser() {
    const token = localStorage.getItem('token');
    if (!token) return;
    const res = await fetch(`${API_URL}/me`, {
        headers: { 'Authorization': 'Bearer ' + token }
    });
    if (res.ok) {
        const user = await res.json();
        showUser(user);
    }
}

function showUser(user) {
    document.getElementById('user-name').innerText = user.name;
    document.getElementById('user-email').innerText = user.email;
    document.getElementById('auth-section').style.display = 'none';
    document.getElementById('user-section').style.display = 'block';
}

checkUser();
