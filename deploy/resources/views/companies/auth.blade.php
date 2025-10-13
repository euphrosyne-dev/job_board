<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Auth Company Test</title>
</head>
<body>
  <h1>Auth Company API</h1>

  <div id="auth-section">
    <h2>Register</h2>
    <input id="r-name" placeholder="Name"><br>
    <input id="r-email" placeholder="Email"><br>
    <input id="r-password" placeholder="Password" type="password"><br>
    <input id="r-location" placeholder="Location"><br>
    <button onclick="register()">Register</button>

    <h2>Login</h2>
    <input id="l-email" placeholder="Email"><br>
    <input id="l-password" placeholder="Password" type="password"><br>
    <button onclick="login()">Login</button>
  </div>

  <div id="user-section" style="display:none;">
    <h2>Bienvenue <span id="user-name"></span></h2>
    <p>Email: <span id="user-email"></span></p>
    <button onclick="logout()">Déconnexion</button>
  </div>

<script src="{{ asset('js/companies/companiesCrud.js') }}"></script>
</body>
</html>
