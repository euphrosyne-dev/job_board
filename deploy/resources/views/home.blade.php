<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Laravel</title>
    <link rel="stylesheet" href="{{ asset('css/index.css') }}">
</head>

<body>
    <h1>Liste des annonces</h1>

    <div class="ads show"></div>
    <button id="back-to-list" class="vanish">← Retour aux annonces</button>
    <div id="ad-details" class="vanish"></div>  

    <script src="{{ asset('js/home.js') }}"></script>
</body>

</html>
