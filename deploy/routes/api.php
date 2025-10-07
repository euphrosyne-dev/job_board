<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdvertisementController;

Route::get('/advertisements', [AdvertisementController::class, 'index']);
