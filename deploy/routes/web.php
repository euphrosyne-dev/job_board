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
Route::get('/companies/auth', function () {
    return view('companies.auth');
});
Route::get('/companies/{id}', function (){
    return view('companies');
})->whereNumber('id');

Route::get('/companies/dashboard', function () {
    return view('companies.dashboard');
});