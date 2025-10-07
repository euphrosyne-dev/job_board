<?php

namespace App\Http\Controllers;

use App\Models\Advertisement;

class AdvertisementController extends Controller
{
    public function index()
    {
        $ads = Advertisement::with('company')->get();
        return response()->json($ads);
    }
}
