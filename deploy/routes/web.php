<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('home');
})->name('home.index');
Route::get('/ads/{id}', function () {
    return view('home');
});
Route::get('/companies', function () {
    return view('companies');
})->name('companies.index');

Route::get('/companies/auth', function () {
    return redirect('/people/auth');
});
Route::get('/people/auth', function () {
    return view('people.auth');
});
Route::get('/people/profile', function () {
    return view('people.profile');
});
Route::get('/companies/{id}', function () {
    return view('companies');
})->whereNumber('id');

Route::get('/companies/dashboard', function () {
    return view('companies.dashboard');
});
