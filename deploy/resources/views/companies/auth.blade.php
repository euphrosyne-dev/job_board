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
    <form id="register-form">
      <input id="r-name" name="name" placeholder="Name" required><br>
      <input id="r-email" name="email" placeholder="Email" type="email" required><br>
      <input id="r-password" name="password" placeholder="Password" type="password" required><br>
      <input id="r-location" name="location" placeholder="Location" required><br>
      <button type="submit">Register</button>
    </form>

    <h2>Login</h2>
    <form id="login-form">
      <input id="l-email" name="email" placeholder="Email" type="email" required><br>
      <input id="l-password" name="password" placeholder="Password" type="password" required><br>
      <button type="submit">Login</button>
    </form>
  </div>

  <div id="user-section" style="display:none;">
    <h2>Bienvenue <span id="user-name"></span></h2>
    <p>Email: <span id="user-email"></span></p>
    <button id="logout-btn" type="button">Déconnexion</button>
  </div>

  <script src="{{ asset('js/companies/companiesCrud.js') }}" defer></script>
</body>
</html>
