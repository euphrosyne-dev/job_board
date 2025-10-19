<?php

use Illuminate\Support\Facades\Route;
use Laravel\Sanctum\PersonalAccessToken;

Route::get('/', function () {
    return view('home');
})->name('home.index');
Route::get('/ads/{id}', function () {
    return view('home');
});
Route::get('/companies', function () {
    return view('companies');
})->name('companies.index');

Route::get('/people/auth', function () {
    $token = request()->cookie('people_token');
    if ($token) {
        $accessToken = PersonalAccessToken::findToken($token);
        if ($accessToken && $accessToken->tokenable) {
            return redirect('/people/profile');
        }
    }
    return view('people.auth');
})->name('people.auth');
;
Route::get('/people/profile', function () {
    return view('people.profile');
})->name('people.profile');
Route::get('/companies/{id}', function () {
    return view('companies');
})->whereNumber('id');

Route::get('/companies/dashboard', function () {
    return view('companies.dashboard');
});
