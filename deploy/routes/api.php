<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdvertisementController;
use App\Http\Controllers\CompaniesController;
use App\Http\Controllers\AuthPeopleController;
use App\Http\Controllers\PeopleController;
use App\Http\Controllers\PeopleCompaniesController;
use App\Http\Controllers\CompanyAdvertisementsController;

Route::get('/advertisements', [AdvertisementController::class, 'index']);
Route::get('/advertisements/{id}', [AdvertisementController::class, 'show']);
Route::get('/companies', [CompaniesController::class, 'index']);
Route::get('/company/{id}', [CompaniesController::class, 'show']);

Route::post('/people/register', [AuthPeopleController::class, 'register']);
Route::post('/people/login', [AuthPeopleController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/people/me', [AuthPeopleController::class, 'me']);
    Route::post('/people/logout', [AuthPeopleController::class, 'logout']);
    Route::patch('/people/me', [PeopleController::class, 'updateMe']);
    Route::delete('/people/me', [PeopleController::class, 'deleteMe']);

    Route::get('/people/applications', [PeopleController::class, 'myApplications']);
    Route::post('/advertisements/{id}/apply', [PeopleController::class, 'apply']);
    Route::delete('/advertisements/{id}/apply', [PeopleController::class, 'deleteApply']);

    Route::get('/people/companies', [PeopleCompaniesController::class, 'index']);
    Route::post('/people/companies', [PeopleCompaniesController::class, 'store']);
    Route::post('/people/companies/join', [PeopleCompaniesController::class, 'join']);
    Route::post('/people/companies/{companyId}/invite/regenerate', [PeopleCompaniesController::class, 'regenerateInvite']);
    Route::delete('/people/companies/{companyId}', [PeopleCompaniesController::class, 'destroy']);

    Route::patch('/people/companies/{companyId}', [CompaniesController::class, 'update']);

    Route::get('/people/companies/{companyId}/advertisements', [CompanyAdvertisementsController::class, 'index']);
    Route::post('/people/companies/{companyId}/advertisements', [CompanyAdvertisementsController::class, 'store']);
    Route::get('/people/companies/{companyId}/advertisements/{advertisementId}', [CompanyAdvertisementsController::class, 'show']);
    Route::put('/people/companies/{companyId}/advertisements/{advertisementId}', [CompanyAdvertisementsController::class, 'update']);
    Route::delete('/people/companies/{companyId}/advertisements/{advertisementId}', [CompanyAdvertisementsController::class, 'destroy']);
    Route::get('/people/companies/{companyId}/advertisements/{advertisementId}/candidates', [CompanyAdvertisementsController::class, 'candidates']);
    Route::get('/people/companies/{companyId}/applications/{applicationId}/cv', [CompanyAdvertisementsController::class, 'downloadCvByApplication']);
});

