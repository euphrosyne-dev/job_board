<?php

namespace App\Http\Controllers;

use App\Models\Advertisement;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;

class AuthAdvertisementController extends Controller
{

    public function store(Request $request)
    {
        $validatedData = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'country' => 'required|string|max:255',
            'city' => 'required|string|max:255',
            'region' => 'required|string|max:255',
            'remote_work' => ['required', Rule::in(['UNKNOWN', 'FULL', 'HYBRID', 'NONE'])],
            'job_type' => ['required', Rule::in(['PERMANENT', 'INTERNSHIP', 'FIXED_TERM', 'APPRENTICESHIP', 'FREELANCE'])],
            'salary' => 'required|integer|min:0',
        ]);

        $company = Auth::user();

        $advertisement = $company->advertisements()->create($validatedData);

        return response()->json($advertisement, 201);
    }


    public function update(Request $request, Advertisement $advertisement)
    {
        if (Auth::id() !== $advertisement->company_id) {
            return response()->json(['message' => 'Non autorisé'], 403);
        }

        $validatedData = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'country' => 'required|string|max:255',
            'city' => 'required|string|max:255',
            'region' => 'required|string|max:255',
            'remote_work' => ['required', Rule::in(['UNKNOWN', 'FULL', 'HYBRID', 'NONE'])],
            'job_type' => ['required', Rule::in(['PERMANENT', 'INTERNSHIP', 'FIXED_TERM', 'APPRENTICESHIP', 'FREELANCE'])],
            'salary' => 'required|integer|min:0',
        ]);

        $advertisement->update($validatedData);

        return response()->json($advertisement);
    }

    public function destroy(Advertisement $advertisement)
    {
        if (Auth::id() !== $advertisement->company_id) {
            return response()->json(['message' => 'Non autorisé'], 403);
        }

        $advertisement->delete();

        return response()->json(null, 204);
    }

    public function getCandidates($id)
{
    $advertisement = Advertisement::findOrFail($id);

    if (auth()->id() !== $advertisement->company_id) {
        return response()->json(['message' => 'Non autorisé'], 403);
    }

    $candidates = $advertisement->candidates;

    return response()->json($candidates);
}
}

