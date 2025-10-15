<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Mon profil</title>
  <link rel="stylesheet" href="{{ asset('css/index.css') }}">
</head>
<body>
  <h1>Mon profil</h1>

  <section>
    <h2>Informations</h2>
    <div id="people-info"></div>
  </section>

  <section>
    <h2>Mes entreprises</h2>
    <div id="companies-list"></div>

    <h3>Créer une entreprise</h3>
    <form id="create-company-form">
      <label>Nom</label><br>
      <input id="c-name" required><br>
      <label>Localisation</label><br>
      <input id="c-location" required><br>
      <button type="submit">Créer</button>
      <span id="create-company-result"></span>
    </form>

    <h3>Rejoindre avec un code</h3>
    <form id="join-company-form">
      <label>Code d'invitation</label><br>
      <input id="invite-code" required placeholder="Ex: ABCD1234"><br>
      <button type="submit">Rejoindre</button>
      <span id="join-company-result"></span>
    </form>
  </section>

  <section>
    <h2>Mes candidatures</h2>
    <div id="people-applications"></div>
  </section>

  <script src="{{ asset('js/peoples/profile.js') }}"></script>
</body>
</html>


