<?php

namespace App\Http\Controllers;

use App\Models\Advertisement;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;

class AuthAdvertisementController extends Controller
{
    /**
     * Crée une nouvelle annonce pour l'entreprise authentifiée.
     */
    public function store(Request $request)
    {
        // 1. Valider les données en utilisant 'name' directement
        $validatedData = $request->validate([
            'name' => 'required|string|max:255', // Standardisé avec la migration
            'description' => 'required|string',
            'country' => 'required|string|max:255',
            'city' => 'required|string|max:255',
            'region' => 'required|string|max:255',
            'remote_work' => ['required', Rule::in(['UNKNOWN', 'FULL', 'HYBRID', 'NONE'])],
            'job_type' => ['required', Rule::in(['PERMANENT', 'INTERNSHIP', 'FIXED_TERM', 'APPRENTICESHIP', 'FREELANCE'])],
            'salary' => 'required|integer|min:0',
        ]);

        // 2. Récupérer l'entreprise connectée
        $company = Auth::user();

        // 3. Créer l'annonce directement avec les données validées (plus de mapping)
        $advertisement = $company->advertisements()->create($validatedData);

        return response()->json($advertisement, 201);
    }

    /**
     * Met à jour une annonce existante.
     */
    public function update(Request $request, Advertisement $advertisement)
    {
        if (Auth::id() !== $advertisement->company_id) {
            return response()->json(['message' => 'Non autorisé'], 403);
        }

        // Standardisation de la validation pour la mise à jour également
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
}

