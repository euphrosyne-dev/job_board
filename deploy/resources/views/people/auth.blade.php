<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Auth People</title>
</head>
<body>
  <h1>Auth People</h1>

  <div id="auth-section">
    <h2>Inscription</h2>
    <form id="register-form">
      <input name="first_name" id="r-first-name" placeholder="First name" required><br>
      <input name="last_name" id="r-last-name" placeholder="Last name" required><br>
      <input name="email" id="r-email" placeholder="Email" type="email" required><br>
      <input name="password" id="r-password" placeholder="Password" type="password" required><br>
      <select name="gender" id="r-gender" required>
        <option value="" disabled selected>Gender</option>
        <option value="MALE">Male</option>
        <option value="FEMALE">Female</option>
        <option value="UNDEFINED">Undefined</option>
      </select><br>
      <input name="birthday" id="r-birthday" type="date" required><br>
      <input name="country" id="r-country" placeholder="Country" required><br>
      <input name="city" id="r-city" placeholder="City" required><br>
      <button type="submit">Register</button>
    </form>

    <h2>Connexion</h2>
    <form id="login-form">
      <input name="email" id="l-email" placeholder="Email" type="email" required><br>
      <input name="password" id="l-password" placeholder="Password" type="password" required><br>
      <button type="submit">Login</button>
    </form>
  </div>

  <div id="user-section" style="display:none;">
    <h2>Bienvenue <span id="user-name"></span></h2>
    <p>Email: <span id="user-email"></span></p>
    <button id="logout-btn" type="button">Déconnexion</button>
  </div>

  <script src="{{ asset('js/peoples/peopleCrud.js') }}"></script>
</body>
</html>
