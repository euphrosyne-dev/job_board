<?php

namespace App\Http\Controllers;

use App\Models\Company;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class PeopleCompaniesController extends Controller
{
	public function index(Request $request)
	{
		$people = $request->user();
		$companies = $people->companies()->withCount('advertisements')->get();
		return response()->json($companies);
	}

	public function store(Request $request)
	{
		$people = $request->user();
		if ($people->companies()->exists()) {
			return response()->json(['message' => 'Vous appartenez déjà à une entreprise.'], 409);
		}
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'location' => 'required|string',
        ]);

		$inviteCode = Str::upper(Str::random(8));
        $company = Company::create(array_merge($data, [
			'owner_people_id' => $people->id,
			'invite_code' => $inviteCode,
		]));

		$company->members()->syncWithoutDetaching([$people->id]);

		return response()->json($company, 201);
	}

	public function join(Request $request)
	{
		$people = $request->user();
		if ($people->companies()->exists()) {
			return response()->json(['message' => 'Vous appartenez déjà à une entreprise.'], 409);
		}
		$data = $request->validate([
			'invite_code' => 'required|string',
		]);

		$company = Company::where('invite_code', $data['invite_code'])->first();
		if (!$company) {
			return response()->json(['message' => 'Code invalide'], 404);
		}

		$company->members()->syncWithoutDetaching([$people->id]);
		return response()->json(['message' => 'Rejoint avec succès', 'company' => $company]);
	}

	public function regenerateInvite(Request $request, int $companyId)
	{
		$people = $request->user();
		$company = Company::findOrFail($companyId);
		if (!$company->members()->where('people_id', $people->id)->exists()) {
			return response()->json(['message' => 'Non autorisé'], 403);
		}

		$company->invite_code = Str::upper(Str::random(8));
		$company->save();

		return response()->json(['invite_code' => $company->invite_code]);
	}

	public function destroy(Request $request, int $companyId)
	{
		$people = $request->user();
		$company = Company::findOrFail($companyId);
		if ($company->owner_people_id !== $people->id) {
			return response()->json(['message' => 'Non autorisé'], 403);
		}

		$company->delete();
		return response()->json(null, 204);
	}
}
