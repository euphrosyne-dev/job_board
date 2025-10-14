document.addEventListener('DOMContentLoaded', () => {
    const PEOPLE_API = '/api/people';

    const registerForm = document.getElementById('register-form');
    const loginForm = document.getElementById('login-form');
    const authSection = document.getElementById('auth-section');
    const userSection = document.getElementById('user-section');
    const userName = document.getElementById('user-name');
    const userEmail = document.getElementById('user-email');
    const logoutBtn = document.getElementById('logout-btn');

    async function handleApiResponse(response) {
        const data = await response.json().catch(() => null);
        if (!response.ok) {
            throw new Error(data?.message || 'Erreur de requête');
        }
        return data;
    }

    async function peopleRegister(event) {
        event.preventDefault();
        const formData = new FormData(registerForm);
        const body = JSON.stringify(Object.fromEntries(formData.entries()));

        try {
            const res = await fetch(`${PEOPLE_API}/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body
            });

            const data = await handleApiResponse(res);

            if (data.token) {
                localStorage.setItem('people_token', data.token);
                showPeople(data.people);
                window.location.href = '/people/profile';
            }
        } catch (err) {
            console.error(err);
        }
    }

    async function peopleLogin(event) {
        event.preventDefault();
        const formData = new FormData(loginForm);
        const body = JSON.stringify(Object.fromEntries(formData.entries()));

        try {
            const res = await fetch(`${PEOPLE_API}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body
            });

            const data = await handleApiResponse(res);

            if (data.token) {
                localStorage.removeItem('token');
                localStorage.setItem('people_token', data.token);
                showPeople(data.people);
                window.location.href = '/people/profile';
            }
        } catch (err) {
            console.error(err);
        }
    }

    async function peopleLogout() {
        const token = localStorage.getItem('people_token');

        try {
            await fetch(`${PEOPLE_API}/logout`, {
                method: 'POST',
                headers: { 'Authorization': 'Bearer ' + token }
            });
        } finally {
            localStorage.removeItem('people_token');
            userSection.style.display = 'none';
            authSection.style.display = 'block';
        }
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
        userName.innerText = `${user.first_name} ${user.last_name}`;
        userEmail.innerText = user.email;
        authSection.style.display = 'none';
        userSection.style.display = 'block';
    }

    registerForm.addEventListener('submit', peopleRegister);
    loginForm.addEventListener('submit', peopleLogin);
    logoutBtn.addEventListener('click', peopleLogout);

    peopleCheck();
});
