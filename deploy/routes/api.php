<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdvertisementController;
use App\Http\Controllers\CompaniesController;
use App\Http\Controllers\AuthCompanyController;
use App\Http\Controllers\AuthPeopleController;
use App\Http\Controllers\PeopleController;
use App\Http\Controllers\AuthAdvertisementController;

Route::get('/advertisements', [AdvertisementController::class, 'index']);
Route::get('/advertisements/{id}', [AdvertisementController::class, 'show']);
Route::get('/companies', [CompaniesController::class, 'index']);
Route::get('/company/{id}', [CompaniesController::class, 'show']);

Route::post('/people/register', [AuthPeopleController::class, 'register']);
Route::post('/people/login', [AuthPeopleController::class, 'login']);

Route::post('/register', [AuthCompanyController::class, 'register']);
Route::post('/login', [AuthCompanyController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthCompanyController::class, 'me']);
    Route::post('/logout', [AuthCompanyController::class, 'logout']);
    Route::get('/people/me', [AuthPeopleController::class, 'me']);
    Route::post('/people/logout', [AuthPeopleController::class, 'logout']);
    Route::patch('/people/me', [PeopleController::class, 'updateMe']);
    Route::post('/advertisements/{id}/apply', [PeopleController::class, 'apply']);
    Route::get('/people/applications', [PeopleController::class, 'myApplications']);
    Route::delete('/advertisements/{id}/apply', [PeopleController::class, 'deleteApply']);
    Route::delete('/people/me', [PeopleController::class, 'deleteMe']);
    Route::post('/advertisements', [AuthAdvertisementController::class, 'store']);
    Route::put('/advertisements/{advertisement}', [AuthAdvertisementController::class, 'update']);
    Route::delete('/advertisements/{advertisement}', [AuthAdvertisementController::class, 'destroy']);
    Route::get('/advertisements/{id}/candidates', [AuthAdvertisementController::class, 'getCandidates']);
});

