<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('home');
});
Route::get('/ads/{id}', function () {
    return view('advertisements.index');
});
