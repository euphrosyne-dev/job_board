<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Auth People</title>
</head>
<body>
  <h1>Auth People API</h1>

  <div id="auth-section">
    <h2>Register</h2>
    <input id="r-first-name" placeholder="First name"><br>
    <input id="r-last-name" placeholder="Last name"><br>
    <input id="r-email" placeholder="Email"><br>
    <input id="r-password" placeholder="Password" type="password"><br>
    <select id="r-gender">
      <option value="" selected disabled>Gender</option>
      <option value="MALE">Male</option>
      <option value="FEMALE">Female</option>
      <option value="UNDEFINED">Undefined</option>
    </select><br>
    <input id="r-birthday" type="date" placeholder="Birthday"><br>
    <input id="r-country" placeholder="Country"><br>
    <input id="r-city" placeholder="City"><br>
    <button onclick="peopleRegister()">Register</button>

    <h2>Login</h2>
    <input id="l-email" placeholder="Email"><br>
    <input id="l-password" placeholder="Password" type="password"><br>
    <button onclick="peopleLogin()">Login</button>
  </div>

  <div id="user-section" style="display:none;">
    <h2>Bienvenue <span id="user-name"></span></h2>
    <p>Email: <span id="user-email"></span></p>
    <button onclick="peopleLogout()">Déconnexion</button>
  </div>

<script src="{{ asset('js/peoples/peoplesCrud.js') }}"></script>
</body>
</html>


