<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('home');
});
Route::get('/ads/{id}', function () {
    return view('home');
});
Route::get('/companies', function () {
    return view('companies');
});
Route::get('/companies/{id}', function (){
    return view('details-companies');
});
Route::get('/auth-test', function () {
    return view('companies.login');
});
