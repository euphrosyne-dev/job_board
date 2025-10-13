<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdvertisementController;
use App\Http\Controllers\CompaniesController;
use App\Http\Controllers\AuthCompanyController;
use App\Http\Controllers\AuthAdvertisementController;

Route::get('/advertisements', [AdvertisementController::class, 'index']);
Route::get('/advertisements/{id}', [AdvertisementController::class, 'show']);
Route::get('/companies', [CompaniesController::class, 'index']);
Route::get('/company/{id}', [CompaniesController::class, 'show']);

Route::post('/register', [AuthCompanyController::class, 'register']);
Route::post('/login', [AuthCompanyController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthCompanyController::class, 'me']);
    Route::post('/logout', [AuthCompanyController::class, 'logout']);
    Route::post('/advertisements', [AuthAdvertisementController::class, 'store']);
    Route::put('/advertisements/{advertisement}', [AuthAdvertisementController::class, 'update']);
    Route::delete('/advertisements/{advertisement}', [AuthAdvertisementController::class, 'destroy']);

    Route::get('/advertisements/{id}/candidates', [AuthAdvertisementController::class, 'getCandidates']);
});

