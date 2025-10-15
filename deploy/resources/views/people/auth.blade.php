@extends('layouts.public-layout')

@section('title', 'indentification')

@section('content')
    <section id="auth-section">
        <div class="auth-ctn" id="register">
            <h2>Inscription</h2>
            <form class="auth-form" id="register-form">
                <div class="input-ctn">
                    <label for="r-first-name">First name</label>
                    <input class="auth-input" name="first_name" id="r-first-name" placeholder="First name" required>
                </div>
                <div class="input-ctn">
                    <label for="r-last-name">Last name</label>
                    <input class="auth-input" name="last_name" id="r-last-name" placeholder="Last name" required>
                </div>
                <div class="input-ctn">
                    <label for="r-email">Email</label>
                    <input class="auth-input" name="email" id="r-email" placeholder="Email" type="email" required>
                </div>
                <div class="input-ctn">
                    <label for="r-password">Password</label>
                    <input class="auth-input" name="password" id="r-password" placeholder="Password" type="password" required>
                </div>
                <div class="input-ctn">
                    <label for="r-gender">Gender</label>
                    <select class="auth-input" name="gender" id="r-gender" required>
                        <option value="" disabled selected>Gender</option>
                        <option value="MALE">Male</option>
                        <option value="FEMALE">Female</option>
                        <option value="UNDEFINED">Undefined</option>
                    </select>
                </div>
                <div class="input-ctn">
                    <label for="r-birthday">Birthday</label>
                    <input class="auth-input" name="birthday" id="r-birthday" type="date" required>
                </div>
                <div class="input-ctn">
                    <label for="r-country">Country</label>
                    <input class="auth-input" name="country" id="r-country" placeholder="Country" required>
                </div>
                <div class="input-ctn">
                    <label for="r-city">City</label>
                    <input class="auth-input" name="city" id="r-city" placeholder="City" required>
                </div>
                <button type="submit">Register</button>
            </form>
        </div>

        <div class="auth-ctn" id="login">
            <h2>Connexion</h2>
            <form class="auth-form" id="login-form">
                <div class="input-ctn">
                    <label for="l-email">Email</label>
                    <input class="auth-input" name="email" id="l-email" placeholder="Email" type="email" required>
                </div>
                <div class="input-ctn">
                    <label for="l-password">Password</label>
                    <input class="auth-input" name="password" id="l-password" placeholder="Password" type="password" required>
                </div>
                <button type="submit">Login</button>
            </form>
        </div>
    </section>

    <div id="user-section" style="display:none;">
        <h2>Bienvenue <span id="user-name"></span></h2>
        <p>Email: <span id="user-email"></span></p>
        <button id="logout-btn" type="button">Déconnexion</button>
    </div>
@endsection
