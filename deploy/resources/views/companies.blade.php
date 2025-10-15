@extends('layouts.public-layout')

@section('title', 'Entreprises')

@section('content')
    <div id="companies_list"></div>
    <div id="company_details" class="vanish"></div>
    <button id="back-to-list" class="vanish">Retour à la liste</button>
@endsection
<!-- <!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <title>Entreprises</title>
    <link rel="stylesheet" href="{{ asset('css/index.css') }}">
</head>

<body>
    
    <script src=" {{ asset('js/companies/companies.js') }} "></script>
</body>

</html> -->
