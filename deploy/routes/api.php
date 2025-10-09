<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdvertisementController;
use App\Http\Controllers\CompaniesController;

Route::get('/advertisements', [AdvertisementController::class, 'index']);
Route::get('/advertisements/{id}', [AdvertisementController::class, 'show']);
Route::get('/companies', [CompaniesController::class, 'CompaniesIndex']);
Route::get('/company/{id}', [CompaniesController::class,'ShowCompanyDetails']);
