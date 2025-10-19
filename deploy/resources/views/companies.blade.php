@extends('layouts.public-layout')

@section('title', 'Entreprises')

@section('content')
    <div id="companies_list"></div>
    <div id="button-filler" class="vanish">
        <button id="back-to-list" class="vanish">Retour à la liste</button>
    </div>
    <div id="company_details" class="vanish"></div>
    @endsection

@push('scripts')
<script src="{{ asset('js/companies/companies.js') }}"></script>
@endpush
