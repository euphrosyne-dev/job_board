<?php

namespace App\Http\Controllers;

use App\Models\Company;


class CompaniesController extends Controller
{
    public function index()
    {
        $companies = Company::get();
        return response()->json($companies);
    }
    public function show($id)
    {
        $company = Company::findOrFail($id);
        return response()->json($company);
    }
}
