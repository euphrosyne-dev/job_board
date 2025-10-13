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
    <h2>Mes candidatures</h2>
    <div id="people-applications"></div>
  </section>

  <script src="{{ asset('js/peoples/profile.js') }}"></script>
</body>
</html>


