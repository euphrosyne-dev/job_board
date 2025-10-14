const PEOPLE_API = '/api/people';

async function peopleRegister() {
    const res = await fetch(`${PEOPLE_API}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            first_name: document.getElementById('r-first-name').value,
            last_name: document.getElementById('r-last-name').value,
            email: document.getElementById('r-email').value,
            password: document.getElementById('r-password').value,
            gender: document.getElementById('r-gender').value,
            birthday: document.getElementById('r-birthday').value,
            country: document.getElementById('r-country').value,
            city: document.getElementById('r-city').value,
        })
    });

    const data = await res.json();

    if (data.token) {
        localStorage.setItem('people_token', data.token);
        showPeople(data.people);
        window.location.href = '/people/profile';
    } else {
        alert('Erreur inscription people');
    }
}

async function peopleLogin() {
    const res = await fetch(`${PEOPLE_API}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            email: document.getElementById('l-email').value,
            password: document.getElementById('l-password').value,
        })
    });

    const data = await res.json();

    if (data.token) {
        localStorage.removeItem('token');
        localStorage.setItem('people_token', data.token);
        showPeople(data.people);
        window.location.href = '/people/profile';
    } else {
        alert('Email ou mot de passe incorrect');
    }
}

async function peopleLogout() {
    const token = localStorage.getItem('people_token');

    await fetch(`${PEOPLE_API}/logout`, {
        method: 'POST',
        headers: { 'Authorization': 'Bearer ' + token }
    });

    localStorage.removeItem('people_token');
    document.getElementById('user-section').style.display = 'none';
    document.getElementById('auth-section').style.display = 'block';
}

async function peopleCheck() {
    const token = localStorage.getItem('people_token');

    if (!token) {
        return;
    }

    const res = await fetch(`${PEOPLE_API}/me`, {
        headers: { 'Authorization': 'Bearer ' + token }
    });

    if (res.ok) {
        const user = await res.json();
        showPeople(user);
    }
}

function showPeople(user) {
    document.getElementById('user-name').innerText = `${user.first_name} ${user.last_name}`;
    document.getElementById('user-email').innerText = user.email;
    document.getElementById('auth-section').style.display = 'none';
    document.getElementById('user-section').style.display = 'block';
}

peopleCheck();
