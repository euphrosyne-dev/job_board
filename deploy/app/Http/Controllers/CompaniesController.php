<?php

namespace App\Http\Controllers;

use App\Models\Company;
use Illuminate\Http\Request;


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

    public function update(Request $request, int $companyId)
    {
        $company = Company::findOrFail($companyId);

        $people = $request->user();
        if (!$company->members()->where('people_id', $people->id)->exists()) {
            return response()->json(['message' => 'Non autorisé'], 403);
        }

        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'email' => 'sometimes|nullable|email|max:255',
            'website_url' => 'sometimes|nullable|url|max:255',
            'description' => 'sometimes|nullable|string',
            'location' => 'sometimes|nullable|string|max:255',
            'employees_number' => 'sometimes|nullable|integer|min:0',
        ]);

        $company->fill($validated);
        $company->save();

        return response()->json($company);
    }
}
