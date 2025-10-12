<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdvertisementController;
use App\Http\Controllers\CompaniesController;
use App\Http\Controllers\AuthCompanyController;

Route::get('/advertisements', [AdvertisementController::class, 'index']);
Route::get('/advertisements/{id}', [AdvertisementController::class, 'show']);
Route::get('/companies', [CompaniesController::class, 'index']);
Route::get('/company/{id}', [CompaniesController::class, 'show']);

Route::post('/register', [AuthCompanyController::class, 'register']);
Route::post('/login', [AuthCompanyController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthCompanyController::class, 'me']);
    Route::post('/logout', [AuthCompanyController::class, 'logout']);
});
