<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('home');
});
Route::get('/ads/{id}', function () {
    return view('advertisements.index');
});
Route::get('/companies', function () {
    return view('companies.CompaniesIndex');
});
Route::get('/companies/{id}', function (){
    return view('companies.CompanyDetails');
});
